"""
TREIZE - Serveur WebSocket
Lobby + Sessions + Jeu temps reel
"""

import asyncio
import json
import random
import hashlib
import time
from collections import defaultdict
import websockets

HOST = "0.0.0.0"
PORT = 8765

# ===== CARD CONSTANTS =====
SUITS = ['spade', 'club', 'diamond', 'heart']
RANKS = ['3','4','5','6','7','8','9','10','J','Q','K','A','2']
RANK_VALUES = {r: i for i, r in enumerate(RANKS)}
SUIT_VALUES = {'spade': 0, 'club': 1, 'diamond': 2, 'heart': 3}

RAKE_PERCENT = 5

# ===== STATE =====
rooms = {}       # room_id -> Room
clients = {}     # ws -> ClientInfo


class ClientInfo:
    def __init__(self, ws, name="Joueur"):
        self.ws = ws
        self.name = name
        self.room_id = None
        self.coins = 1000
        self.seat = None  # 'south','west','north','east'


class Room:
    def __init__(self, room_id, name, password, creator):
        self.id = room_id
        self.name = name
        self.password = password  # None = public
        self.creator = creator
        self.players = {}  # seat -> ClientInfo
        self.max_players = 4
        self.state = 'waiting'  # waiting, playing, finished
        self.bet = 100
        self.created_at = time.time()
        # Game state
        self.hands = {}
        self.current_player = None
        self.last_play = None
        self.last_played_by = None
        self.pass_count = 0
        self.rankings = []
        self.finished = set()
        self.pot = 0
        self.rake = 0

    @property
    def player_count(self):
        return len(self.players)

    @property
    def is_private(self):
        return self.password is not None

    def seats_available(self):
        all_seats = ['south', 'west', 'north', 'east']
        return [s for s in all_seats if s not in self.players]

    def to_lobby_info(self):
        return {
            'id': self.id,
            'name': self.name,
            'players': self.player_count,
            'max': self.max_players,
            'private': self.is_private,
            'state': self.state,
            'bet': self.bet,
            'creator': self.creator.name if self.creator else '?',
        }

    def player_list(self):
        seats = ['south', 'west', 'north', 'east']
        result = []
        for s in seats:
            if s in self.players:
                p = self.players[s]
                result.append({'seat': s, 'name': p.name, 'coins': p.coins})
            else:
                result.append({'seat': s, 'name': None, 'coins': 0})
        return result


# ===== HELPERS =====
def gen_room_id():
    return hashlib.md5(str(time.time() + random.random()).encode()).hexdigest()[:8]


async def send(ws, msg_type, data=None):
    try:
        await ws.send(json.dumps({'type': msg_type, 'data': data or {}}))
    except:
        pass


async def broadcast_room(room, msg_type, data=None):
    for p in room.players.values():
        await send(p.ws, msg_type, data)


async def broadcast_lobby():
    """Send room list to all clients not in a room."""
    room_list = [r.to_lobby_info() for r in rooms.values() if r.state == 'waiting']
    for c in clients.values():
        if c.room_id is None:
            await send(c.ws, 'lobby_update', {'rooms': room_list})


# ===== CARD LOGIC =====
def create_deck():
    return [{'rank': r, 'suit': s} for s in SUITS for r in RANKS]


def shuffle_deck(deck):
    random.shuffle(deck)
    return deck


def card_value(c):
    return RANK_VALUES[c['rank']] * 4 + SUIT_VALUES[c['suit']]


def card_id(c):
    return f"{c['rank']}-{c['suit']}"


def get_combo(cards):
    if not cards:
        return None
    n = len(cards)
    sorted_cards = sorted(cards, key=card_value)
    ranks = [RANK_VALUES[c['rank']] for c in sorted_cards]
    suits = [c['suit'] for c in sorted_cards]
    all_same_rank = len(set(ranks)) == 1
    all_same_suit = len(set(suits)) == 1

    if n == 1:
        return {'type': 'single', 'strength': card_value(sorted_cards[0])}
    if n == 2 and all_same_rank:
        return {'type': 'pair', 'strength': ranks[0] * 4 + max(SUIT_VALUES[c['suit']] for c in sorted_cards)}
    if n == 3 and all_same_rank:
        return {'type': 'triple', 'strength': ranks[0]}
    if n == 4 and all_same_rank:
        return {'type': 'bomb_quad', 'strength': ranks[0], 'isBomb': True}

    if n >= 3:
        is_straight = RANK_VALUES['2'] not in ranks
        if is_straight:
            for i in range(1, len(ranks)):
                if ranks[i] != ranks[i-1] + 1:
                    is_straight = False
                    break
        if is_straight:
            top_val = card_value(sorted_cards[-1])
            if n == 5 and all_same_suit:
                return {'type': 'bomb_straightflush', 'strength': top_val, 'isBomb': True}
            return {'type': 'straight', 'length': n, 'strength': top_val}

    if n == 5:
        rc = defaultdict(int)
        for c in sorted_cards:
            rc[c['rank']] += 1
        counts = list(rc.values())
        if 3 in counts and 2 in counts:
            triple_rank = [r for r, cnt in rc.items() if cnt == 3][0]
            return {'type': 'fullhouse', 'strength': RANK_VALUES[triple_rank]}

    return None


def can_beat(new_combo, last_combo):
    if not last_combo:
        return True
    if new_combo.get('isBomb'):
        if not last_combo.get('isBomb'):
            return True
        if new_combo['type'] == 'bomb_straightflush' and last_combo['type'] == 'bomb_quad':
            return True
        if new_combo['type'] == 'bomb_quad' and last_combo['type'] == 'bomb_straightflush':
            return False
        return new_combo['strength'] > last_combo['strength']
    if last_combo.get('isBomb'):
        return False
    if new_combo['type'] != last_combo['type']:
        return False
    if new_combo['type'] == 'straight' and new_combo.get('length') != last_combo.get('length'):
        return False
    return new_combo['strength'] > last_combo['strength']


def deal_cards(room):
    deck = shuffle_deck(create_deck())
    seats = sorted(room.players.keys(), key=['south','west','north','east'].index)
    n = len(seats)
    per = 52 // n
    for i, seat in enumerate(seats):
        hand = deck[i * per:(i + 1) * per]
        hand.sort(key=card_value)
        room.hands[seat] = hand


def find_starting_player(room):
    for seat, hand in room.hands.items():
        for c in hand:
            if c['rank'] == '3' and c['suit'] == 'spade':
                return seat
    return list(room.players.keys())[0]


def active_seats(room):
    seats_order = ['south', 'west', 'north', 'east']
    return [s for s in seats_order if s in room.players and s not in room.finished]


def next_seat(room, current):
    seats_order = ['south', 'west', 'north', 'east']
    active = [s for s in seats_order if s in room.players]
    idx = active.index(current)
    while True:
        idx = (idx + 1) % len(active)
        s = active[idx]
        if s not in room.finished:
            return s


# ===== HANDLERS =====
async def handle_create_room(ws, data):
    client = clients[ws]
    room_id = gen_room_id()
    password = data.get('password') or None
    room_name = data.get('name', f'Salon {room_id[:4]}').strip()[:20]
    bet = data.get('bet', 100)
    if bet not in BET_OPTIONS:
        bet = 100

    room = Room(room_id, room_name, password, client)
    room.bet = bet
    rooms[room_id] = room

    # Creator joins
    seat = room.seats_available()[0]
    room.players[seat] = client
    client.room_id = room_id
    client.seat = seat

    await send(ws, 'room_joined', {
        'room_id': room_id,
        'room_name': room_name,
        'seat': seat,
        'players': room.player_list(),
        'bet': room.bet,
        'is_creator': True,
    })
    await broadcast_lobby()


BET_OPTIONS = [50, 100, 200, 500]


async def handle_join_room(ws, data):
    client = clients[ws]
    room_id = data.get('room_id')
    password = data.get('password')

    if room_id not in rooms:
        await send(ws, 'error', {'message': 'Session introuvable'})
        return

    room = rooms[room_id]

    if room.state != 'waiting':
        await send(ws, 'error', {'message': 'Partie en cours'})
        return

    if room.player_count >= room.max_players:
        await send(ws, 'error', {'message': 'Session pleine'})
        return

    if room.is_private and password != room.password:
        await send(ws, 'error', {'message': 'Mot de passe incorrect'})
        return

    seat = room.seats_available()[0]
    room.players[seat] = client
    client.room_id = room_id
    client.seat = seat

    await send(ws, 'room_joined', {
        'room_id': room_id,
        'room_name': room.name,
        'seat': seat,
        'players': room.player_list(),
        'bet': room.bet,
        'is_creator': False,
    })

    # Notify others
    await broadcast_room(room, 'room_update', {'players': room.player_list()})
    await broadcast_lobby()


async def handle_leave_room(ws, data):
    client = clients[ws]
    if not client.room_id:
        return

    room = rooms.get(client.room_id)
    if room:
        if client.seat in room.players:
            del room.players[client.seat]
        # If room empty, delete
        if room.player_count == 0:
            del rooms[room.id]
        else:
            await broadcast_room(room, 'room_update', {'players': room.player_list()})
            # If game was in progress, abort
            if room.state == 'playing':
                room.state = 'waiting'
                await broadcast_room(room, 'game_aborted', {'reason': f'{client.name} a quitté'})

    client.room_id = None
    client.seat = None
    await send(ws, 'left_room', {})
    await broadcast_lobby()


async def handle_start_game(ws, data):
    client = clients[ws]
    room = rooms.get(client.room_id)
    if not room or room.creator != client:
        return
    if room.player_count < 2:
        await send(ws, 'error', {'message': 'Il faut au moins 2 joueurs'})
        return

    # Collect bets
    for seat, p in room.players.items():
        if p.coins < room.bet:
            await send(ws, 'error', {'message': f'{p.name} n\'a pas assez de pièces'})
            return

    for seat, p in room.players.items():
        p.coins -= room.bet

    total = room.bet * room.player_count
    rake = total * RAKE_PERCENT // 100
    room.pot = total - rake
    room.rake = rake

    # Deal
    room.state = 'playing'
    room.rankings = []
    room.finished = set()
    room.last_play = None
    room.last_played_by = None
    room.pass_count = 0

    deal_cards(room)
    room.current_player = find_starting_player(room)

    # Send each player their hand
    for seat, p in room.players.items():
        hand = [{'rank': c['rank'], 'suit': c['suit']} for c in room.hands[seat]]
        await send(p.ws, 'game_start', {
            'hand': hand,
            'seat': seat,
            'current_player': room.current_player,
            'pot': room.pot,
            'rake': room.rake,
            'players': room.player_list(),
            'card_counts': {s: len(room.hands[s]) for s in room.hands},
        })

    await broadcast_lobby()


async def handle_play_cards(ws, data):
    client = clients[ws]
    room = rooms.get(client.room_id)
    if not room or room.state != 'playing':
        return
    if room.current_player != client.seat:
        await send(ws, 'error', {'message': 'Ce n\'est pas votre tour'})
        return

    card_ids = data.get('cards', [])
    hand = room.hands[client.seat]

    # Find cards in hand
    played = []
    for cid in card_ids:
        for c in hand:
            if card_id(c) == cid and c not in played:
                played.append(c)
                break

    if len(played) != len(card_ids):
        await send(ws, 'error', {'message': 'Cartes invalides'})
        return

    combo = get_combo(played)
    if not combo or not can_beat(combo, room.last_play):
        await send(ws, 'error', {'message': 'Combinaison invalide'})
        return

    # Remove from hand
    for c in played:
        hand.remove(c)

    room.last_play = combo
    room.last_played_by = client.seat
    room.pass_count = 0

    combo_names = {
        'single': 'Simple', 'pair': 'Paire', 'triple': 'Brelan',
        'straight': f'Suite ({len(played)})', 'fullhouse': 'Full',
        'bomb_quad': 'BOMBE - Carré !', 'bomb_straightflush': 'BOMBE - Quinte Flush !'
    }

    # Check finish
    finished_now = len(hand) == 0
    if finished_now:
        room.rankings.append(client.seat)
        room.finished.add(client.seat)

    remaining = active_seats(room)
    game_over = len(remaining) <= 1

    if game_over and len(remaining) == 1:
        room.rankings.append(remaining[0])

    # Next player
    nxt = None
    if not game_over:
        nxt = next_seat(room, client.seat)

    # Broadcast
    await broadcast_room(room, 'cards_played', {
        'seat': client.seat,
        'cards': [{'rank': c['rank'], 'suit': c['suit']} for c in played],
        'combo_name': combo_names.get(combo['type'], ''),
        'card_counts': {s: len(room.hands[s]) for s in room.hands},
        'next_player': nxt,
        'finished': finished_now,
        'game_over': game_over,
    })

    if game_over:
        await handle_game_end(room)
    else:
        room.current_player = nxt


async def handle_pass(ws, data):
    client = clients[ws]
    room = rooms.get(client.room_id)
    if not room or room.state != 'playing':
        return
    if room.current_player != client.seat:
        return

    room.pass_count += 1
    active = active_seats(room)
    new_round = room.pass_count >= len(active) - 1

    if new_round:
        room.last_play = None
        room.pass_count = 0

    nxt = next_seat(room, client.seat)
    room.current_player = nxt

    await broadcast_room(room, 'player_passed', {
        'seat': client.seat,
        'next_player': nxt,
        'new_round': new_round,
        'round_leader': room.last_played_by if new_round else None,
    })


async def handle_game_end(room):
    prizes = [0.60, 0.30, 0.10, 0]
    results = []
    for i, seat in enumerate(room.rankings):
        gain = int(room.pot * prizes[i]) if i < len(prizes) else 0
        if seat in room.players:
            room.players[seat].coins += gain
        results.append({'seat': seat, 'name': room.players[seat].name if seat in room.players else '?', 'gain': gain})

    room.state = 'finished'

    await broadcast_room(room, 'game_end', {
        'rankings': results,
        'rake': room.rake,
        'players': room.player_list(),
    })

    # Reset room to waiting
    room.state = 'waiting'
    room.hands = {}
    await broadcast_lobby()


async def handle_set_name(ws, data):
    client = clients[ws]
    name = data.get('name', 'Joueur').strip()[:15]
    if name:
        client.name = name
    await send(ws, 'name_set', {'name': client.name})


async def handle_get_lobby(ws, data):
    room_list = [r.to_lobby_info() for r in rooms.values() if r.state == 'waiting']
    await send(ws, 'lobby_update', {'rooms': room_list})


async def handle_buy_coins(ws, data):
    """Simulate coin purchase."""
    client = clients[ws]
    amount = data.get('coins', 0)
    if amount > 0 and amount <= 5000:
        client.coins += amount
        await send(ws, 'coins_updated', {'coins': client.coins})


async def handle_chat(ws, data):
    client = clients[ws]
    room = rooms.get(client.room_id)
    if not room:
        return
    msg = data.get('message', '').strip()[:200]
    if msg:
        await broadcast_room(room, 'chat', {'from': client.name, 'message': msg})


# ===== MAIN HANDLER =====
HANDLERS = {
    'set_name': handle_set_name,
    'get_lobby': handle_get_lobby,
    'create_room': handle_create_room,
    'join_room': handle_join_room,
    'leave_room': handle_leave_room,
    'start_game': handle_start_game,
    'play_cards': handle_play_cards,
    'pass': handle_pass,
    'buy_coins': handle_buy_coins,
    'chat': handle_chat,
}


async def handler(ws):
    # Register
    clients[ws] = ClientInfo(ws)
    await send(ws, 'welcome', {'coins': clients[ws].coins})

    try:
        async for raw in ws:
            try:
                msg = json.loads(raw)
                msg_type = msg.get('type')
                data = msg.get('data', {})

                if msg_type in HANDLERS:
                    await HANDLERS[msg_type](ws, data)
                else:
                    await send(ws, 'error', {'message': f'Type inconnu: {msg_type}'})
            except json.JSONDecodeError:
                await send(ws, 'error', {'message': 'JSON invalide'})
            except Exception as e:
                print(f"Error: {e}")
                await send(ws, 'error', {'message': str(e)})
    finally:
        # Cleanup
        client = clients.pop(ws, None)
        if client and client.room_id:
            room = rooms.get(client.room_id)
            if room:
                if client.seat in room.players:
                    del room.players[client.seat]
                if room.player_count == 0:
                    rooms.pop(room.id, None)
                else:
                    await broadcast_room(room, 'room_update', {'players': room.player_list()})
                    if room.state == 'playing':
                        room.state = 'waiting'
                        await broadcast_room(room, 'game_aborted', {'reason': f'{client.name} a quitté'})
            await broadcast_lobby()


async def main():
    print(f"TREIZE Server running on ws://{HOST}:{PORT}")
    async with websockets.serve(handler, HOST, PORT):
        await asyncio.Future()


if __name__ == '__main__':
    asyncio.run(main())
