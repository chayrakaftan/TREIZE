// ============================================================
// TREIZE - Le Poker des 13 Cartes
// ============================================================

// ===== CONSTANTES CARTES =====
const SUITS = ['spade','club','diamond','heart'];
const SYM = {spade:'♠',club:'♣',diamond:'♦',heart:'♥'};
const SCOLOR = {spade:'blue',club:'green',diamond:'orange',heart:'red'};
const RANKS = ['3','4','5','6','7','8','9','10','J','Q','K','A','2'];
const RDISP = {'3':'3','4':'4','5':'5','6':'6','7':'7','8':'8','9':'9','10':'10','J':'V','Q':'D','K':'R','A':'A','2':'2'};
const RV = {}; RANKS.forEach((r,i)=>RV[r]=i);
// Ordre couleurs: Pique(fort) > Coeur > Trefle > Carreau(faible)
const SV = {diamond:0,club:1,heart:2,spade:3};
const POS = ['south','west','north','east'];
// Bet levels: {mise, levelMin, coinsMin}
const BET_LEVELS = [
    {bet:1, levelMin:1, coinsMin:0},
    {bet:2, levelMin:5, coinsMin:1000},
    {bet:5, levelMin:10, coinsMin:5000},
    {bet:10, levelMin:20, coinsMin:25000},
    {bet:25, levelMin:35, coinsMin:100000},
    {bet:50, levelMin:50, coinsMin:500000},
];
const BETS = [50,100,200,500];

// ===== SHOP =====
const SHOP_COINS = [
    {id:'c1',amount:50,price:'0,99 €',icon:'🪙',type:'coins'},
    {id:'c2',amount:200,price:'2,99 €',icon:'🪙',type:'coins'},
    {id:'c3',amount:500,price:'5,99 €',icon:'🪙',type:'coins',pop:true},
    {id:'c4',amount:1500,price:'14,99 €',icon:'🪙',type:'coins'},
    {id:'c5',amount:5000,price:'39,99 €',icon:'🪙',type:'coins'},
];
const BETS_DIAMONDS = [5,10,25,50];

// ===== SKINS =====
const TABLE_SKINS = [
    {id:'default',name:'Classique',icon:'🟢',cost:0,rarity:'common',glow:'#4caf50'},
    {id:'royal',name:'Royal',icon:'👑',cost:20,rarity:'common',glow:'#ffd700'},
    {id:'ocean',name:'Océan',icon:'🌊',cost:35,rarity:'common',glow:'#29b6f6'},
    {id:'neon',name:'Néon',icon:'💜',cost:60,rarity:'rare',glow:'#e040fb'},
    {id:'fire',name:'Inferno',icon:'🔥',cost:80,rarity:'rare',glow:'#ff5722'},
    {id:'sakura',name:'Sakura',icon:'🌸',cost:100,rarity:'rare',glow:'#f48fb1'},
    {id:'arctic',name:'Arctique',icon:'❄️',cost:120,rarity:'rare',glow:'#80deea'},
    {id:'jungle',name:'Jungle',icon:'🌿',cost:150,rarity:'epic',glow:'#66bb6a'},
    {id:'sunset',name:'Crépuscule',icon:'🌅',cost:180,rarity:'epic',glow:'#ff7043'},
    {id:'galaxy',name:'Galaxie',icon:'🌌',cost:220,rarity:'epic',glow:'#7c4dff'},
    {id:'golden',name:'Or Massif',icon:'🏆',cost:350,rarity:'legendary',glow:'#ffd700'},
    {id:'diamond',name:'Diamant',icon:'💎',cost:600,rarity:'legendary',glow:'#4fc3f7'},
];
const AVATAR_SKINS = [
    // Common (gratuit / niveau)
    {id:'dolphin',name:'Dauphin',icon:'🐬',cost:0,rarity:'common',glow:'#29b6f6'},
    {id:'otter',name:'Loutre',icon:'🦦',cost:0,rarity:'common',glow:'#8d6e63',unlockLevel:2},
    {id:'sloth',name:'Paresseux',icon:'🦥',cost:0,rarity:'common',glow:'#795548',unlockLevel:3},
    // Rare (diamants)
    {id:'orca',name:'Orque',icon:'🐋',cost:30,rarity:'rare',glow:'#455a64'},
    {id:'fox',name:'Renard',icon:'🦊',cost:40,rarity:'rare',glow:'#ff7043'},
    {id:'seal',name:'Phoque',icon:'🦭',cost:50,rarity:'rare',glow:'#546e7a'},
    {id:'lavafish',name:'Poisson Lave',icon:'🔥',cost:60,rarity:'rare',glow:'#ff5722'},
    {id:'icefish',name:'Poisson Glace',icon:'❄️',cost:60,rarity:'rare',glow:'#80deea'},
    // Épique (diamants)
    {id:'shark',name:'Requin',icon:'🦈',cost:120,rarity:'epic',glow:'#607d8b'},
    {id:'snowleopard',name:'Léopard',icon:'🐆',cost:150,rarity:'epic',glow:'#b0bec5'},
    {id:'eagle',name:'Aigle',icon:'🦅',cost:150,rarity:'epic',glow:'#5d4037'},
    {id:'goldfish',name:'Poisson Or',icon:'🐠',cost:200,rarity:'epic',glow:'#ffd700'},
    // Légendaire (diamants)
    {id:'lion',name:'Lion',icon:'🦁',cost:400,rarity:'legendary',glow:'#ff8f00'},
    {id:'dragon',name:'Dragon',icon:'🐉',cost:500,rarity:'legendary',glow:'#4caf50'},
];
const SHOP_DIAMONDS = [
    {id:'d1',amount:15,price:'0,99 €'},
    {id:'d2',amount:50,price:'2,99 €'},
    {id:'d3',amount:120,price:'5,99 €',pop:true},
    {id:'d4',amount:300,price:'12,99 €'},
    {id:'d5',amount:700,price:'24,99 €'},
    {id:'d6',amount:1500,price:'49,99 €'},
];
const RARITY_LABEL={common:'Commun',rare:'Rare',epic:'Épique',legendary:'Légendaire'};
const RARITY_COLOR={common:'#42a5f5',rare:'#4caf50',epic:'#9c27b0',legendary:'#ffd700'};
const BOT_AVATARS = ['🐬','🦦','🦥','🐋'];
const BOT_NAMES = ['Samolo','Amap','Rachid','Bouclette','Karim','Nadia','Sofiane','Youssef','Zineb','Momo','Fatim','Anis','Leila','Omar'];
// PNG avatar mapping
const AVATAR_IMG = {
    'dolphin':'avatars/dolphin.png',
    'otter':'avatars/otter.png',
    'sloth':'avatars/sloth.png',
    'orca':'avatars/orca.png',
    'fox':'avatars/fox.png',
    'seal':'avatars/seal.png',
    'lavafish':'avatars/lavafish.png',
    'icefish':'avatars/icefish.png',
    'shark':'avatars/shark.png',
    'snowleopard':'avatars/snowleopard.png',
    'eagle':'avatars/eagle.png',
    'goldfish':'avatars/goldfish.png',
    'lion':'avatars/lion.png',
    'dragon':'avatars/dragon.png',
};

// ===== XP / NIVEAUX =====
function xpForLevel(lv){return 100 + (lv-1)*50;}
function levelReward(lv){
    if(lv%10===0)return 5; // 5 diamants tous les 10 niveaux
    return 1; // 1 diamant par niveau
}

// ===== DAILY REWARD & STREAK =====
const DAILY_REWARD = 150;
const DAILY_AD_REWARD = 150;
const DAILY_COOLDOWN_MS = 24*60*60*1000; // 24h
const STREAK_REWARDS = [
    {day:1, coins:50,  diamonds:0, label:'50 🪙'},
    {day:2, coins:100, diamonds:0, label:'100 🪙'},
    {day:3, coins:150, diamonds:1, label:'150 🪙 + 1 💎'},
    {day:4, coins:200, diamonds:0, label:'200 🪙'},
    {day:5, coins:300, diamonds:2, label:'300 🪙 + 2 💎'},
    {day:6, coins:400, diamonds:0, label:'400 🪙'},
    {day:7, coins:500, diamonds:5, label:'500 🪙 + 5 💎'},
];

// ===== STATE =====
let S = {
    coins:500, diamonds:10000, level:1, xp:0,
    gamesPlayed:0,
    lastDailyClaim:0, lastAdClaim:0,
    streak:0, lastStreakDay:'', streakClaimed:[],
    trophies:[], trophyStats:{wins:0,bombs:0,passes:0,turns:0,qfPlayed:0},
    unlockedBets:[1], // paliers débloqués définitivement
    ownedTableSkins:['default'], ownedAvatarSkins:['dolphin'],
    equippedTable:'default', equippedAvatar:'dolphin',
    // Game
    mode:'solo', bet:100,
    names:{south:'Vous',west:'Bot Ouest',north:'Bot Nord',east:'Bot Est'},
    isBot:{south:false,west:true,north:true,east:true},
    hands:{south:[],west:[],north:[],east:[]},
    active:['south','west','north','east'],
    cur:null, lastPlay:null, lastBy:null, passN:0,
    rankings:[], done:new Set(), playing:false,
    pot:0,
    // Multi WS
    ws:null, mySeat:null, roomId:null, isCreator:false,
};

// ===== PERSISTENCE =====
function load(){
    try{
        const d=JSON.parse(localStorage.getItem('treize'));
        if(d){
            ['coins','diamonds','level','xp','gamesPlayed','lastDailyClaim','lastAdClaim',
             'streak','lastStreakDay','streakClaimed','trophies','trophyStats','unlockedBets',
             'ownedTableSkins','ownedAvatarSkins','equippedTable','equippedAvatar'
            ].forEach(k=>{if(d[k]!==undefined)S[k]=d[k];});
            // Migration: old avatars → new defaults
            const validAvatarIds=AVATAR_SKINS.map(s=>s.id);
            S.ownedAvatarSkins=S.ownedAvatarSkins.filter(id=>validAvatarIds.includes(id));
            if(!S.ownedAvatarSkins.includes('dolphin'))S.ownedAvatarSkins.unshift('dolphin');
            if(!validAvatarIds.includes(S.equippedAvatar))S.equippedAvatar='dolphin';
        }
    }catch(e){}
}
function save(){
    localStorage.setItem('treize',JSON.stringify({
        coins:S.coins,diamonds:S.diamonds,level:S.level,xp:S.xp,
        gamesPlayed:S.gamesPlayed,lastDailyClaim:S.lastDailyClaim,lastAdClaim:S.lastAdClaim,
        streak:S.streak,lastStreakDay:S.lastStreakDay,streakClaimed:S.streakClaimed,
        trophies:S.trophies,trophyStats:S.trophyStats,
        ownedTableSkins:S.ownedTableSkins,ownedAvatarSkins:S.ownedAvatarSkins,
        equippedTable:S.equippedTable,equippedAvatar:S.equippedAvatar,
    }));
}

// ===== TOAST SYSTEM =====
function ensureToastContainer(){
    let c=document.querySelector('.toast-container');
    if(!c){c=document.createElement('div');c.className='toast-container';document.body.appendChild(c);}
    return c;
}
function showToast(msg,type='info',icon='ℹ️',duration=3000){
    const c=ensureToastContainer();
    const t=document.createElement('div');
    t.className='toast toast-'+type;
    t.innerHTML=`<span class="toast-icon">${icon}</span><span class="toast-text">${msg}</span>`;
    c.appendChild(t);
    setTimeout(()=>{if(t.parentElement)t.remove()},duration);
}

// ===== PREMIUM MODAL SYSTEM =====
function showModal({title='',desc='',icon='',iconType='img',titleClass='gold',boxClass='',buttons=[]}){
    const ov=document.createElement('div');
    ov.className='modal-overlay';
    ov.onclick=e=>{if(e.target===ov)ov.remove()};
    let iconHtml='';
    if(icon){
        if(iconType==='img')iconHtml=`<img src="${icon}" class="modal-icon" onerror="this.outerHTML='<span class=modal-icon-emoji>⚠️</span>'">`;
        else iconHtml=`<span class="modal-icon-emoji">${icon}</span>`;
    }
    const btnHtml=buttons.map(b=>`<button class="modal-btn ${b.cls||'modal-btn-ghost'}" data-action="${b.action||''}">${b.label}</button>`).join('');
    ov.innerHTML=`<div class="modal-box ${boxClass}">
        ${iconHtml}
        <div class="modal-title ${titleClass}">${title}</div>
        <div class="modal-desc">${desc}</div>
        <div class="modal-btns">${btnHtml}</div>
    </div>`;
    document.body.appendChild(ov);
    ov.querySelectorAll('.modal-btn').forEach(btn=>{
        btn.addEventListener('click',()=>{
            const act=btn.dataset.action;
            ov.remove();
            if(act&&window['_modalCb_'+act])window['_modalCb_'+act]();
        });
    });
    return ov;
}

// ===== EMOTE SYSTEM =====
const EMOTES=['😂','😎','🔥','💀','👏','😤','🥶','💎','🫡','😈'];
let emoteBarOpen=false;
function toggleEmoteBar(){
    const bar=document.getElementById('emote-bar');
    if(!bar)return;
    emoteBarOpen=!emoteBarOpen;
    bar.classList.toggle('open',emoteBarOpen);
}
function sendEmote(emoji,pos){
    pos=pos||'south';
    const pz=document.getElementById('pz-'+pos);
    if(!pz)return;
    const rect=pz.getBoundingClientRect();
    const bubble=document.createElement('div');
    bubble.className='emote-bubble';
    bubble.innerHTML=`<div class="emote-bubble-inner">${emoji}</div>`;
    bubble.style.left=(rect.left+rect.width/2-25)+'px';
    bubble.style.top=(rect.top-20)+'px';
    document.body.appendChild(bubble);
    setTimeout(()=>bubble.remove(),2600);
    emoteBarOpen=false;
    const bar=document.getElementById('emote-bar');
    if(bar)bar.classList.remove('open');
    // Bots react randomly
    if(pos==='south'&&S.playing){
        const delay=800+Math.random()*2000;
        setTimeout(()=>{
            const botPos=POS.filter(p=>p!=='south'&&S.active.includes(p)&&!S.done.has(p));
            if(botPos.length){
                const bp=botPos[Math.floor(Math.random()*botPos.length)];
                sendEmote(EMOTES[Math.floor(Math.random()*EMOTES.length)],bp);
            }
        },delay);
    }
}

// ===== COMBO SPLASH =====
function showComboSplash(name,isBomb){
    const el=document.createElement('div');
    el.className='combo-splash'+(isBomb?' bomb':'');
    el.textContent=name;
    document.body.appendChild(el);
    setTimeout(()=>el.remove(),2000);
}

// ===== SCREENS =====
function showScreen(id){
    document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    // Hide header during game
    const header=document.getElementById('top-header');
    if(header) header.style.display=(id==='screen-game')?'none':'flex';
    if(id==='screen-menu'){updateHUD();updateMenuAvatar();startMenuParticles();}
    else{stopMenuParticles();}
    if(id==='screen-shop')renderShop();
    if(id==='screen-skins')renderSkins('tables');
    if(id==='screen-trophies')renderTrophies();
    if(id==='screen-lobby')refreshLobby();
}

// ===== MENU AVATAR SHOWCASE =====
function updateMenuAvatar(){
    const img=document.getElementById('menu-avatar-img');
    const ring=document.getElementById('avatar-glow-ring');
    const badge=document.getElementById('avatar-level-badge');
    if(!img)return;
    const skin=AVATAR_SKINS.find(s=>s.id===S.equippedAvatar)||AVATAR_SKINS[0];
    const src=AVATAR_IMG[skin.id]||('avatars/'+skin.id+'.png');
    img.src=src;
    // Rarity classes
    img.className='menu-avatar-img rarity-'+skin.rarity;
    ring.className='avatar-glow-ring rarity-'+skin.rarity;
    badge.textContent='Nv.'+S.level;
}

// ===== MENU PARTICLES SYSTEM =====
let _particlesRAF=null;
let _particles=[];
function startMenuParticles(){
    const canvas=document.getElementById('menu-particles');
    if(!canvas)return;
    const ctx=canvas.getContext('2d');
    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;
    const W=canvas.width,H=canvas.height;
    if(_particles.length===0){
        // Grosses bulles océan bien visibles
        for(let i=0;i<25;i++){
            const r=Math.random()*8+2.5;
            _particles.push({
                x:Math.random()*W,
                y:Math.random()*H, // spread across screen initially
                r:r,
                baseX:Math.random()*W,
                speed:Math.random()*.5+.2, // rise speed
                wobbleAmp:Math.random()*35+12, // horizontal wobble
                wobbleSpeed:Math.random()*.003+.001,
                phase:Math.random()*Math.PI*2,
                o:Math.random()*.3+.12, // more visible
                type:'bubble'
            });
        }
        // Petites bulles rapides
        for(let i=0;i<15;i++){
            const r=Math.random()*2.5+.8;
            _particles.push({
                x:Math.random()*W,
                y:Math.random()*H,
                r:r,
                baseX:Math.random()*W,
                speed:Math.random()*.7+.3,
                wobbleAmp:Math.random()*15+5,
                wobbleSpeed:Math.random()*.005+.002,
                phase:Math.random()*Math.PI*2,
                o:Math.random()*.35+.15,
                type:'bubble'
            });
        }
        // Points lumineux (plancton bioluminescent)
        for(let i=0;i<25;i++){
            _particles.push({
                x:Math.random()*W,
                y:Math.random()*H,
                r:Math.random()*1.5+.4,
                dx:(Math.random()-.5)*.15,
                dy:(Math.random()-.5)*.1-.02,
                o:Math.random()*.35+.1,
                phase:Math.random()*Math.PI*2,
                type:'plankton'
            });
        }
    }
    function animate(){
        ctx.clearRect(0,0,W,H);
        const t=Date.now();

        // Draw light rays from surface (god rays)
        ctx.save();
        ctx.globalCompositeOperation='screen';
        for(let i=0;i<4;i++){
            const rx=W*(.15+i*.22)+Math.sin(t*.0004+i*1.5)*40;
            const grad=ctx.createLinearGradient(rx,0,rx+50,H*.7);
            grad.addColorStop(0,'rgba(80,180,255,.06)');
            grad.addColorStop(.2,'rgba(60,160,240,.035)');
            grad.addColorStop(.5,'rgba(40,140,200,.015)');
            grad.addColorStop(1,'transparent');
            ctx.fillStyle=grad;
            ctx.beginPath();
            ctx.moveTo(rx-30,0);ctx.lineTo(rx+70,0);
            ctx.lineTo(rx+130,H*.7);ctx.lineTo(rx-80,H*.7);
            ctx.fill();
        }
        ctx.globalCompositeOperation='source-over';
        ctx.restore();

        _particles.forEach(p=>{
            if(p.type==='bubble'){
                // Rise upward with wobble
                p.y-=p.speed;
                const wobbleX=Math.sin(t*p.wobbleSpeed+p.phase)*p.wobbleAmp;
                const drawX=p.baseX+wobbleX;

                // Reset when off top
                if(p.y<-p.r*2){
                    p.y=H+Math.random()*60;
                    p.baseX=Math.random()*W;
                    p.phase=Math.random()*Math.PI*2;
                }

                const alpha=p.o*(.6+.4*Math.sin(t*.002+p.phase));

                // Bubble: glassy ring
                ctx.beginPath();
                ctx.arc(drawX,p.y,p.r,0,Math.PI*2);
                ctx.strokeStyle='rgba(140,210,255,'+alpha*1.2+')';
                ctx.lineWidth=p.r>4?1.5:(p.r>2?1:.6);
                ctx.stroke();

                // Glassy fill gradient
                const bGrad=ctx.createRadialGradient(drawX-p.r*.2,p.y-p.r*.2,0,drawX,p.y,p.r);
                bGrad.addColorStop(0,'rgba(180,230,255,'+(alpha*.4)+')');
                bGrad.addColorStop(.5,'rgba(80,180,255,'+(alpha*.12)+')');
                bGrad.addColorStop(1,'rgba(40,140,220,'+(alpha*.06)+')');
                ctx.beginPath();ctx.arc(drawX,p.y,p.r,0,Math.PI*2);
                ctx.fillStyle=bGrad;ctx.fill();

                // Specular highlight (top-left bright spot)
                if(p.r>2){
                    ctx.beginPath();
                    ctx.arc(drawX-p.r*.3,p.y-p.r*.3,p.r*.3,0,Math.PI*2);
                    ctx.fillStyle='rgba(220,245,255,'+(alpha*1.8)+')';
                    ctx.fill();
                }
            } else {
                // Plankton: bioluminescent drifting lights
                p.x+=p.dx+Math.sin(t*.001+p.phase)*.1;
                p.y+=p.dy;
                if(p.x<0)p.x=W;if(p.x>W)p.x=0;
                if(p.y<0)p.y=H;if(p.y>H)p.y=0;
                const alpha=p.o*(.4+.6*Math.sin(t*.003+p.phase));
                // Glow halo
                ctx.beginPath();ctx.arc(p.x,p.y,p.r*3,0,Math.PI*2);
                ctx.fillStyle='rgba(80,200,255,'+(alpha*.15)+')';
                ctx.fill();
                // Core
                ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
                ctx.fillStyle='rgba(160,230,255,'+alpha+')';
                ctx.fill();
            }
        });
        _particlesRAF=requestAnimationFrame(animate);
    }
    if(_particlesRAF)cancelAnimationFrame(_particlesRAF);
    animate();
}
function stopMenuParticles(){
    if(_particlesRAF){cancelAnimationFrame(_particlesRAF);_particlesRAF=null;}
}
window.addEventListener('resize',()=>{
    const c=document.getElementById('menu-particles');
    if(c){c.width=window.innerWidth;c.height=window.innerHeight;}
});

// ===== HUD =====
let _prevCoins=null,_prevDiamonds=null;
function updateHUD(){
    const coinsEl=document.getElementById('hud-coins');
    const diaEl=document.getElementById('hud-diamonds');
    const newCoins=S.coins, newDia=S.diamonds;
    // Animate coin counter bump
    if(_prevCoins!==null&&newCoins!==_prevCoins){
        const item=coinsEl.closest('.hud-item');
        if(item){item.classList.remove('coin-bump');void item.offsetWidth;item.classList.add('coin-bump');}
        // Floating +/- number
        spawnHudFloat(coinsEl, newCoins-_prevCoins, '🪙');
    }
    if(_prevDiamonds!==null&&newDia!==_prevDiamonds){
        const item=diaEl.closest('.hud-item');
        if(item){item.classList.remove('dia-bump');void item.offsetWidth;item.classList.add('dia-bump');}
        spawnHudFloat(diaEl, newDia-_prevDiamonds, '💎');
    }
    _prevCoins=newCoins;_prevDiamonds=newDia;
    coinsEl.textContent=newCoins;
    diaEl.textContent=newDia;
    document.getElementById('hud-level').textContent='Nv.'+S.level;
    const need=xpForLevel(S.level);
    document.getElementById('xp-fill').style.width=Math.min(100,S.xp/need*100)+'%';
    const sl=document.getElementById('stats-line');
    if(S.gamesPlayed>0)sl.textContent=`Parties: ${S.gamesPlayed}`;
    updateCalendarBadge();
}
function spawnHudFloat(anchor,diff,icon){
    if(diff===0)return;
    const el=document.createElement('div');
    el.className='hud-float '+(diff>0?'hud-float-up':'hud-float-down');
    el.textContent=(diff>0?'+':'')+diff+' '+icon;
    const rect=anchor.getBoundingClientRect();
    el.style.left=rect.left+'px';
    el.style.top=(rect.top-4)+'px';
    document.body.appendChild(el);
    setTimeout(()=>el.remove(),1200);
}

// ===== DAILY REWARD & STREAK SYSTEM =====
function todayStr(){return new Date().toISOString().slice(0,10)}
function getDailyTimeLeft(){return Math.max(0,DAILY_COOLDOWN_MS-(Date.now()-S.lastDailyClaim))}
function getAdTimeLeft(){return Math.max(0,DAILY_COOLDOWN_MS-(Date.now()-S.lastAdClaim))}
function canClaimDaily(){return getDailyTimeLeft()===0}
function canClaimAd(){return getAdTimeLeft()===0}

function formatCountdown(ms){
    if(ms<=0)return'';
    const h=Math.floor(ms/3600000);
    const m=Math.floor((ms%3600000)/60000);
    const s=Math.floor((ms%60000)/1000);
    return `${h}h${m.toString().padStart(2,'0')}m${s.toString().padStart(2,'0')}s`;
}

// Streak: check on load
function checkStreak(){
    const today=todayStr();
    if(S.lastStreakDay===today)return; // already logged today
    const yesterday=new Date(Date.now()-86400000).toISOString().slice(0,10);
    if(S.lastStreakDay===yesterday){
        S.streak=Math.min(S.streak+1,7);
    }else{
        S.streak=1; // reset
        S.streakClaimed=[];
    }
    S.lastStreakDay=today;
    save();
}

function claimStreakDay(day){
    if(S.streak<day)return;
    if(S.streakClaimed.includes(day))return;
    const r=STREAK_REWARDS[day-1];
    S.coins+=r.coins;
    S.diamonds+=r.diamonds;
    S.streakClaimed.push(day);
    save();updateHUD();renderCalendar();
    showDailyPopup(`+${r.label}`,`Jour ${day} récupéré !`);
}

function claimDaily(){
    if(!canClaimDaily())return;
    S.coins+=DAILY_REWARD;
    S.lastDailyClaim=Date.now();
    save();updateHUD();renderCalendar();
    showDailyPopup(`+${DAILY_REWARD} 🪙`,'Bonus quotidien récupéré !');
}
function claimAd(){
    if(!canClaimAd())return;
    S.coins+=DAILY_AD_REWARD;
    S.lastAdClaim=Date.now();
    save();updateHUD();renderCalendar();
    showDailyPopup(`+${DAILY_AD_REWARD} 🪙`,'Bonus pub récupéré !');
}

function showDailyPopup(amount,msg){
    const pop=document.createElement('div');
    pop.className='daily-popup';
    pop.innerHTML=`<div class="daily-popup-inner"><div class="daily-amount">${amount}</div><div class="daily-msg">${msg}</div></div>`;
    document.body.appendChild(pop);
    setTimeout(()=>pop.remove(),2000);
    showToast(msg,'coins','🎁');
}

// Calendar overlay
function toggleCalendar(){
    const ov=document.getElementById('calendar-overlay');
    ov.classList.toggle('open');
    if(ov.classList.contains('open'))renderCalendar();
}
function closeCalendar(e){
    if(e&&e.target!==document.getElementById('calendar-overlay'))return;
    document.getElementById('calendar-overlay').classList.remove('open');
}

function renderCalendar(){
    checkStreak();
    const grid=document.getElementById('calendar-grid');
    document.getElementById('streak-count').textContent=S.streak;

    // Timers
    const btnDaily=document.getElementById('btn-daily');
    const btnAd=document.getElementById('btn-ad');
    const timerDaily=document.getElementById('daily-timer');
    const timerAd=document.getElementById('ad-timer');
    const dailyLeft=getDailyTimeLeft(),adLeft=getAdTimeLeft();

    btnDaily.disabled=!canClaimDaily();
    btnDaily.innerHTML=canClaimDaily()?`+${DAILY_REWARD} 🪙`:`🔒 ${DAILY_REWARD} 🪙`;
    timerDaily.textContent=canClaimDaily()?'Disponible !':formatCountdown(dailyLeft);
    timerDaily.classList.toggle('ready',canClaimDaily());

    btnAd.disabled=!canClaimAd();
    btnAd.innerHTML=canClaimAd()?`+${DAILY_AD_REWARD} 🪙`:`🔒 ${DAILY_AD_REWARD} 🪙`;
    timerAd.textContent=canClaimAd()?'Disponible !':formatCountdown(adLeft);
    timerAd.classList.toggle('ready',canClaimAd());

    // Streak grid
    grid.innerHTML=STREAK_REWARDS.map(r=>{
        const claimed=S.streakClaimed.includes(r.day);
        const unlocked=S.streak>=r.day;
        const canClaim=unlocked&&!claimed;
        const cls=['cal-day'];
        if(claimed)cls.push('claimed');
        else if(canClaim)cls.push('claimable');
        else cls.push('locked');
        if(r.day===7)cls.push('day7');
        return `<div class="${cls.join(' ')}" onclick="${canClaim?`claimStreakDay(${r.day})`:''}">
            <div class="cal-day-num">Jour ${r.day}</div>
            <div class="cal-day-reward">${r.label}</div>
            <div class="cal-day-status">${claimed?'✅':canClaim?'🎁':'🔒'}</div>
        </div>`;
    }).join('');
}

// Calendar badge (notification dot)
function updateCalendarBadge(){
    const btn=document.getElementById('btn-calendar');
    if(!btn)return;
    checkStreak();
    const hasUnclaimedStreak=STREAK_REWARDS.some(r=>S.streak>=r.day&&!S.streakClaimed.includes(r.day));
    const hasDaily=canClaimDaily()||canClaimAd();
    btn.classList.toggle('has-notif',hasUnclaimedStreak||hasDaily);
}

// Refresh timers every second
setInterval(()=>{
    const ov=document.getElementById('calendar-overlay');
    if(ov&&ov.classList.contains('open'))renderCalendar();
    updateCalendarBadge();
},1000);

function addXP(amount){
    S.xp+=amount;
    let need=xpForLevel(S.level);
    while(S.xp>=need){
        S.xp-=need;
        S.level++;
        const reward=levelReward(S.level);
        S.diamonds+=reward;
        showLevelUp(S.level,reward);
        need=xpForLevel(S.level);
    }
    save();
    updateHUD();
}

function showLevelUp(lv,dia){
    // Débloquer les paliers atteints (permanent)
    BET_LEVELS.forEach(bl=>{
        if(lv>=bl.levelMin && !S.unlockedBets.includes(bl.bet)){
            S.unlockedBets.push(bl.bet);
        }
    });
    // Auto-unlock level-gated avatars
    const unlockedAvatars=[];
    AVATAR_SKINS.forEach(s=>{
        if(s.unlockLevel&&lv>=s.unlockLevel&&!S.ownedAvatarSkins.includes(s.id)){
            S.ownedAvatarSkins.push(s.id);
            unlockedAvatars.push(s.name);
        }
    });
    save();
    const newBet=BET_LEVELS.find(b=>b.levelMin===lv);
    let desc=dia>0?`<b class="dia">+${dia} 💎</b> récupérés !`:'';
    if(newBet)desc+=`<br>🔓 Mise <b>${newBet.bet} 🪙/carte</b> débloquée !`;
    if(unlockedAvatars.length)desc+=`<br>🎭 Avatar${unlockedAvatars.length>1?'s':''} débloqué${unlockedAvatars.length>1?'s':''} : <b>${unlockedAvatars.join(', ')}</b>`;
    window._modalCb_lvlOk=()=>{};
    // Star burst effect
    showStarBurst();
    const avSrc=AVATAR_IMG[S.equippedAvatar]||('avatars/'+S.equippedAvatar+'.png');
    showModal({
        title:`Niveau ${lv} !`,titleClass:'gold',
        icon:avSrc,iconType:'img',boxClass:'success level-up',
        desc:desc,
        buttons:[{label:'Super !',cls:'modal-btn-gold',action:'lvlOk'}]
    });
    showToast(`Niveau ${lv} atteint !`,'level','⭐');
    showConfetti();
}

// ===== SHOP =====
let shopTab='skins';
function renderShop(){
    const g=document.getElementById('shop-grid');
    g.innerHTML=`
        <div style="display:flex;gap:6px;justify-content:center;margin-bottom:12px;">
            <button class="skin-tab${shopTab==='skins'?' active':''}" onclick="shopTab='skins';renderShop()">🎨 Skins</button>
            <button class="skin-tab${shopTab==='diamonds'?' active':''}" onclick="shopTab='diamonds';renderShop()">💎 Diamants</button>
            <button class="skin-tab${shopTab==='coins'?' active':''}" onclick="shopTab='coins';renderShop()">🪙 Pièces</button>
        </div>
        <div style="text-align:center;margin-bottom:8px;font-size:.8rem;color:rgba(255,255,255,.4)">Vous avez <span style="color:#4fc3f7;font-weight:800">${S.diamonds}</span> 💎 · <span style="color:#ffd700;font-weight:800">${S.coins}</span> 🪙</div>
    `;
    if(shopTab==='skins'){
        const allSkins=[
            ...TABLE_SKINS.filter(s=>s.cost).map(s=>({...s,tab:'tables',category:'Table'})),
            ...AVATAR_SKINS.filter(s=>s.cost).map(s=>({...s,tab:'avatars',category:'Avatar'}))
        ].sort((a,b)=>a.cost-b.cost);
        g.innerHTML+=allSkins.map(s=>{
            const owned=s.tab==='tables'?S.ownedTableSkins.includes(s.id):S.ownedAvatarSkins.includes(s.id);
            const rc=RARITY_COLOR[s.rarity]||'#9e9e9e';
            const rl=RARITY_LABEL[s.rarity]||'';
            const glow=s.glow||rc;
            const isLeg=s.rarity==='legendary';
            const isEpic=s.rarity==='epic';
            const glowShadow=isLeg?`box-shadow:0 0 14px ${glow}33,0 0 30px ${glow}18;`:isEpic?`box-shadow:0 0 10px ${glow}22;`:'';
            return `<div class="shop-item${owned?' shop-owned':''}" onclick="buySkin('${s.tab}','${s.id}')" style="position:relative;border-left:3px solid ${rc};${glowShadow}">
                ${owned?`<span class="shop-badge" style="background:linear-gradient(135deg,#4caf50,#2e7d32)">ACHETÉ</span>`:`<span class="shop-badge" style="background:${rc}">${rl}</span>`}
                <div class="shop-left">
                    <span style="font-size:1.6rem;filter:drop-shadow(0 0 6px ${glow}88) drop-shadow(0 2px 4px rgba(0,0,0,.3))">${s.tab==='avatars'?`<img src="${AVATAR_IMG[s.id]||'avatars/'+s.id+'.png'}" style="width:36px;height:36px;border-radius:50%;object-fit:cover" onerror="this.outerHTML='${s.icon}'">`:s.icon}</span>
                    <div><span class="shop-coins" style="color:#fff">${s.name}</span><br><span style="font-size:.65rem;color:${rc};font-weight:700;text-transform:uppercase;letter-spacing:.5px">${s.category} · ${rl}</span></div>
                </div>
                <div class="shop-price shop-price-dia">${owned?'Équiper':s.cost+' 💎'}</div>
            </div>`;
        }).join('');
    }else if(shopTab==='diamonds'){
        g.innerHTML+=SHOP_DIAMONDS.map(i=>`
            <div class="shop-item${i.pop?' popular':''}" onclick="buyDiamonds(${i.amount})" style="position:relative">
                ${i.pop?'<span class="shop-badge">POPULAIRE</span>':''}
                <div class="shop-left"><span style="font-size:1.3rem">💎</span><span class="shop-coins" style="color:#4fc3f7">${i.amount}</span></div>
                <div class="shop-price">${i.price}</div>
            </div>
        `).join('');
    }else{
        g.innerHTML+=SHOP_COINS.map(i=>`
            <div class="shop-item${i.pop?' popular':''}" onclick="buyItem('coins',${i.amount})" style="position:relative">
                ${i.pop?'<span class="shop-badge">POPULAIRE</span>':''}
                <div class="shop-left"><span style="font-size:1.3rem">🪙</span><span class="shop-coins" style="color:#ffd700">${i.amount}</span></div>
                <div class="shop-price">${i.price}</div>
            </div>
        `).join('');
    }
}
function buyItem(type,amount){
    if(type==='coins')S.coins+=amount;
    save();updateHUD();renderShop();
    showToast(`+${amount} 🪙 ajoutées !`,'coins','🪙');
}
function buyDiamonds(amount){
    S.diamonds+=amount;
    save();updateHUD();renderShop();
    showToast(`+${amount} 💎 ajoutés !`,'diamonds','💎');
}
function buySkin(tab,id){
    const list=tab==='tables'?TABLE_SKINS:AVATAR_SKINS;
    const skin=list.find(s=>s.id===id);
    if(!skin)return;
    const owned=tab==='tables'?S.ownedTableSkins:S.ownedAvatarSkins;
    if(owned.includes(id)){
        if(tab==='tables')S.equippedTable=id; else S.equippedAvatar=id;
        save();renderShop();
        return;
    }
    if(S.diamonds<skin.cost){
        showModal({
            title:'Pas assez de diamants !',titleClass:'red',boxClass:'danger',
            icon:'💎',iconType:'emoji',
            desc:`Vous avez <b class="dia">${S.diamonds}</b> 💎 mais il en faut <b class="dia">${skin.cost}</b>`,
            buttons:[{label:'OK',cls:'modal-btn-ghost',action:'closeShopDia'}]
        });
        window._modalCb_closeShopDia=()=>{};
        return;
    }
    window._modalCb_shopBuyYes=()=>{
        S.diamonds-=skin.cost;
        owned.push(id);
        if(tab==='tables')S.equippedTable=id; else S.equippedAvatar=id;
        save();updateHUD();renderShop();
        showToast(`${skin.name} débloqué !`,'success','✅');
    };
    window._modalCb_shopBuyNo=()=>{};
    showModal({
        title:`Acheter ${skin.name} ?`,titleClass:'gold',
        icon:'💎',iconType:'emoji',
        desc:`Ce skin coûte <b class="dia">${skin.cost} 💎</b>`,
        buttons:[
            {label:`Acheter (${skin.cost} 💎)`,cls:'modal-btn-blue',action:'shopBuyYes'},
            {label:'Annuler',cls:'modal-btn-ghost',action:'shopBuyNo'}
        ]
    });
}

// ===== SKINS =====
let currentSkinTab='tables';
function showSkinTab(tab,e){
    currentSkinTab=tab;
    document.querySelectorAll('#screen-skins .skin-tab').forEach(t=>t.classList.remove('active'));
    if(e&&e.target)e.target.classList.add('active');
    else document.querySelector(`.skin-tab[onclick*="${tab}"]`)?.classList.add('active');
    renderSkins(tab);
}
const TABLE_PREVIEWS={
    default:{bg:'radial-gradient(ellipse,#2d7a3a,#1d5a28 60%,#134a1c)',border:'#8B6914',shadow:'#4caf50'},
    royal:{bg:'radial-gradient(ellipse,#5a2d7a,#3a1d5a 60%,#2a134a)',border:'#ffd700',shadow:'#9c27b0'},
    ocean:{bg:'radial-gradient(ellipse,#1a6b8a,#0d4a6b 60%,#0a3050)',border:'#29b6f6',shadow:'#0288d1'},
    neon:{bg:'radial-gradient(ellipse,#2a1a3a,#1a0a2a 60%,#0f0520)',border:'#e040fb',shadow:'#e040fb'},
    fire:{bg:'radial-gradient(ellipse,#7a3a2d,#5a281d 60%,#3a1810)',border:'#ff5722',shadow:'#ff5722'},
    sakura:{bg:'radial-gradient(ellipse,#5a3040,#402030 60%,#2a1520)',border:'#f48fb1',shadow:'#f48fb1'},
    arctic:{bg:'radial-gradient(ellipse,#2a5a6a,#1a3a4a 60%,#0a2530)',border:'#80deea',shadow:'#00bcd4'},
    jungle:{bg:'radial-gradient(ellipse,#1a4a2a,#0d3018 60%,#0a2010)',border:'#66bb6a',shadow:'#4caf50'},
    sunset:{bg:'radial-gradient(ellipse,#7a4a2d,#5a3020 60%,#3a2010)',border:'#ff7043',shadow:'#ff5722'},
    galaxy:{bg:'radial-gradient(ellipse,#2d2d7a,#1a1a50 60%,#0d0d30)',border:'#7c4dff',shadow:'#651fff'},
    golden:{bg:'radial-gradient(ellipse,#6a5a20,#4a3a10 60%,#302808)',border:'#ffd700',shadow:'#ffd700'},
    diamond:{bg:'radial-gradient(ellipse,#2a5a6a,#1a3a5a 60%,#0a2040)',border:'#4fc3f7',shadow:'#00e5ff'},
};
function renderSkins(tab){
    currentSkinTab=tab;
    const list=tab==='tables'?TABLE_SKINS:AVATAR_SKINS;
    const owned=tab==='tables'?S.ownedTableSkins:S.ownedAvatarSkins;
    const equipped=tab==='tables'?S.equippedTable:S.equippedAvatar;
    const g=document.getElementById('skins-list');
    g.innerHTML=list.map(s=>{
        let has=owned.includes(s.id);
        // Auto-unlock level-gated skins
        if(!has&&s.unlockLevel&&S.level>=s.unlockLevel){
            owned.push(s.id);has=true;save();
        }
        const eq=equipped===s.id;
        const rc=RARITY_COLOR[s.rarity]||'#9e9e9e';
        const glow=s.glow||rc;
        const locked=!has&&s.unlockLevel&&S.level<s.unlockLevel;
        let costLabel='';let costColor='';
        if(!has){
            if(locked){costLabel='🔒 Niveau '+s.unlockLevel;costColor='#888';}
            else{costLabel=s.cost?s.cost+' 💎':'Gratuit';costColor='#aaa';}
        }else{
            if(eq){costLabel='✔ Équipé';costColor='#ffd700';}
            else{costLabel='';costColor='';}
        }
        const isLeg=s.rarity==='legendary';
        const isEpic=s.rarity==='epic';
        const glowStyle=isLeg?`box-shadow:0 0 18px ${glow}44,0 0 40px ${glow}22,inset 0 0 15px ${glow}11`:
            isEpic?`box-shadow:0 0 12px ${glow}33,0 0 25px ${glow}18`:``;
        let preview;
        if(tab==='tables'){
            preview=`<img src="tables/${s.id}.png" style="width:70px;height:50px;object-fit:cover;border-radius:12px;border:2px solid ${glow}66;box-shadow:0 0 10px ${glow}44" onerror="this.outerHTML='<span style=font-size:2.5rem>${s.icon}</span>'">`;
        }else{
            const avSrc=AVATAR_IMG[s.id]||('avatars/'+s.id+'.png');
            preview=`<img src="${avSrc}" style="width:72px;height:72px;object-fit:contain;border-radius:50%;overflow:hidden" onerror="this.outerHTML='<span style=font-size:2.5rem>${s.icon}</span>'">`;
        }
        const collBadge=s.collection?`<div class="collection-badge">Collection ${s.collection}</div>`:'';
        return `<div class="skin-card${has?' owned':''}${eq?' equipped':''}" data-rarity="${s.rarity||'common'}" style="${glowStyle}" onclick="skinAction('${tab}','${s.id}')">
            ${collBadge}
            <div class="skin-glow-ring" style="background:radial-gradient(circle,${glow}25 0%,transparent 70%)"></div>
            <div class="skin-preview" style="filter:drop-shadow(0 0 8px ${glow}88)">${preview}</div>
            <div class="skin-name">${s.name}</div>
            <div style="font-size:.6rem;color:${rc};font-weight:800;margin-bottom:3px;text-transform:uppercase;letter-spacing:1px">${RARITY_LABEL[s.rarity]||''}</div>
            <div class="skin-cost" style="color:${costColor}">${costLabel}</div>
        </div>`;
    }).join('');
}
function skinAction(tab,id){
    const list=tab==='tables'?TABLE_SKINS:AVATAR_SKINS;
    const skin=list.find(s=>s.id===id);
    if(!skin)return;
    const owned=tab==='tables'?S.ownedTableSkins:S.ownedAvatarSkins;
    if(owned.includes(id)){
        if(tab==='tables')S.equippedTable=id; else S.equippedAvatar=id;
        save();renderSkins(tab);
    }else{
        // Level-locked skin
        if(skin.unlockLevel&&S.level<skin.unlockLevel){
            showToast(`Déblocable au niveau ${skin.unlockLevel}`,'error','🔒');
            return;
        }
        if(!skin.cost){
            owned.push(id);
            if(tab==='tables')S.equippedTable=id; else S.equippedAvatar=id;
            save();renderSkins(tab);
            return;
        }
        if(S.diamonds<skin.cost){
            showModal({
                title:'Pas assez de diamants !',titleClass:'red',boxClass:'danger',
                icon:'💎',iconType:'emoji',
                desc:`Vous avez <b class="dia">${S.diamonds}</b> 💎 mais il en faut <b class="dia">${skin.cost}</b>`,
                buttons:[
                    {label:'Acheter des 💎',cls:'modal-btn-blue',action:'goShop'},
                    {label:'Fermer',cls:'modal-btn-ghost',action:'close'}
                ]
            });
            window._modalCb_goShop=()=>showScreen('screen-shop');
            window._modalCb_close=()=>{};
            return;
        }
        window._modalCb_buyYes=()=>{
            S.diamonds-=skin.cost;
            owned.push(id);
            if(tab==='tables')S.equippedTable=id; else S.equippedAvatar=id;
            save();updateHUD();renderSkins(tab);
            showToast(`${skin.name} débloqué !`,'success','✅');
        };
        window._modalCb_buyNo=()=>{};
        showModal({
            title:`Acheter ${skin.name} ?`,titleClass:'gold',
            icon:tab==='tables'?`tables/${skin.id}.png`:(AVATAR_IMG[skin.id]||`avatars/${skin.id}.png`),iconType:'img',
            desc:`Ce skin coûte <b class="dia">${skin.cost} 💎</b>`,
            buttons:[
                {label:`Acheter (${skin.cost} 💎)`,cls:'modal-btn-blue',action:'buyYes'},
                {label:'Annuler',cls:'modal-btn-ghost',action:'buyNo'}
            ]
        });
    }
}

// ===== CARD ENGINE =====
function cv(c){return RV[c.rank]*4+SV[c.suit]}
function cid(c){return c.rank+'-'+c.suit}
function mkDeck(){const d=[];SUITS.forEach(s=>RANKS.forEach(r=>d.push({rank:r,suit:s})));return d}
function shuffle(d){for(let i=d.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[d[i],d[j]]=[d[j],d[i]]}return d}
function sortH(h){return h.sort((a,b)=>cv(b)-cv(a))}

function getCombo(cards){
    if(!cards||!cards.length)return null;
    const n=cards.length, s=[...cards].sort((a,b)=>cv(a)-cv(b));
    const rr=s.map(c=>RV[c.rank]),ss=s.map(c=>c.suit);
    const sameR=new Set(rr).size===1, sameS=new Set(ss).size===1;
    if(n===1)return{type:'single',str:cv(s[0])};
    if(n===2&&sameR)return{type:'pair',str:rr[0]*4+Math.max(...s.map(c=>SV[c.suit]))};
    if(n===3&&sameR)return{type:'triple',str:rr[0]};
    // n===4 seul n'est PAS valide (le carré est 5 cartes: 4 pareilles + 1 kicker)
    if(n>=5){
        let isSt=!rr.includes(RV['2']);
        if(isSt)for(let i=1;i<n;i++)if(rr[i]!==rr[i-1]+1){isSt=false;break}
        if(isSt){
            if(n===5&&sameS)return{type:'bomb_sf',str:cv(s[n-1]),bomb:true};
            return{type:'straight',len:n,str:cv(s[n-1])};
        }
    }
    if(n===5){
        const rc={};s.forEach(c=>rc[c.rank]=(rc[c.rank]||0)+1);
        const cv2=Object.values(rc);
        // Carré (Bombe) = 4 pareilles + 1 kicker
        if(cv2.includes(4)){
            const qr=Object.keys(rc).find(r=>rc[r]===4);
            return{type:'bomb_quad',str:RV[qr],bomb:true};
        }
        // Full House
        if(cv2.includes(3)&&cv2.includes(2)){
            const tr=Object.keys(rc).find(r=>rc[r]===3);
            return{type:'fullhouse',str:RV[tr]};
        }
        // Couleur (Flush) - 5 cards same suit, not a straight
        if(sameS){
            return{type:'flush',str:SV[ss[0]]*100+cv(s[n-1])};
        }
    }
    return null;
}

// Hierarchy for 5-card combos: straight < flush < fullhouse < bomb_quad < bomb_sf
const COMBO5_RANK={straight:1,flush:2,fullhouse:3,bomb_quad:4,bomb_sf:5};

function canBeat(nc,lc){
    if(!lc)return true;
    if(nc.bomb){
        if(!lc.bomb)return true;
        if(nc.type==='bomb_sf'&&lc.type==='bomb_quad')return true;
        if(nc.type==='bomb_quad'&&lc.type==='bomb_sf')return false;
        return nc.str>lc.str;
    }
    if(lc.bomb)return false;
    // 5-card combo hierarchy: a higher-ranked combo type always wins
    const ncR=COMBO5_RANK[nc.type],lcR=COMBO5_RANK[lc.type];
    if(ncR&&lcR){
        if(ncR>lcR)return true;
        if(ncR<lcR)return false;
        // Same type
        if(nc.type==='straight'&&nc.len!==lc.len)return false;
        return nc.str>lc.str;
    }
    if(nc.type!==lc.type)return false;
    if(nc.type==='straight'&&nc.len!==lc.len)return false;
    return nc.str>lc.str;
}

// ===== DEALING =====
function deal(){
    const d=shuffle(mkDeck());
    const n=S.active.length,per=Math.floor(52/n);
    S.active.forEach((p,i)=>{
        S.hands[p]=sortH(d.slice(i*per,(i+1)*per));
    });
}
function findStarter(){
    // If there's a previous winner, they start (and can play anything)
    if(S.lastWinner){
        S.mustPlay3D=false;
        return S.lastWinner;
    }
    // First game: find who has 3♦ - they must play it
    for(const p of S.active)for(const c of S.hands[p])if(c.rank==='3'&&c.suit==='diamond')return p;
    return S.active[0];
}

// ===== RENDER =====
function mkCard(c,face=true,sm=false){
    const d=document.createElement('div');
    if(face){
        d.className='card card-face '+SCOLOR[c.suit]+(sm?' card-sm':'');
        d.innerHTML=`
            <div class="corner corner-tl"><span class="c-rank">${RDISP[c.rank]}</span><span class="c-suit">${SYM[c.suit]}</span></div>
            <div class="center-suit">${SYM[c.suit]}</div>
            <div class="corner corner-br"><span class="c-rank">${RDISP[c.rank]}</span><span class="c-suit">${SYM[c.suit]}</span></div>
        `;
        d.dataset.cid=cid(c);
    }else{
        d.className='card card-back'+(sm?' card-sm':'');
        d.innerHTML='<img src="assets/cardback_blue.png" class="card-back-img" alt="">';
    }
    return d;
}

function renderHands(){
    const playable=getPlayableCardIds();
    S.active.forEach(p=>{
        const el=document.getElementById('hand-'+p);
        el.innerHTML='';
        const showFace=(p==='south');
        const isV=(p==='west'||p==='east');
        if(showFace){
            S.hands[p].forEach(c=>{
                const ce=mkCard(c,true);
                ce.style.cursor='pointer';
                ce.addEventListener('click',()=>toggleSel(ce,c));
                if(highlightedSuit&&c.suit!==highlightedSuit){
                    ce.style.opacity='0.35';
                    ce.style.filter='grayscale(0.6)';
                }
                else if(playable&&!playable.has(cid(c))){
                    ce.style.opacity='0.4';
                    ce.style.filter='brightness(0.6) grayscale(0.4)';
                }
                el.appendChild(ce);
            });
        }else{
            renderOpponentStack(el,S.hands[p].length,isV);
        }
    });
    updCounts();
    if(S.playing)detectCombos();
}

function renderOpponentStack(container,count,isVertical){
    if(count<=0){container.innerHTML='';return;}
    const wrap=document.createElement('div');
    wrap.className='opp-fan'+(isVertical?' opp-fan-v':'');
    // Fan: show up to count cards (max visible ~13), spread angle based on count
    const show=Math.min(count,13);
    const maxSpread=isVertical?35:45;
    const spread=Math.min(maxSpread, show*3);
    const startAngle=-spread/2;
    const step=show>1?spread/(show-1):0;
    for(let i=0;i<show;i++){
        const card=document.createElement('div');
        card.className='opp-fan-card';
        card.innerHTML='<img src="assets/cardback_blue.png" class="card-back-img" alt="">';
        const angle=startAngle+step*i;
        card.style.transform=`rotate(${angle}deg)`;
        card.style.zIndex=i;
        wrap.appendChild(card);
    }
    // Count badge
    const badge=document.createElement('div');
    badge.className='opp-count-badge';
    badge.textContent=count;
    wrap.appendChild(badge);
    container.appendChild(wrap);
}

function updCounts(){
    S.active.forEach(p=>{
        const e=document.getElementById('pc-'+p);
        if(e)e.textContent=S.hands[p].length;
    });
}

function renderPlayed(cards){
    const a=document.getElementById('played-area');
    a.innerHTML='';
    if(cards){
        cards.forEach((c,i)=>{
            const el=mkCard(c,true);
            el.classList.add('card-played-enter');
            el.style.animationDelay=(i*60)+'ms';
            a.appendChild(el);
        });
    }
}

function setMsg(t){document.getElementById('game-msg').textContent=t}
function setCombo(t){document.getElementById('combo-msg').textContent=t}

// ===== PLAYABLE CARD DETECTION =====
function getPlayableCardIds(){
    if(!S.playing||S.cur!=='south')return null;
    const h=S.hands.south;
    if(!h||!h.length)return null;

    // First game first turn: only 3♦ and cards that combo with it
    if(S.mustPlay3D&&!S.lastPlay){
        return get3DPlayableIds(h);
    }

    // Free turn: all cards playable
    if(!S.lastPlay||S.lastBy==='south')return null;
    const playable=new Set();
    const lp=S.lastPlay;
    // Check each possible subset that could beat lastPlay
    // Singles
    if(lp.type==='single'){
        h.forEach(c=>{const co=getCombo([c]);if(co&&canBeat(co,lp))playable.add(cid(c))});
    }
    // Pairs
    if(lp.type==='pair'){
        const grp={};h.forEach(c=>{if(!grp[c.rank])grp[c.rank]=[];grp[c.rank].push(c)});
        for(const r in grp){
            if(grp[r].length>=2){
                for(let i=0;i<grp[r].length;i++)for(let j=i+1;j<grp[r].length;j++){
                    const co=getCombo([grp[r][i],grp[r][j]]);
                    if(co&&canBeat(co,lp))grp[r].forEach(c=>playable.add(cid(c)));
                }
            }
        }
    }
    // Triples
    if(lp.type==='triple'){
        const grp={};h.forEach(c=>{if(!grp[c.rank])grp[c.rank]=[];grp[c.rank].push(c)});
        for(const r in grp){
            if(grp[r].length>=3){
                const co=getCombo(grp[r].slice(0,3));
                if(co&&canBeat(co,lp))grp[r].forEach(c=>playable.add(cid(c)));
            }
        }
    }
    // Straights
    if(lp.type==='straight'){
        const len=lp.len;
        const sorted=[...h].filter(c=>RV[c.rank]<RV['2']).sort((a,b)=>cv(a)-cv(b));
        // Try all consecutive sequences of length len
        const byRank={};sorted.forEach(c=>{if(!byRank[RV[c.rank]])byRank[RV[c.rank]]=[];byRank[RV[c.rank]].push(c)});
        const ranks=Object.keys(byRank).map(Number).sort((a,b)=>a-b);
        for(let i=0;i<=ranks.length-len;i++){
            let ok=true;
            for(let j=1;j<len;j++)if(ranks[i+j]!==ranks[i]+j){ok=false;break}
            if(ok){
                const cards=[];
                for(let j=0;j<len;j++)cards.push(byRank[ranks[i+j]][0]);
                const co=getCombo(cards);
                if(co&&canBeat(co,lp))cards.forEach(c=>playable.add(cid(c)));
            }
        }
    }
    // 5-card combos (flush, fullhouse)
    if(lp.type==='flush'||lp.type==='fullhouse'){
        // Flush: 5 same suit
        const bySuit={};h.forEach(c=>{if(!bySuit[c.suit])bySuit[c.suit]=[];bySuit[c.suit].push(c)});
        for(const s in bySuit){
            if(bySuit[s].length>=5){
                const sorted5=bySuit[s].sort((a,b)=>cv(a)-cv(b));
                for(let i=sorted5.length-5;i>=0;i--){
                    const cards=sorted5.slice(i,i+5);
                    const co=getCombo(cards);
                    if(co&&canBeat(co,lp))cards.forEach(c=>playable.add(cid(c)));
                }
            }
        }
        // Fullhouse: triple+pair
        const grp={};h.forEach(c=>{if(!grp[c.rank])grp[c.rank]=[];grp[c.rank].push(c)});
        const trips=Object.keys(grp).filter(r=>grp[r].length>=3);
        const pairs=Object.keys(grp).filter(r=>grp[r].length>=2);
        trips.forEach(t=>{
            pairs.forEach(p=>{
                if(t===p)return;
                const cards=[...grp[t].slice(0,3),...grp[p].slice(0,2)];
                const co=getCombo(cards);
                if(co&&canBeat(co,lp)){cards.forEach(c=>playable.add(cid(c)))}
            });
        });
    }
    // Bombs always playable: carré = 4 pareilles + 1 kicker (5 cartes)
    const grp2={};h.forEach(c=>{if(!grp2[c.rank])grp2[c.rank]=[];grp2[c.rank].push(c)});
    for(const r in grp2){
        if(grp2[r].length>=4){
            const quadCards=grp2[r].slice(0,4);
            const remaining=h.filter(c=>!quadCards.some(qc=>cid(qc)===cid(c)));
            if(remaining.length>0){
                const bomb5=[...quadCards,remaining[0]];
                const co=getCombo(bomb5);
                if(co&&canBeat(co,lp)){bomb5.forEach(c=>playable.add(cid(c)));}
            }
        }
    }
    // Quinte flush (5 consecutive same suit)
    const bySuit2={};h.forEach(c=>{if(!bySuit2[c.suit])bySuit2[c.suit]=[];bySuit2[c.suit].push(c)});
    for(const s in bySuit2){
        if(bySuit2[s].length>=5){
            const sc=bySuit2[s].filter(c=>RV[c.rank]<RV['2']).sort((a,b)=>cv(a)-cv(b));
            for(let i=0;i<=sc.length-5;i++){
                let ok=true;
                for(let j=1;j<5;j++)if(RV[sc[i+j].rank]!==RV[sc[i].rank]+j){ok=false;break}
                if(ok){
                    const cards=sc.slice(i,i+5);
                    const co=getCombo(cards);
                    if(co&&canBeat(co,lp))cards.forEach(c=>playable.add(cid(c)));
                }
            }
        }
    }
    return playable.size>0?playable:new Set(); // empty set = nothing playable
}

function get3DPlayableIds(h){
    const playable=new Set();
    const d3=h.find(c=>c.rank==='3'&&c.suit==='diamond');
    if(!d3)return null; // player doesn't have 3♦, shouldn't happen
    const d3id=cid(d3);
    // 3♦ itself is always playable (as single)
    playable.add(d3id);
    // Pair: other 3s
    const other3s=h.filter(c=>c.rank==='3'&&c.suit!=='diamond');
    other3s.forEach(c=>playable.add(cid(c)));
    // Triple: if we have 3+ threes
    // (already added above)
    // Straight including 3♦: need consecutive ranks starting from or including 3
    // 3=rank0, 4=rank1, 5=rank2 etc. Find sequences of 3+ consecutive that include rank 0
    const byRank={};h.filter(c=>RV[c.rank]<RV['2']).forEach(c=>{
        if(!byRank[RV[c.rank]])byRank[RV[c.rank]]=[];
        byRank[RV[c.rank]].push(c);
    });
    // 3♦ is rank 0, check sequences starting at 0
    if(byRank[0]&&byRank[1]&&byRank[2]){
        // At least 3-4-5 straight possible
        let len=3;
        while(byRank[len]&&len<13)len++;
        // Add all cards in ranks 0..len-1
        for(let r=0;r<len;r++){
            byRank[r].forEach(c=>playable.add(cid(c)));
        }
    }
    // Flush: 5+ diamonds including 3♦
    const diamonds=h.filter(c=>c.suit==='diamond');
    if(diamonds.length>=5){
        diamonds.forEach(c=>playable.add(cid(c)));
    }
    // Full house: 3♦ in a pair of 3s + a triple, or 3♦ in triple of 3s + a pair
    const grp={};h.forEach(c=>{if(!grp[c.rank])grp[c.rank]=[];grp[c.rank].push(c)});
    const threes=grp['3']||[];
    if(threes.length>=3){
        // Triple of 3s: need any pair for full house
        const pairRanks=Object.keys(grp).filter(r=>r!=='3'&&grp[r].length>=2);
        if(pairRanks.length>0){
            threes.forEach(c=>playable.add(cid(c)));
            pairRanks.forEach(r=>grp[r].forEach(c=>playable.add(cid(c))));
        }
    }
    if(threes.length>=2){
        // Pair of 3s: need any triple for full house
        const tripRanks=Object.keys(grp).filter(r=>r!=='3'&&grp[r].length>=3);
        if(tripRanks.length>0){
            threes.forEach(c=>playable.add(cid(c)));
            tripRanks.forEach(r=>grp[r].forEach(c=>playable.add(cid(c))));
        }
    }
    // Bomb quad: 4 threes (unlikely but possible)
    if(threes.length>=4){
        threes.forEach(c=>playable.add(cid(c)));
    }
    // Quinte flush: consecutive same suit including 3♦
    const diamondsByRank={};diamonds.filter(c=>RV[c.rank]<RV['2']).forEach(c=>{
        diamondsByRank[RV[c.rank]]=c;
    });
    if(diamondsByRank[0]){
        let qfLen=1;
        while(diamondsByRank[qfLen])qfLen++;
        if(qfLen>=5){
            for(let r=0;r<qfLen;r++)playable.add(cid(diamondsByRank[r]));
        }
    }
    return playable;
}

// ===== SORTING & COMBO DETECTION =====
let sortMode='value';
let highlightedSuit=null; // currently highlighted suit

function sortByValue(){
    sortMode='value';
    highlightedSuit=null;
    S.hands.south=S.hands.south.sort((a,b)=>cv(b)-cv(a));
    document.querySelectorAll('.sort-btn').forEach(b=>b.classList.remove('active'));
    document.querySelector('.sort-btn').classList.add('active');
    renderHands();detectCombos();
}

function suitFilter(suit){
    if(highlightedSuit===suit){
        // Second click: move this suit to the left, keep order within each group
        const ofSuit=S.hands.south.filter(c=>c.suit===suit).sort((a,b)=>cv(b)-cv(a));
        const rest=S.hands.south.filter(c=>c.suit!==suit).sort((a,b)=>cv(b)-cv(a));
        S.hands.south=[...ofSuit,...rest];
        highlightedSuit=null;
        sortMode='custom';
        document.querySelectorAll('.sort-btn').forEach(b=>b.classList.remove('active'));
        renderHands();detectCombos();
    } else {
        // First click: highlight cards of this suit
        highlightedSuit=suit;
        document.querySelectorAll('.sort-btn').forEach(b=>b.classList.remove('active'));
        // Activate the matching suit button
        document.querySelectorAll('.sort-btn.suit-filter').forEach(b=>{
            if(b.title==={spade:'Pique',heart:'Coeur',club:'Trèfle',diamond:'Carreau'}[suit])b.classList.add('active');
        });
        renderHands();detectCombos();
    }
}

function detectCombos(){
    const h=S.hands.south;
    const hints=document.getElementById('combo-hints');
    if(!hints||!h.length){if(hints)hints.innerHTML='';return}

    // Build available combo types
    const grp={};h.forEach(c=>{if(!grp[c.rank])grp[c.rank]=[];grp[c.rank].push(c)});
    const types=[];
    const allCombos={};

    // Helper: if mustPlay3D, only keep combos containing 3♦
    const must3D=S.mustPlay3D&&!S.lastPlay;
    const has3D=combo=>combo.cards.some(c=>c.rank==='3'&&c.suit==='diamond');
    const filterMust=list=>must3D?list.filter(has3D):list;

    // Pairs
    const pairCombos=filterMust([]);
    for(const r in grp)if(grp[r].length>=2)pairCombos.push({cards:grp[r].slice(0,2)});
    const filteredPairs=filterMust(pairCombos);
    if(filteredPairs.length){types.push('Paire');allCombos['Paire']=filteredPairs}

    // Brelans
    const triCombos=[];
    for(const r in grp)if(grp[r].length>=3)triCombos.push({cards:grp[r].slice(0,3)});
    const filteredTri=filterMust(triCombos);
    if(filteredTri.length){types.push('Brelan');allCombos['Brelan']=filteredTri}

    // Couleur (flush)
    const suitGrp={};h.forEach(c=>{if(!suitGrp[c.suit])suitGrp[c.suit]=[];suitGrp[c.suit].push(c)});
    const flushCombos=[];
    for(const suit in suitGrp){
        if(suitGrp[suit].length>=5){
            const sorted=[...suitGrp[suit]].sort((a,b)=>cv(b)-cv(a));
            // If 3♦ must be played, force it into diamond flush
            if(S.mustPlay3D&&suit==='diamond'){
                const d3=sorted.find(c=>c.rank==='3'&&c.suit==='diamond');
                if(d3){
                    const rest=sorted.filter(c=>c!==d3).slice(0,4);
                    flushCombos.push({cards:[...rest,d3]});
                }else{
                    flushCombos.push({cards:sorted.slice(0,5)});
                }
            }else if(!S.mustPlay3D||suit!=='diamond'){
                flushCombos.push({cards:sorted.slice(0,5)});
            }
        }
    }
    const filteredFlush=filterMust(flushCombos);
    if(filteredFlush.length){types.push('Couleur');allCombos['Couleur']=filteredFlush}

    // Full
    const fullCombos=[];
    const ts=Object.keys(grp).filter(r=>grp[r].length>=3);
    const ps=Object.keys(grp).filter(r=>grp[r].length>=2);
    for(const t of ts)for(const p of ps){
        if(t===p)continue;
        fullCombos.push({cards:[...grp[t].slice(0,3),...grp[p].slice(0,2)]});
    }
    const filteredFull=filterMust(fullCombos);
    if(filteredFull.length){types.push('Full');allCombos['Full']=filteredFull}

    // Suite (5+ consécutives)
    const non2=h.filter(c=>RV[c.rank]<RV['2']);
    const byRank={};non2.forEach(c=>{if(!byRank[RV[c.rank]])byRank[RV[c.rank]]=[];byRank[RV[c.rank]].push(c)});
    const rvKeys=Object.keys(byRank).map(Number).sort((a,b)=>a-b);
    const suiteCombos=[];
    for(let len=5;len<=rvKeys.length;len++){
        for(let i=0;i<=rvKeys.length-len;i++){
            let ok=true;for(let j=1;j<len;j++)if(rvKeys[i+j]!==rvKeys[i]+j){ok=false;break}
            if(ok){
                const cards=[];
                for(let j=0;j<len;j++)cards.push(byRank[rvKeys[i+j]][0]);
                suiteCombos.push({cards});
            }
        }
    }
    const filteredSuite=filterMust(suiteCombos);
    if(filteredSuite.length){types.push('Suite');allCombos['Suite']=filteredSuite}

    // Carré (5 cartes: 4 pareilles + 1 kicker)
    const quadCombos=[];
    for(const r in grp){
        if(grp[r].length>=4){
            const quad=grp[r].slice(0,4);
            const remaining=h.filter(c=>!quad.some(qc=>cid(qc)===cid(c)));
            if(remaining.length>0){
                // Try each possible kicker
                for(const kick of remaining){
                    quadCombos.push({cards:[...quad,kick]});
                }
            }
        }
    }
    const filteredQuad=filterMust(quadCombos);
    if(filteredQuad.length){types.push('Carré');allCombos['Carré']=filteredQuad}

    // Store for filter clicks
    window._allCombos=allCombos;

    // Render filter buttons (only available combos)
    hints.innerHTML=types.map(t=>`<button class="hint-btn" onclick="filterComboType('${t}')">${t}</button>`).join('');
}

let activeComboFilter=null;
let comboFilterIndex=-1;
function filterComboType(type){
    const allCombos=window._allCombos&&window._allCombos[type];
    if(!allCombos||!allCombos.length)return;

    // Filter to only playable combos (that can beat lastPlay)
    const combos=allCombos.filter(combo=>{
        const co=getCombo(combo.cards);
        return co&&canBeat(co,S.lastPlay);
    });
    if(!combos.length)return; // no playable combo of this type

    if(activeComboFilter===type){
        comboFilterIndex=(comboFilterIndex+1)%combos.length;
        if(comboFilterIndex===0&&combos.length===1){
            activeComboFilter=null;comboFilterIndex=-1;
            clearSel();
            renderHands();
            return;
        }
    } else {
        activeComboFilter=type;
        comboFilterIndex=0;
    }

    const combo=combos[comboFilterIndex];

    // Just select the combo cards in place (no reordering)
    renderHands();
    clearSel();
    combo.cards.forEach(c=>{
        const els=document.querySelectorAll('#hand-south .card');
        els.forEach(el=>{if(el.dataset.cid===cid(c)){sel.push(c);el.classList.add('sel')}});
    });
    const co=getCombo(sel);
    document.getElementById('btn-play').disabled=!(co&&canBeat(co,S.lastPlay));
}

function renderHandsWithComboHighlight(comboCardIds){
    const playable=getPlayableCardIds();
    S.active.forEach(p=>{
        const el=document.getElementById('hand-'+p);
        el.innerHTML='';
        const showFace=(p==='south');
        const isV=(p==='west'||p==='east');
        if(showFace){
            S.hands[p].forEach(c=>{
                const ce=mkCard(c,true);
                ce.style.cursor='pointer';
                ce.addEventListener('click',()=>toggleSel(ce,c));
                if(playable&&!playable.has(cid(c))){
                    ce.style.opacity='0.4';
                    ce.style.filter='brightness(0.6) grayscale(0.4)';
                }
                el.appendChild(ce);
            });
        }else{
            renderOpponentStack(el,S.hands[p].length,isV);
        }
    });
    updCounts();
}

function selectComboHint(idx){
    const combo=window._comboHints&&window._comboHints[idx];
    if(!combo)return;
    clearSel();
    combo.cards.forEach(c=>{
        const els=document.querySelectorAll('#hand-south .card');
        els.forEach(el=>{if(el.dataset.cid===cid(c)){sel.push(c);el.classList.add('sel')}});
    });
    const co=getCombo(sel);
    document.getElementById('btn-play').disabled=!(co&&canBeat(co,S.lastPlay));
}

function hlPlayer(p){
    POS.forEach(x=>document.getElementById('pz-'+x).classList.remove('active-turn'));
    if(p)document.getElementById('pz-'+p).classList.add('active-turn');
}

const BOT_SKIN_IDS = ['default','dolphin','octopus','tropical'];
function getAvatarId(p){
    if(p==='south')return S.equippedAvatar||'default';
    const idx=POS.indexOf(p);
    return BOT_SKIN_IDS[idx]||'default';
}

function updLabels(){
    S.active.forEach(p=>{
        const nameEl=document.getElementById('pn-'+p);
        const avatarEl=document.getElementById('pa-'+p);
        if(nameEl)nameEl.textContent=S.names[p];
        if(avatarEl){
            const skinId=getAvatarId(p);
            const imgSrc=AVATAR_IMG[skinId]||('avatars/'+skinId+'.png');
            avatarEl.innerHTML=`<img src="${imgSrc}" style="width:100%;height:100%;object-fit:cover;border-radius:50%" onerror="this.parentElement.textContent='🐟'">`;
            avatarEl.style.background='transparent';
            avatarEl.style.padding='0';
            avatarEl.style.overflow='hidden';
            // Level border system for south player
            if(p==='south'){
                avatarEl.classList.remove('border-bronze','border-silver','border-gold','border-diamond');
                if(S.level>50) avatarEl.classList.add('border-diamond');
                else if(S.level>=26) avatarEl.classList.add('border-gold');
                else if(S.level>=11) avatarEl.classList.add('border-silver');
                else avatarEl.classList.add('border-bronze');
            }
        }
    });
    POS.forEach(p=>{
        const pz=document.getElementById('pz-'+p);
        pz.style.display=S.active.includes(p)?'':'none';
        // Player zone glow based on avatar rarity
        if(S.active.includes(p)){
            const skinId=getAvatarId(p);
            const skinDef=AVATAR_SKINS.find(s=>s.id===skinId);
            pz.classList.remove('glow-common','glow-rare','glow-epic','glow-legendary');
            if(skinDef)pz.classList.add('glow-'+skinDef.rarity);
        }
    });
}

// ===== SELECTION =====
let sel=[];
function toggleSel(el,c){
    if(!S.playing||S.cur!=='south')return;
    const i=sel.findIndex(x=>cid(x)===cid(c));
    if(i>=0){sel.splice(i,1);el.classList.remove('sel')}
    else{sel.push(c);el.classList.add('sel')}
    const btn=document.getElementById('btn-play');
    if(sel.length>0){
        const co=getCombo(sel);
        let canPlay=co&&canBeat(co,S.lastPlay);
        // First game first turn: must include 3♦
        if(canPlay&&S.mustPlay3D&&!S.lastPlay){
            canPlay=sel.some(x=>x.rank==='3'&&x.suit==='diamond');
        }
        btn.disabled=!canPlay;
    }else btn.disabled=true;
}
function clearSel(){
    sel=[];
    document.querySelectorAll('.card.sel').forEach(e=>e.classList.remove('sel'));
    document.getElementById('btn-play').disabled=true;
}

// ===== LAST CARD SYSTEM =====
function showLastAlert(playerName){
    const d=document.createElement('div');
    d.className='last-alert';
    d.innerHTML=`<div class="last-alert-inner">LAST</div><div style="font-size:1.2rem;color:#fff;text-align:center;margin-top:8px;font-weight:600">${playerName}</div>`;
    document.body.appendChild(d);
    setTimeout(()=>d.remove(),2000);
}

function addLastBadge(player){
    const zone=document.getElementById('pz-'+player);
    if(!zone||zone.querySelector('.last-badge'))return;
    const badge=document.createElement('span');
    badge.className='last-badge';
    badge.textContent='LAST';
    zone.querySelector('.pz-info').appendChild(badge);
}

function removeLastBadge(player){
    const zone=document.getElementById('pz-'+player);
    if(!zone)return;
    const b=zone.querySelector('.last-badge');
    if(b)b.remove();
}

function isNextPlayerLast(player){
    const np=nextP(player);
    return S.hands[np]&&S.hands[np].length===1&&!S.done.has(np);
}

function getNextPlayer(player){
    return nextP(player);
}

// ===== PLAY =====
function doPlay(player,cards){
    const co=getCombo(cards);if(!co)return false;
    cards.forEach(pc=>{
        const i=S.hands[player].findIndex(c=>cid(c)===cid(pc));
        if(i>=0)S.hands[player].splice(i,1);
    });
    S.lastPlay=co;S.lastBy=player;S.passN=0;
    renderPlayed(cards);renderHands();
    const names={single:'Simple',pair:'Paire',triple:'Brelan',straight:'Suite ('+cards.length+')',flush:'Couleur',fullhouse:'Full',bomb_quad:'BOMBE - Carré !',bomb_sf:'BOMBE - Quinte Flush !'};
    setCombo(names[co.type]||'');
    setMsg(S.names[player]+' joue');
    // Premium combo splash for big combos
    if(co.type==='bomb_quad'||co.type==='bomb_sf')showComboSplash(names[co.type],true);
    else if(co.type==='fullhouse'||co.type==='flush'||co.type==='straight')showComboSplash(names[co.type],false);

    // Card play animations
    playComboEffect(co.type);

    // Trophy tracking: turns (count when new round starts = lastPlay was null before)
    if(S._lastPlayWasNull) S.trophyStats.turns++;
    S._lastPlayWasNull=false;
    // Track bombs
    if(co.type==='bomb_quad'||co.type==='bomb_sf') S.trophyStats.bombs++;
    // Track QF
    if(co.type==='bomb_sf'){
        S.trophyStats.qfPlayed++;
        awardTrophy('quinte_flush');
        // QF with a 2
        if(cards.some(c=>c.rank==='2')) awardTrophy('quinte_flush_max');
    }
    // Track bomb_quad trophy
    if(co.type==='bomb_quad') awardTrophy('bomb_quad');
    // Comeback tracking: record south card count at turn 5
    if(S.trophyStats.turns===5) S._southCardsAtTurn5=S.hands.south.length;

    // Check LAST card
    if(S.hands[player].length===1&&!S.done.has(player)){
        showLastAlert(S.names[player]);
        addLastBadge(player);
    }
    if(S.hands[player].length===0){
        removeLastBadge(player);
        S.rankings.push(player);S.done.add(player);
        setMsg(S.names[player]+' a vidé sa main !');
        endGame();
        return true;
    }
    // Auto-pass: if single and no one can beat it, pass everyone one by one
    if(co.type==='single'){
        const others=S.active.filter(p=>p!==player&&!S.done.has(p));
        const canAnyoneBeat=others.some(p=>S.hands[p].some(c=>cv(c)>co.str));
        if(!canAnyoneBeat){
            S._autoPassQueue=others;
            S._autoPassBy=player;
            setMsg(S.names[player]+' a la carte max !');
        }
    }
    return true;
}

function doPass(player){
    S.passN++;
    if(player==='south') S.trophyStats.passes++;
    showPassAnim(player);
    const act=S.active.filter(p=>!S.done.has(p));
    if(S.passN>=act.length-1){S.lastPlay=null;S.passN=0;S._lastPlayWasNull=true;renderPlayed(null);setCombo('');setMsg(S.names[S.lastBy]+' relance !')}
}

function showPassAnim(p){
    const el=document.getElementById('pz-'+p);
    const r=el.getBoundingClientRect();
    const d=document.createElement('div');
    d.className='pass-float';d.textContent='Passe';
    d.style.left=(r.left+r.width/2-22)+'px';d.style.top=(r.top+r.height/2)+'px';
    document.body.appendChild(d);setTimeout(()=>d.remove(),1200);
}

// ===== AI =====

// --- AI helpers ---
function isHighCard(c){return RV[c.rank]>=RV['J']}  // J,Q,K,A,2
function isPowerCard(c){return c.rank==='2'}
function cardInCombo(c,h){
    // Check if card is part of a pair/triple/quad/straight/flush in hand
    const grp={};h.forEach(x=>{if(!grp[x.rank])grp[x.rank]=[];grp[x.rank].push(x)});
    // Part of pair+
    if(grp[c.rank]&&grp[c.rank].length>=2)return true;
    // Part of straight (5+ consecutive)
    const rv=RV[c.rank];if(rv>=RV['2'])return false;
    let consecutive=1;
    const ranks=new Set(h.filter(x=>RV[x.rank]<RV['2']).map(x=>RV[x.rank]));
    for(let r=rv+1;ranks.has(r);r++)consecutive++;
    for(let r=rv-1;ranks.has(r);r--)consecutive++;
    if(consecutive>=5)return true;
    // Part of flush (5+ same suit)
    const suitCount=h.filter(x=>x.suit===c.suit).length;
    if(suitCount>=5)return true;
    return false;
}

function aiAnalyze(p){
    const h=S.hands[p];
    const others=S.active.filter(x=>x!==p&&!S.done.has(x));
    const myCount=h.length;
    const otherCounts=others.map(x=>S.hands[x].length);
    const playersAbove10=others.filter(x=>S.hands[x].length>=10);
    const playersBelow10=others.filter(x=>S.hands[x].length<10);
    const has2=h.filter(c=>c.rank==='2');
    const grp={};h.forEach(c=>{if(!grp[c.rank])grp[c.rank]=[];grp[c.rank].push(c)});
    const pairs=findN(h,2),triples=findN(h,3),quads=findN(h,4);
    // Expendable singles: cards not in any combo and below J
    const expendable=h.filter(c=>!cardInCombo(c,h)&&RV[c.rank]<RV['J']);
    // Lone high cards not in combos (good to save)
    const loneHigh=h.filter(c=>isHighCard(c)&&!isPowerCard(c)&&grp[c.rank].length===1&&!cardInCombo(c,h));
    // Optimal hand decomposition
    const decomp=aiDecomposeHand(h);
    // Can we win? (have control cards to finish)
    const canWin=aiCanWin(h,decomp,has2);
    // Minimum cards we MUST keep as singles (not in any multi-card combo)
    const singleCount=decomp.filter(g=>g.length===1).length;

    return {h,others,myCount,otherCounts,playersAbove10,playersBelow10,
            has2,grp,pairs,triples,quads,expendable,loneHigh,decomp,canWin,singleCount};
}

// ===== OPTIMAL HAND DECOMPOSITION =====
// Find partition of hand into groups that minimizes total number of plays
function aiDecomposeHand(h){
    if(h.length===0)return[];
    if(h.length<=2){
        const grp={};h.forEach(c=>{if(!grp[c.rank])grp[c.rank]=[];grp[c.rank].push(c)});
        const groups=[];
        for(const r in grp)groups.push(grp[r]);
        return groups;
    }

    const straights=aiFindStraights(h);
    const flushes=aiFindFlushes(h);
    const grp={};h.forEach(c=>{if(!grp[c.rank])grp[c.rank]=[];grp[c.rank].push(c)});
    const triples=[];const pairs=[];const quads=[];const singles=[];
    for(const r in grp){
        if(grp[r].length>=4)quads.push(grp[r].slice(0,4));
        if(grp[r].length>=3)triples.push(grp[r].slice(0,3));
        if(grp[r].length>=2)pairs.push(grp[r].slice(0,2));
    }

    // Strategy A: prioritize 5-card combos
    let bestA=decompWith5Card(h,straights,flushes,triples,pairs,quads);
    // Strategy B: prioritize rank groups (pairs/triples/quads)
    let bestB=decompWithRankGroups(h,grp);
    // Pick the decomposition with fewer total plays
    return (bestA.length<=bestB.length)?bestA:bestB;
}

function decompWith5Card(h,straights,flushes,triples,pairs,quads){
    let remaining=[...h];
    const groups=[];

    // 1. Use quads (bombs = 4 pareilles + 1 kicker)
    for(const q of quads){
        if(q.every(c=>remaining.some(r=>cid(r)===cid(c)))){
            const rem4=remaining.filter(c=>!q.some(qc=>cid(qc)===cid(c)));
            if(rem4.length>0){
                const kicker=rem4[rem4.length-1]; // plus petite carte comme kicker
                const bomb5=[...q,kicker];
                groups.push(bomb5);
                bomb5.forEach(c=>{const i=remaining.findIndex(r=>cid(r)===cid(c));if(i>=0)remaining.splice(i,1)});
            }
        }
    }
    // 2. Try fulls (triple+pair)
    const remTrips=findN(remaining,3);
    const remPairs=findN(remaining,2);
    for(const t of remTrips){
        for(const p of remPairs){
            if(RV[t[0].rank]===RV[p[0].rank])continue;
            const full=[...t,...p];
            if(full.every(c=>remaining.some(r=>cid(r)===cid(c)))){
                groups.push(full);
                full.forEach(c=>{const i=remaining.findIndex(r=>cid(r)===cid(c));if(i>=0)remaining.splice(i,1)});
                break;
            }
        }
    }
    // 3. Straights
    for(const s of straights.sort((a,b)=>b.length-a.length)){
        if(s.every(c=>remaining.some(r=>cid(r)===cid(c)))){
            groups.push(s);
            s.forEach(c=>{const i=remaining.findIndex(r=>cid(r)===cid(c));if(i>=0)remaining.splice(i,1)});
        }
    }
    // 4. Remaining: rank groups
    const remGrp={};remaining.forEach(c=>{if(!remGrp[c.rank])remGrp[c.rank]=[];remGrp[c.rank].push(c)});
    for(const r in remGrp){
        if(remGrp[r].length>=3)groups.push(remGrp[r].slice(0,3));
        else if(remGrp[r].length>=2)groups.push(remGrp[r].slice(0,2));
    }
    // 5. Singles
    remaining.forEach(c=>{
        if(!groups.some(g=>g.some(gc=>cid(gc)===cid(c))))groups.push([c]);
    });
    return groups;
}

function decompWithRankGroups(h,grp){
    const groups=[];
    const used=new Set();
    // Quads > Triples > Pairs > Singles
    for(const r of RANKS){
        if(!grp[r])continue;
        const cards=grp[r];
        if(cards.length>=4){
            const quad=cards.slice(0,4);quad.forEach(c=>used.add(cid(c)));
            // Carré = 5 cartes (4 pareilles + kicker), on ajoute le kicker après
            groups.push(quad);
        }
        else if(cards.length===3){groups.push(cards.slice(0,3));cards.slice(0,3).forEach(c=>used.add(cid(c)));}
        else if(cards.length===2){groups.push(cards.slice(0,2));cards.slice(0,2).forEach(c=>used.add(cid(c)));}
    }
    // Remaining singles
    h.forEach(c=>{if(!used.has(cid(c)))groups.push([c])});
    return groups;
}

// ===== CAN WE WIN? =====
// Estimate if bot can empty hand (has enough control cards)
function aiCanWin(h,decomp,has2){
    if(h.length<=3)return true; // Very few cards, likely can finish
    const plays=decomp.length;
    // Count "control cards" = cards that can win a trick (2s, high singles, bombs)
    const controlCards=has2.length;
    const quads=decomp.filter(g=>g.length===4||g.length===5);
    const totalControl=controlCards+quads.length;
    // If we have enough control to win back lead for each play, we can win
    // Heuristic: need ~1 control per 2-3 plays
    return totalControl>=Math.ceil(plays/3);
}

// ===== ENDGAME SOLVER (≤5 cards) =====
// When few cards left, find minimum plays to empty hand
function aiEndgamePlan(h){
    if(h.length===0)return[];
    if(h.length===1)return[[h[0]]];

    const grp={};h.forEach(c=>{if(!grp[c.rank])grp[c.rank]=[];grp[c.rank].push(c)});

    let bestPlan=null;

    // Try all possible first moves
    const moves=[];
    // Singles
    h.forEach(c=>moves.push([c]));
    // Pairs
    const pairs=findN(h,2);pairs.forEach(p=>moves.push(p));
    // Triples
    const triples=findN(h,3);triples.forEach(t=>moves.push(t));
    // Quads (carré = 4 pareilles + 1 kicker = 5 cartes)
    const quads=findN(h,4);
    quads.forEach(q=>{
        const rem=h.filter(c=>!q.some(qc=>cid(qc)===cid(c)));
        if(rem.length>0)moves.push([...q,rem[rem.length-1]]); // kicker = plus petite carte restante
    });
    // Straights
    const straights=aiFindStraights(h);straights.forEach(s=>moves.push(s));
    // Flushes
    const flushes=aiFindFlushes(h);flushes.forEach(f=>moves.push(f));
    // Fulls
    for(const t of triples){
        for(const p of pairs){
            if(RV[t[0].rank]!==RV[p[0].rank])moves.push([...t,...p]);
        }
    }

    for(const move of moves){
        const remaining=h.filter(c=>!move.some(m=>cid(m)===cid(c)));
        const restPlan=aiEndgamePlan(remaining);
        const totalPlays=1+restPlan.length;
        if(!bestPlan||totalPlays<bestPlan.length){
            bestPlan=[move,...restPlan];
        }
    }
    return bestPlan||h.map(c=>[c]);
}

// Bot difficulty: scales with player level
// Easy (lv 1-9): sometimes plays suboptimal, doesn't plan ahead
// Medium (lv 10-24): solid play, occasional mistakes
// Hard (lv 25+): full AI, endgame solver, optimal decomposition
function aiBotDifficulty(){
    if(S.level>=25)return 'hard';
    if(S.level>=10)return 'medium';
    return 'easy';
}

function aiTurn(p){
    const h=S.hands[p];if(!h.length)return null;
    const diff=aiBotDifficulty();

    // Easy bots: 20% chance to play a random valid move instead of optimal
    if(diff==='easy'&&Math.random()<0.20){
        const rnd=aiRandomMove(p);
        if(rnd)return rnd;
    }
    // Medium bots: 8% chance of suboptimal play
    if(diff==='medium'&&Math.random()<0.08){
        const rnd=aiRandomMove(p);
        if(rnd)return rnd;
    }

    // First game first turn: bot must play the 3♦ — try combo first!
    if(S.mustPlay3D&&!S.lastPlay){
        const d3=h.find(c=>c.rank==='3'&&c.suit==='diamond');
        if(d3){
            S.mustPlay3D=false;
            // Try to play 3♦ in a combo (pair, triple, straight) to shed more cards
            const d3Combo=ai3DiamondCombo(h,d3);
            if(d3Combo)return d3Combo;
            return[d3];
        }
    }
    if(!S.lastPlay)return aiFree(p);
    return aiBeat(p);
}

// Random valid move (for easy/medium bots to add variety)
function aiRandomMove(p){
    const h=S.hands[p];
    if(!h.length)return null;
    if(!S.lastPlay){
        // Free play: pick a random group from hand
        const grp={};h.forEach(c=>{if(!grp[c.rank])grp[c.rank]=[];grp[c.rank].push(c)});
        const options=[];
        // Random single
        options.push([h[Math.floor(Math.random()*h.length)]]);
        // Random pair if available
        const pairs=findN(h,2);
        if(pairs.length)options.push(pairs[Math.floor(Math.random()*pairs.length)]);
        return options[Math.floor(Math.random()*options.length)];
    }
    // Must beat: find all valid plays, pick random one
    const lp=S.lastPlay;
    const valid=[];
    if(lp.type==='single'){
        h.forEach(c=>{const co=getCombo([c]);if(canBeat(co,lp))valid.push([c])});
    }else if(lp.type==='pair'){
        findN(h,2).forEach(pr=>{const co=getCombo(pr);if(canBeat(co,lp))valid.push(pr)});
    }else if(lp.type==='triple'){
        findN(h,3).forEach(t=>{const co=getCombo(t);if(canBeat(co,lp))valid.push(t)});
    }
    if(!valid.length)return null; // pass
    return valid[Math.floor(Math.random()*valid.length)];
}

// Play 3♦ in the best possible combo
function ai3DiamondCombo(h,d3){
    const grp={};h.forEach(c=>{if(!grp[c.rank])grp[c.rank]=[];grp[c.rank].push(c)});
    // Quad of 3s (bomb! = 4 same + 1 kicker)
    if(grp['3']&&grp['3'].length>=4){
        const q=grp['3'].slice(0,4);
        const rem=h.filter(c=>!q.some(qc=>cid(qc)===cid(c)));
        if(rem.length>0)return[...q,rem[rem.length-1]];
    }
    // Triple of 3s
    if(grp['3']&&grp['3'].length>=3){
        const trip=grp['3'].slice(0,3);
        // Try full house: triple of 3 + any pair
        const pairs=findN(h,2);
        for(const pr of pairs){
            if(pr[0].rank!=='3')return[...trip,...pr];
        }
        return trip;
    }
    // Pair of 3s
    if(grp['3']&&grp['3'].length>=2)return grp['3'].slice(0,2);
    // Straight including 3♦ (3-4-5-6-7)
    const straights=aiFindStraights(h);
    for(const s of straights){
        if(s.some(c=>cid(c)===cid(d3)))return s;
    }
    // Flush including 3♦
    const diamondCards=h.filter(c=>c.suit==='diamond');
    if(diamondCards.length>=5){
        const sorted=[...diamondCards].sort((a,b)=>cv(a)-cv(b));
        return sorted.slice(0,5);
    }
    return null; // Just play 3♦ alone
}

function aiFindStraights(h){
    // Find all possible straights (5+ consecutive) in hand
    const non2=h.filter(c=>RV[c.rank]<RV['2']);
    const byRank={};non2.forEach(c=>{if(!byRank[RV[c.rank]])byRank[RV[c.rank]]=[];byRank[RV[c.rank]].push(c)});
    const rvs=Object.keys(byRank).map(Number).sort((a,b)=>a-b);
    const straights=[];
    for(let len=5;len<=rvs.length;len++){
        for(let i=0;i<=rvs.length-len;i++){
            let ok=true;
            for(let j=1;j<len;j++){if(rvs[i+j]!==rvs[i]+j){ok=false;break}}
            if(ok){
                const cards=[];
                for(let j=0;j<len;j++)cards.push(byRank[rvs[i+j]][0]);
                straights.push(cards);
            }
        }
    }
    return straights;
}

function aiFindFlushes(h){
    const sg={};h.forEach(c=>{if(!sg[c.suit])sg[c.suit]=[];sg[c.suit].push(c)});
    const flushes=[];
    for(const s in sg){if(sg[s].length>=5)flushes.push(sg[s].slice(0,5))}
    return flushes;
}

function aiFindFulls(h,triples,pairs){
    const fulls=[];
    for(const t of triples){
        for(const pr of pairs){
            if(RV[t[0].rank]!==RV[pr[0].rank])fulls.push([...t,...pr]);
        }
    }
    return fulls;
}

function aiDisciplineStrength(h,grp,pairs,triples,quads){
    // Score each discipline by how dominant we are
    // Higher score = more control = prefer this discipline
    const has2=h.filter(c=>c.rank==='2');
    const has2S=h.find(c=>c.rank==='2'&&c.suit==='spade');

    // Singles strength: count of 2s + high singles (A,K not in pairs)
    let singleStr=has2.length*3+(has2S?2:0);
    const soloHigh=h.filter(c=>RV[c.rank]>=RV['K']&&grp[c.rank].length===1&&!isPowerCard(c));
    singleStr+=soloHigh.length;
    // Cards we can shed as singles (not in combos)
    const expendable=h.filter(c=>!isPowerCard(c)&&!cardInCombo(c,h)&&RV[c.rank]<RV['J']);
    singleStr+=Math.min(expendable.length,3); // bonus for having stuff to shed

    // Pairs strength: count strong pairs (J+, A, 2)
    let pairStr=0;
    const strongPairs=pairs.filter(pr=>RV[pr[0].rank]>=RV['J']||isPowerCard(pr[0]));
    pairStr+=strongPairs.length*3;
    pairStr+=pairs.length; // total pairs count
    const weakPairs=pairs.filter(pr=>RV[pr[0].rank]<RV['J']&&!isPowerCard(pr[0]));
    pairStr+=weakPairs.length; // stuff to shed as pairs

    // Triples strength
    let tripleStr=0;
    tripleStr+=triples.length*4;
    const strongTriples=triples.filter(t=>RV[t[0].rank]>=RV['J']);
    tripleStr+=strongTriples.length*2;

    // 5-card combos (straights, flushes, fulls)
    const straights=aiFindStraights(h);
    const flushes=aiFindFlushes(h);
    const fulls=aiFindFulls(h,triples,pairs);
    let fiveStr=0;
    fiveStr+=straights.length*2;
    fiveStr+=flushes.length*3;
    fiveStr+=fulls.length*4;
    if(quads.length)fiveStr+=quads.length*5; // bombs

    return {
        single:{str:singleStr,expendable,has2,soloHigh},
        pair:{str:pairStr,strong:strongPairs,weak:weakPairs},
        triple:{str:tripleStr,strong:strongTriples},
        five:{str:fiveStr,straights,flushes,fulls}
    };
}

function aiFree(p){
    const a=aiAnalyze(p);
    const h=a.h;
    if(h.length===0)return null;
    if(h.length===1)return[h[0]];

    // === ENDGAME SOLVER: plan optimal finish ===
    const diff=aiBotDifficulty();
    const endgameThreshold=diff==='hard'?6:(diff==='medium'?4:0); // easy=disabled
    if(endgameThreshold>0&&h.length<=endgameThreshold){
        const plan=aiEndgamePlan(h);
        if(plan.length>0)return plan[0];
    }

    const np=nextP(p);
    const nextIsLast=S.hands[np]&&S.hands[np].length===1&&!S.done.has(np);

    // Block last player: play multi-card combo
    if(nextIsLast){
        if(a.quads.length){
            const q=a.quads[a.quads.length-1];
            const rem=h.filter(c=>!q.some(qc=>cid(qc)===cid(c)));
            if(rem.length>0)return[...q,rem[rem.length-1]];
        }
        const ts=a.triples;
        for(let i=ts.length-1;i>=0;i--){
            for(const pr of a.pairs){
                if(RV[ts[i][0].rank]!==RV[pr[0].rank])return[...ts[i],...pr];
            }
        }
        if(ts.length)return ts[ts.length-1];
        if(a.pairs.length)return a.pairs[a.pairs.length-1];
        return[h[h.length-1]];
    }

    // === DISCIPLINE ANALYSIS: choose best type to lead with ===
    const ds=aiDisciplineStrength(h,a.grp,a.pairs,a.triples,a.quads);

    // Collusion: if players have 10+ cards, prefer discipline that sheds most cards
    const pressureMode=a.playersAbove10.length>0;

    // Rank disciplines by strength
    const disciplines=[
        {type:'single',str:ds.single.str,shed:1},
        {type:'pair',str:ds.pair.str,shed:2},
        {type:'triple',str:ds.triple.str,shed:3},
        {type:'five',str:ds.five.str,shed:5},
    ].filter(d=>{
        // Only consider disciplines where we have playable cards
        if(d.type==='pair')return a.pairs.length>0;
        if(d.type==='triple')return a.triples.length>0;
        if(d.type==='five')return ds.five.straights.length||ds.five.flushes.length||ds.five.fulls.length;
        return true;
    });

    // In pressure mode, boost multi-card disciplines to shed faster
    if(pressureMode){
        disciplines.forEach(d=>{d.str+=d.shed*2});
    }

    // Sort by strength descending
    disciplines.sort((a,b)=>b.str-a.str);

    const bestDisc=disciplines[0]?.type||'single';

    // === PLAY BASED ON CHOSEN DISCIPLINE ===

    if(bestDisc==='five'){
        // Play 5-card combo: prefer weakest to save strong ones
        // NEVER waste 2s in fulls unless very few cards left
        if(ds.five.fulls.length){
            // Filter out fulls that contain any 2 (power card)
            const safeFulls=ds.five.fulls.filter(f=>!f.some(c=>isPowerCard(c)));
            const fullsToUse=safeFulls.length>0?safeFulls:(h.length<=5?ds.five.fulls:[]);
            if(fullsToUse.length){
                const weakFull=fullsToUse.sort((a,b)=>cv(a[0])-cv(b[0]));
                return weakFull[0];
            }
        }
        if(ds.five.flushes.length)return ds.five.flushes[0];
        if(ds.five.straights.length){
            const weakStr=ds.five.straights.sort((a,b)=>cv(a[0])-cv(b[0]));
            return weakStr[0];
        }
    }

    if(bestDisc==='triple'){
        // Play weakest triple, try to attach a pair for full house
        // NEVER use triples of 2 unless very few cards
        const weakTriple=a.triples.filter(t=>!isPowerCard(t[0]));
        if(!weakTriple.length&&h.length>5)return null; // Don't waste triple of 2s
        const tripleToPlay=weakTriple.length?weakTriple[0]:a.triples[0];
        // Try to make it a full house (never use pair of 2s either)
        for(const pr of a.pairs){
            if(RV[pr[0].rank]!==RV[tripleToPlay[0].rank]&&!isPowerCard(pr[0])){
                return[...tripleToPlay,...pr];
            }
        }
        return tripleToPlay;
    }

    if(bestDisc==='pair'){
        // Play weakest non-power pair
        const weakPairs=a.pairs.filter(pr=>!isPowerCard(pr[0])&&RV[pr[0].rank]<RV['J']);
        if(weakPairs.length)return weakPairs[0];
        const nonPowerPairs=a.pairs.filter(pr=>!isPowerCard(pr[0]));
        if(nonPowerPairs.length)return nonPowerPairs[0];
        return a.pairs[0];
    }

    // === SINGLES: smart card selection ===

    // 1. Expendable cards (not in any combo, below J)
    if(a.expendable.length)return[a.expendable[0]];

    // 2. Cards in flush only (not in pair) — break flush, keep pairs
    const inFlushOnly=h.filter(c=>{
        if(isPowerCard(c))return false;
        const suitCount=h.filter(x=>x.suit===c.suit).length;
        const rankCount=a.grp[c.rank]?a.grp[c.rank].length:1;
        return suitCount>=5&&rankCount===1;
    });
    if(inFlushOnly.length)return[inFlushOnly[0]];

    // 3. Cards in combo but not paired — break straights before pairs
    const inComboNotPair=h.filter(c=>{
        if(isPowerCard(c))return false;
        const rankCount=a.grp[c.rank]?a.grp[c.rank].length:1;
        return rankCount===1&&cardInCombo(c,h);
    });
    if(inComboNotPair.length)return[inComboNotPair[0]];

    // 4. Weakest card below 10
    const lowCards=h.filter(c=>!isPowerCard(c)&&RV[c.rank]<RV['10']);
    if(lowCards.length)return[lowCards[0]];

    // 5. Weakest card below J
    const belowJ=h.filter(c=>RV[c.rank]<RV['J']);
    if(belowJ.length)return[belowJ[0]];

    // 6. Last resort: weakest non-2
    const nonPower=h.filter(c=>!isPowerCard(c));
    if(nonPower.length)return[nonPower[0]];

    return[h[0]];
}

function aiBeat(p){
    const a=aiAnalyze(p);
    const h=a.h,lp=S.lastPlay;
    if(!lp)return aiFree(p);

    // === ENDGAME: ≤5 cards, try to finish fast ===
    if(h.length<=5){
        const plan=aiEndgamePlan(h);
        if(plan.length>0){
            // Try to play next planned move if it beats current
            for(const move of plan){
                const co=getCombo(move);
                if(co&&canBeat(co,lp))return move;
            }
        }
    }

    // === MINIMIZATION MODE: if we can't win, be aggressive to shed cards ===
    if(!a.canWin&&h.length>6){
        // Play ANY beater, even power cards — goal is to reduce card count
        return aiBeatAggressive(h,lp,a);
    }

    const np=nextP(p);
    const nextIsLast=S.hands[np]&&S.hands[np].length===1&&!S.done.has(np);

    // --- Block last player: go all out ---
    if(nextIsLast){
        if(lp.type==='single'){
            const sorted=[...h].sort((a,b)=>cv(b)-cv(a));
            for(const c of sorted){const co=getCombo([c]);if(canBeat(co,lp))return[c]}
        }else if(lp.type==='pair'){
            const pairs=findN(h,2);
            for(let i=pairs.length-1;i>=0;i--){const co=getCombo(pairs[i]);if(canBeat(co,lp))return pairs[i]}
        }else if(lp.type==='triple'){
            const triples=findN(h,3);
            for(let i=triples.length-1;i>=0;i--){const co=getCombo(triples[i]);if(canBeat(co,lp))return triples[i]}
        }else if(lp.type==='straight')return findBetterStraight(h,lp.len);
        else if(lp.type==='flush')return findBetterFlush(h);
        else if(lp.type==='fullhouse')return findBetterFH(h);
        const q=findN(h,4);
        for(let i=q.length-1;i>=0;i--){
            const rem=h.filter(c=>!q[i].some(qc=>cid(qc)===cid(c)));
            if(rem.length>0){const bomb5=[...q[i],rem[rem.length-1]];const co=getCombo(bomb5);if(co&&canBeat(co,S.lastPlay))return bomb5;}
        }
        return null;
    }

    // --- Strategic pass: conserve 2s and power cards ---
    if(lp.type==='single'){
        // Find cheapest card that beats
        const beaters=h.filter(c=>{const co=getCombo([c]);return canBeat(co,lp)});
        if(!beaters.length)return aiBeatFallback(h,lp);

        const cheapest=beaters[0]; // sorted ascending already
        const isPlayStrong=lp.str>=cv({rank:'J',suit:'diamond'}); // J+ played

        // If lastPlay is strong (J+), consider passing to let others fight
        if(isPlayStrong&&S.lastBy!==p){
            // Only beat with non-power cards if possible
            const cheapNonPower=beaters.filter(c=>!isPowerCard(c)&&!isHighCard(c));
            if(cheapNonPower.length)return[cheapNonPower[0]];

            // If we only have high cards/2s to beat: PASS strategically
            // Let others waste their cards, we'll play after relance
            const allBeaters2orHigh=beaters.every(c=>isPowerCard(c)||RV[c.rank]>=RV['K']);
            if(allBeaters2orHigh&&a.has2.length>0&&h.length>3){
                // Pass: save the 2 for later control
                return null;
            }

            // If card isn't in any combo, play it even if high
            const loneBeaters=beaters.filter(c=>!cardInCombo(c,h));
            if(loneBeaters.length)return[loneBeaters[0]];

            return[cheapest];
        }

        // Normal: play cheapest non-power, non-high beater
        const lowBeaters=beaters.filter(c=>!isPowerCard(c)&&RV[c.rank]<RV['J']);
        if(lowBeaters.length)return[lowBeaters[0]];

        // If only J+ can beat, prefer lone cards not in combos
        const nonPower=beaters.filter(c=>!isPowerCard(c));
        if(nonPower.length){
            const lone=nonPower.filter(c=>!cardInCombo(c,h));
            if(lone.length)return[lone[0]];
            // Still play if we have many cards
            if(h.length>6)return[nonPower[0]];
        }

        // Only 2s can beat: use them only if few cards left
        if(h.length<=3)return[cheapest];

        // Save the 2: pass
        return null;
    }

    // --- Pairs ---
    if(lp.type==='pair'){
        const pairs=findN(h,2);
        const beaterPairs=pairs.filter(pr=>{const co=getCombo(pr);return canBeat(co,lp)});
        if(!beaterPairs.length)return aiBeatFallback(h,lp);

        // Collusion: if a player has 10+ cards and is passing on pairs, keep playing pairs
        // Play weakest beater pair, avoid pairs of 2
        const nonPower2=beaterPairs.filter(pr=>!isPowerCard(pr[0]));
        if(nonPower2.length)return nonPower2[0];

        // Only pairs of 2 can beat: save unless few cards
        if(h.length<=6)return beaterPairs[0];
        return null;
    }

    // --- Triples ---
    if(lp.type==='triple'){
        const triples=findN(h,3);
        const beaterTrips=triples.filter(t=>{const co=getCombo(t);return canBeat(co,lp)});
        if(beaterTrips.length)return beaterTrips[0];
        return aiBeatFallback(h,lp);
    }

    // --- 5-card combos ---
    if(lp.type==='straight'){const r=findBetterStraight(h,lp.len);if(r)return r;}
    else if(lp.type==='flush'){const r=findBetterFlush(h);if(r)return r;}
    else if(lp.type==='fullhouse'){const r=findBetterFH(h);if(r)return r;}
    else{
        // For any 5-card type, try finding matching type
        let r=null;
        if(lp.type==='straight')r=findBetterStraight(h,lp.len);
        if(r)return r;
    }

    return aiBeatFallback(h,lp);
}

// Aggressive mode: shed cards fast, don't conserve power cards
function aiBeatAggressive(h,lp,a){
    if(lp.type==='single'){
        const beaters=h.filter(c=>{const co=getCombo([c]);return canBeat(co,lp)});
        if(beaters.length){
            // Play cheapest beater, even if it's a 2
            return[beaters[0]];
        }
    }
    if(lp.type==='pair'){
        const pairs=findN(h,2);
        const beaterPairs=pairs.filter(pr=>{const co=getCombo(pr);return canBeat(co,lp)});
        if(beaterPairs.length)return beaterPairs[0];
    }
    if(lp.type==='triple'){
        const triples=findN(h,3);
        const beaterTrips=triples.filter(t=>{const co=getCombo(t);return canBeat(co,lp)});
        if(beaterTrips.length)return beaterTrips[0];
    }
    if(lp.type==='straight'){const r=findBetterStraight(h,lp.len);if(r)return r;}
    if(lp.type==='flush'){const r=findBetterFlush(h);if(r)return r;}
    if(lp.type==='fullhouse'){const r=findBetterFH(h);if(r)return r;}
    // Even use bombs aggressively (carré = 5 cartes: 4 pareilles + 1 kicker)
    const q=findN(h,4);
    for(const g of q){
        const rem=h.filter(c=>!g.some(gc=>cid(gc)===cid(c)));
        if(rem.length>0){const bomb5=[...g,rem[rem.length-1]];const co=getCombo(bomb5);if(co&&canBeat(co,S.lastPlay))return bomb5;}
    }
    return null;
}

function aiBeatFallback(h,lp){
    // Try higher-ranked 5-card combos
    if(COMBO5_RANK[lp.type]){
        const rank5=COMBO5_RANK[lp.type];
        if(rank5<2){const fl=findBetterFlush(h,true);if(fl)return fl;}
        if(rank5<3){const fh=findAnyFH(h);if(fh)return fh;}
    }
    // Bombs: only if few cards or opponent is close to winning
    const others=S.active.filter(x=>x!==S.cur&&!S.done.has(x));
    const someoneClose=others.some(x=>S.hands[x].length<=3);
    if(!lp.bomb||lp.type==='bomb_quad'){
        const q=findN(h,4);
        for(const g of q){
            const rem=h.filter(c=>!g.some(gc=>cid(gc)===cid(c)));
            if(rem.length>0){
                const bomb5=[...g,rem[rem.length-1]];
                const co=getCombo(bomb5);
                if(co&&canBeat(co,S.lastPlay)){
                    if(someoneClose||h.length<=6)return bomb5;
                }
            }
        }
    }
    return null;
}
function findBetter(h,n){
    if(n===1){for(const c of h){const co=getCombo([c]);if(canBeat(co,S.lastPlay))return[c]}return null}
    const gs=findN(h,n);
    for(const g of gs){const co=getCombo(g);if(canBeat(co,S.lastPlay))return g}
    return null;
}
function findN(h,n){
    const r=[],g={};h.forEach(c=>{if(!g[c.rank])g[c.rank]=[];g[c.rank].push(c)});
    for(const rk in g)if(g[rk].length>=n)r.push(g[rk].slice(0,n));
    return r.sort((a,b)=>RV[a[0].rank]-RV[b[0].rank]);
}
function findBetterStraight(h,len){
    const ur=[...new Set(h.map(c=>RV[c.rank]))].filter(r=>r<RV['2']).sort((a,b)=>a-b);
    for(let i=0;i<=ur.length-len;i++){
        let ok=true;for(let j=1;j<len;j++)if(ur[i+j]!==ur[i]+j){ok=false;break}
        if(ok){
            const s=[];
            for(let j=0;j<len;j++){const rv=ur[i+j];const c=h.find(c=>RV[c.rank]===rv&&!s.includes(c));if(c)s.push(c)}
            if(s.length===len){const co=getCombo(s);if(canBeat(co,S.lastPlay))return s}
        }
    }
    return null;
}
function findBetterFlush(h,any){
    // Find a flush that beats current lastPlay
    const sg={};h.forEach(c=>{if(!sg[c.suit])sg[c.suit]=[];sg[c.suit].push(c)});
    for(const suit of ['diamond','club','heart','spade']){
        if(!sg[suit]||sg[suit].length<5)continue;
        const sorted=[...sg[suit]].sort((a,b)=>cv(b)-cv(a));
        const cards=sorted.slice(0,5);
        const co=getCombo(cards);
        if(co&&(any||canBeat(co,S.lastPlay)))return cards;
    }
    return null;
}
function findAnyFH(h){
    // Find any full house (to beat a lower-ranked 5-card combo)
    // Prefer fulls WITHOUT 2s first
    const ts=findN(h,3),ps=findN(h,2);
    const safeTs=ts.filter(t=>!isPowerCard(t[0]));
    const safePs=ps.filter(p=>!isPowerCard(p[0]));
    // First try without any 2s
    for(const t of safeTs)for(const p of safePs){
        if(RV[t[0].rank]===RV[p[0].rank])continue;
        const fh=[...t,...p];const co=getCombo(fh);
        if(co&&canBeat(co,S.lastPlay))return fh;
    }
    // Then allow pair of 2s if needed, but NOT triple of 2s
    for(const t of safeTs)for(const p of ps){
        if(RV[t[0].rank]===RV[p[0].rank])continue;
        const fh=[...t,...p];const co=getCombo(fh);
        if(co&&canBeat(co,S.lastPlay))return fh;
    }
    // Only use triple of 2 as absolute last resort with few cards
    if(h.length<=5){
        for(const t of ts)for(const p of ps){
            if(RV[t[0].rank]===RV[p[0].rank])continue;
            const fh=[...t,...p];const co=getCombo(fh);
            if(co&&canBeat(co,S.lastPlay))return fh;
        }
    }
    return null;
}
function findBetterFH(h){
    const ts=findN(h,3),ps=findN(h,2);
    // Prefer fulls WITHOUT 2s
    const safeTs=ts.filter(t=>!isPowerCard(t[0]));
    const safePs=ps.filter(p=>!isPowerCard(p[0]));
    for(const t of safeTs)for(const p of safePs){
        if(RV[t[0].rank]===RV[p[0].rank])continue;
        const fh=[...t,...p];const co=getCombo(fh);
        if(co&&canBeat(co,S.lastPlay))return fh;
    }
    // Allow pair of 2s but not triple
    for(const t of safeTs)for(const p of ps){
        if(RV[t[0].rank]===RV[p[0].rank])continue;
        const fh=[...t,...p];const co=getCombo(fh);
        if(co&&canBeat(co,S.lastPlay))return fh;
    }
    // Triple of 2 only if <=5 cards
    if(h.length<=5){
        for(const t of ts)for(const p of ps){
            if(RV[t[0].rank]===RV[p[0].rank])continue;
            const fh=[...t,...p];const co=getCombo(fh);
            if(co&&canBeat(co,S.lastPlay))return fh;
        }
    }
    return null;
}

// ===== TIMER SYSTEM =====
const TURN_TIME = 60; // 60 seconds per turn
const TIMEBANK_TOTAL = 60; // 60 seconds time bank
let timerInterval = null;
let timerState = { remaining: TURN_TIME, timebank: TIMEBANK_TOTAL, usingBank: false };

function startTimer(player) {
    stopTimer();
    timerState.remaining = TURN_TIME;
    timerState.usingBank = false;

    // Create/update timer bar on active player zone
    const zone = document.getElementById('pz-' + player);
    let bar = zone.querySelector('.timer-bar');
    if (!bar) {
        bar = document.createElement('div');
        bar.className = 'timer-bar';
        bar.innerHTML = '<div class="timer-fill normal" style="width:100%"></div><div class="timer-display" style="color:#66bb6a">1:00</div>';
        zone.appendChild(bar);
    }
    const fill = bar.querySelector('.timer-fill');
    const display = bar.querySelector('.timer-display');
    fill.style.width = '100%';
    fill.className = 'timer-fill normal';
    display.className = 'timer-display';
    display.textContent = '1:00';

    timerInterval = setInterval(() => {
        if (!S.playing) { stopTimer(); return; }
        timerState.remaining--;

        if (timerState.remaining <= 0 && !timerState.usingBank) {
            // Switch to time bank
            timerState.usingBank = true;
            timerState.remaining = timerState.timebank;
            if (timerState.remaining <= 0) {
                // No time bank left, auto-pass
                stopTimer();
                autoPass(player);
                return;
            }
        }

        if (timerState.usingBank) {
            timerState.timebank = timerState.remaining;
            const pct = (timerState.remaining / TIMEBANK_TOTAL) * 100;
            fill.style.width = pct + '%';
            fill.className = 'timer-fill timebank';
            display.className = 'timer-display tb';
            display.textContent = 'Temps additionnel ' + formatTime(timerState.remaining);
            if (timerState.remaining <= 0) {
                stopTimer();
                autoPass(player);
                return;
            }
        } else {
            const pct = (timerState.remaining / TURN_TIME) * 100;
            fill.style.width = pct + '%';
            if (pct > 50) fill.className = 'timer-fill normal';
            else if (pct > 20) fill.className = 'timer-fill warning';
            else fill.className = 'timer-fill danger';
            display.className = 'timer-display';
            display.style.color = pct > 20 ? '#66bb6a' : '#ff5252';
            display.textContent = formatTime(timerState.remaining);
        }
    }, 1000);
}

function stopTimer() {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    // Remove all timer bars
    document.querySelectorAll('.timer-bar').forEach(b => b.remove());
}

function formatTime(s) {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return m + ':' + (sec < 10 ? '0' : '') + sec;
}

function autoPass(player) {
    if (!S.playing) return;
    if (S.isBot[player]) return;
    // Auto-pass when timer runs out
    doPass(player); clearSel();
    document.getElementById('actions').classList.add('hidden');
    S.cur = nextP(player);
    setTimeout(gameLoop, 500);
}

// ===== GAME LOOP =====
function nextP(c){
    let i=S.active.indexOf(c);
    do{i=(i+1)%S.active.length}while(S.done.has(S.active[i]));
    return S.active[i];
}

async function gameLoop(){
    if(!S.playing)return;

    // Auto-pass queue (max card played)
    if(S._autoPassQueue&&S._autoPassQueue.length>0){
        const passP=S._autoPassQueue.shift();
        hlPlayer(passP);
        showPassAnim(passP);
        setMsg(S.names[passP]+' passe');
        if(S._autoPassQueue.length===0){
            // All passed, relance
            const relancer=S._autoPassBy;
            setTimeout(()=>{
                S.passN=0;S.lastPlay=null;S.lastBy=relancer;
                renderPlayed(null);setCombo('');
                setMsg(S.names[relancer]+' relance !');
                S._autoPassQueue=null;S._autoPassBy=null;
                S.cur=relancer;
                setTimeout(gameLoop,800);
            },800);
        } else {
            setTimeout(gameLoop,800);
        }
        return;
    }

    const p=S.cur;
    hlPlayer(p);
    if(S.done.has(p)){S.cur=nextP(p);setTimeout(gameLoop,200);return}

    if(!S.isBot[p]){
        renderHands();
        // Check if player CAN play anything
        const canPass=S.lastPlay!==null&&S.lastBy!==p;
        const mustPass=canPass&&!playerHasValidPlay(p);

        if(mustPass){
            // Auto-pass with 2s delay showing "Passe..."
            const act=document.getElementById('actions');act.classList.add('hidden');
            setMsg('Vous ne pouvez pas jouer — Passe...');
            setTimeout(()=>{
                if(!S.playing)return;
                S._southPassed=true;
                doPass('south');clearSel();
                S.cur=nextP('south');setTimeout(gameLoop,500);
            },2000);
            return;
        }

        const act=document.getElementById('actions');act.classList.remove('hidden');
        document.getElementById('btn-pass').disabled=!canPass;
        // LAST card warning
        const np=nextP(p);
        if(S.hands[np]&&S.hands[np].length===1&&!S.done.has(np)){
            setMsg('⚠️ '+S.names[np]+' est LAST ! Jouez fort !');
        } else {
            setMsg(S.names[p]+', à vous !');
        }
        startTimer(p);
    }else{
        // Bot turn with random delay (simulate thinking, don't reveal info)
        document.getElementById('actions').classList.add('hidden');
        stopTimer();
        setMsg(S.names[p]+' réfléchit...');
        // Random delay 1.5-4s so bots don't reveal hand strength by speed
        await new Promise(r=>setTimeout(r,1500+Math.random()*2500));
        if(!S.playing)return;
        const cards=aiTurn(p);
        if(cards)doPlay(p,cards); else{doPass(p);setMsg(S.names[p]+' passe')}
        await new Promise(r=>setTimeout(r,600));
        if(!S.playing)return;
        S.cur=nextP(p);gameLoop();
    }
}

// ===== HUMAN ACTIONS =====
function playerHasValidPlay(p){
    const h=S.hands[p];
    if(!h||!h.length)return false;
    const lp=S.lastPlay;
    if(!lp)return true; // free play, can always play
    // Singles
    for(const c of h){const co=getCombo([c]);if(co&&canBeat(co,lp))return true;}
    // Pairs
    const grp={};h.forEach(c=>{if(!grp[c.rank])grp[c.rank]=[];grp[c.rank].push(c)});
    if(lp.type==='pair'){
        for(const r in grp){if(grp[r].length>=2){const co=getCombo(grp[r].slice(0,2));if(co&&canBeat(co,lp))return true;}}
    }
    // Triples
    if(lp.type==='triple'){
        for(const r in grp){if(grp[r].length>=3){const co=getCombo(grp[r].slice(0,3));if(co&&canBeat(co,lp))return true;}}
    }
    // 5-card combos
    if(lp.type==='straight'||lp.type==='flush'||lp.type==='fullhouse'){
        if(findBetterStraight(h,lp.len))return true;
        if(findBetterFlush(h))return true;
        if(findBetterFH(h))return true;
        if(findAnyFH(h))return true;
    }
    // Bombs: carré (4 pareilles + 1 kicker = 5 cartes)
    const quads=findN(h,4);
    for(const q of quads){
        // Add any kicker card from remaining hand to make 5 cards
        const remaining=h.filter(c=>!q.some(qc=>cid(qc)===cid(c)));
        if(remaining.length>0){
            const bomb5=[...q,remaining[0]];
            const co=getCombo(bomb5);
            if(co&&canBeat(co,lp))return true;
        }
    }
    return false;
}

function humanPlay(){
    if(S.cur!=='south'||!sel.length)return;
    const co=getCombo(sel);
    if(!co||!canBeat(co,S.lastPlay))return;
    // First turn of first game: must include 3♦
    if(S.mustPlay3D&&!S.lastPlay){
        const has3D=sel.some(c=>c.rank==='3'&&c.suit==='diamond');
        if(!has3D){setMsg('Vous devez jouer le 3♦ !');return;}
    }
    stopTimer();
    if(S.mustPlay3D)S.mustPlay3D=false;
    doPlay('south',[...sel]);clearSel();
    if(!S.playing)return;
    document.getElementById('actions').classList.add('hidden');
    S.cur=nextP('south');setTimeout(gameLoop,500);
}
function humanPass(){
    if(S.cur!=='south')return;
    stopTimer();
    S._southPassed=true;
    doPass('south');clearSel();
    document.getElementById('actions').classList.add('hidden');
    S.cur=nextP('south');setTimeout(gameLoop,500);
}

// ===== SOLO MODE =====
function randomBotNames(){
    const shuffled=[...BOT_NAMES].sort(()=>Math.random()-.5);
    return shuffled.slice(0,3);
}

// Paliers : débloqué par niveau (permanent), mais besoin des pièces pour jouer
function getUnlockedBets(lv,coins){
    return BET_LEVELS.filter(b=>S.unlockedBets.includes(b.bet)||lv>=b.levelMin);
}
function isBetAffordable(bl){
    return S.coins>=bl.bet*13; // au moins assez pour 13 cartes
}

function startSolo(){
    S.mode='solo';
    S.active=['south','west','north','east'];
    const bn=randomBotNames();
    S.names={south:'Vous',west:bn[0],north:bn[1],east:bn[2]};
    S.isBot={south:false,west:true,north:true,east:true};
    S.bet=1;
    showScreen('screen-bet');
    initBetSlider();
}

function initBetSlider(){
    const unlocked=getUnlockedBets(S.level,S.coins);
    if(!unlocked.find(b=>b.bet===S.bet))S.bet=unlocked[unlocked.length-1].bet;

    const container=document.getElementById('bet-slider-ticks');
    container.innerHTML='';

    BET_LEVELS.forEach(bl=>{
        const btn=document.createElement('button');
        btn.className='bet-level-btn'+(bl.bet===S.bet?' active':'');
        const isLocked=S.level<bl.levelMin||S.coins<bl.coinsMin;
        btn.disabled=isLocked;
        const label=document.createTextNode(bl.bet+' 🪙');
        btn.appendChild(label);
        if(isLocked&&(bl.coinsMin>0||bl.levelMin>1)){
            const req=document.createElement('span');
            req.className='bet-level-req';
            const lines=[];
            if(bl.coinsMin>0)lines.push('REQUIS: '+bl.coinsMin+' pièces');
            if(bl.levelMin>1)lines.push('NIVEAU '+bl.levelMin);
            req.innerHTML=lines.join('<br>');
            btn.appendChild(req);
        }
        if(!isLocked){
            btn.onclick=()=>{
                S.bet=bl.bet;
                container.querySelectorAll('.bet-level-btn').forEach(b=>b.classList.remove('active'));
                btn.classList.add('active');
                document.getElementById('bet-slider-val').textContent=bl.bet+' 🪙/carte';
                document.getElementById('solo-pot').textContent=bl.bet;
            };
        }
        container.appendChild(btn);
    });

    // Lock message: show next unlock
    const lockMsg=document.getElementById('bet-lock-msg');
    const nextLocked=BET_LEVELS.find(bl=>S.level<bl.levelMin||S.coins<bl.coinsMin);
    if(nextLocked){
        const reasons=[];
        if(S.level<nextLocked.levelMin)reasons.push('Nv.'+nextLocked.levelMin);
        if(S.coins<nextLocked.coinsMin)reasons.push(nextLocked.coinsMin+' 🪙');
        lockMsg.textContent='🔒 Prochain palier ('+nextLocked.bet+' 🪙/carte) : '+reasons.join(' + ');
    }else{
        lockMsg.textContent='';
    }

    document.getElementById('bet-slider-val').textContent=S.bet+' 🪙/carte';
    document.getElementById('solo-pot').textContent=S.bet;
}

function renderBetRow(containerId,onChange,betList){
    const list=betList||BETS;
    const el=document.getElementById(containerId);
    if(!el)return;
    const curBet=list.includes(S.bet)?S.bet:list[0];S.bet=curBet;
    el.innerHTML=list.map(b=>`<button class="bet-btn${b===curBet?' active':''}" onclick="selectBet(${b},'${containerId}',${onChange?'true':'false'})">${b}</button>`).join('');
    if(onChange)onChange();
}
function selectBet(b,cid,hasCallback){
    S.bet=b;
    document.querySelectorAll('#'+cid+' .bet-btn').forEach(e=>e.classList.toggle('active',parseInt(e.textContent)===b));
    if(hasCallback){
        const potEl=document.getElementById('solo-pot');
        if(potEl)potEl.textContent=S.bet;
    }
}

function launchSoloGame(){
    // Minimum: enough to cover at least 13 cards worth
    if(S.coins<S.bet*13){
        showNotEnoughCoins();
        return;
    }
    S.pot=0;
    save();
    launchGame();
}
function showNotEnoughCoins(){
    window._modalCb_buyCoins=()=>showScreen('screen-shop');
    window._modalCb_closeCoins=()=>{};
    showModal({
        title:'Pas assez de pièces !',titleClass:'red',boxClass:'danger',
        icon:'avatars/default_new_nobg.png',iconType:'img',
        desc:`Il vous faut au moins <b>${S.bet*13} 🪙</b> pour jouer à ce palier`,
        buttons:[
            {label:'Acheter des pièces 🪙',cls:'modal-btn-gold',action:'buyCoins'},
            {label:'Fermer',cls:'modal-btn-ghost',action:'closeCoins'}
        ]
    });
}

function confirmQuitGame(){
    const penalty=100;
    window._modalCb_quitYes=()=>quitGame(penalty);
    window._modalCb_quitNo=()=>{};
    showModal({
        title:'Quitter la partie ?',titleClass:'red',boxClass:'danger',
        icon:'⚠️',iconType:'emoji',
        desc:`Vous perdrez <b>${penalty} 🪙</b> si vous quittez la partie.`,
        buttons:[
            {label:`Quitter (-${penalty} 🪙)`,cls:'modal-btn-red',action:'quitYes'},
            {label:'Continuer la partie',cls:'modal-btn-ghost',action:'quitNo'}
        ]
    });
}
function quitGame(penalty){
    S.coins=Math.max(0, S.coins-penalty);
    S.playing=false;
    stopTimer();
    save();
    updateHUD();
    showScreen('screen-menu');
}
function launchGame(){
    showScreen('screen-game');
    S.rankings=[];S.done=new Set();S.lastPlay=null;S.lastBy=null;S.passN=0;S.playing=true;sel=[];
    S._southPassed=false;S._lastPlayWasNull=true;S._southCardsAtTurn5=0;
    S.trophyStats.turns=0;
    if(!S.lastWinner)S.mustPlay3D=true; else S.mustPlay3D=false;
    // Reset timer & LAST badges
    stopTimer();
    POS.forEach(p=>removeLastBadge(p));
    timerState.timebank=TIMEBANK_TOTAL;
    document.getElementById('ghud-pot').textContent='Pot: '+S.pot;
    document.getElementById('ghud-coins').textContent=S.coins;
    // Init emote bar
    const eBar=document.getElementById('emote-bar');
    if(eBar)eBar.innerHTML=EMOTES.map(e=>`<button class="emote-btn" onclick="sendEmote('${e}')">${e}</button>`).join('');
    updLabels();deal();
    // Check all 4 twos
    if(S.hands.south.filter(c=>c.rank==='2').length===4) awardTrophy('all_2s');
    S.cur=findStarter();
    renderHands();renderPlayed(null);
    if(S.lastWinner){
        setMsg(S.names[S.cur]+' a gagné, il commence !');
    } else {
        setMsg(S.names[S.cur]+' commence (3♦)');
    }
    setCombo('');
    // Apply table skin
    applyTableSkin();
    setTimeout(gameLoop,1000);
}

function applyTableSkin(){
    const felt=document.querySelector('.table-felt');
    if(!felt)return;
    const tp=TABLE_PREVIEWS[S.equippedTable]||TABLE_PREVIEWS.default;
    felt.style.background=tp.bg;
    felt.style.borderColor=tp.border;
    // Apply CSS class for advanced skin effects
    const sg=document.getElementById('screen-game');
    if(sg){
        const wasActive=sg.classList.contains('active');
        sg.className='screen table-skin-'+S.equippedTable;
        if(wasActive) sg.classList.add('active');
    }
}

// ===== END GAME =====
// === REVEAL HANDS ===
function revealAllHands(){
    S.playing=false; // Stop game loop
    stopTimer();
    // Show each bot's remaining cards face-up
    ['west','north','east'].forEach(pos=>{
        const hand=S.hands[pos];
        if(!hand||!hand.length)return;
        const el=document.getElementById('hand-'+pos);
        if(!el)return;
        el.classList.add('revealed-hand');
        // Replace card backs with face-up cards
        el.innerHTML='';
        hand.forEach(c=>{
            const card=document.createElement('div');
            card.className='card mini-card revealed-card';
            const color=SCOLOR[c.suit];
            card.innerHTML=`<span class="c-rank" style="color:var(--c-${color})">${RDISP[c.rank]||c.rank}</span><span class="c-suit" style="color:var(--c-${color})">${SYM[c.suit]}</span>`;
            card.style.cssText=`opacity:0;transform:rotateY(180deg);animation:revealCard .4s ease forwards;animation-delay:${Math.random()*.3}s`;
            el.appendChild(card);
        });
    });
    // Show "Révélation des cartes" message
    setMsg('📋 Révélation des cartes...');
}

function hideRevealedHands(){
    ['west','north','east'].forEach(pos=>{
        const el=document.getElementById('hand-'+pos);
        if(el)el.classList.remove('revealed-hand');
    });
}

function endGame(){
    S.playing=false;S.gamesPlayed++;
    stopTimer();

    const winner=S.rankings[0];
    S.lastWinner=winner;
    const betPerCard=S.bet;

    // Trophy tracking
    if(winner==='south'){
        S.trophyStats.wins++;
        // Triple kill: all 3 opponents have 10+ cards
        const opponents=S.active.filter(p=>p!=='south');
        if(opponents.every(p=>S.hands[p].length>=10)) awardTrophy('triple_kill');
        // Speed win: less than 8 turns
        if(S.trophyStats.turns<8) awardTrophy('speed_win');
        // Perfect game: never passed
        if(!S._southPassed) awardTrophy('perfect_game');
        // Comeback: had 10+ cards at turn 5
        if(S._southCardsAtTurn5>=10) awardTrophy('comeback');
    }
    checkTrophies();

    // Calculate effective card counts
    // 13 cartes (aucune posée) = triplé, 10+ cartes = doublé
    const cardCounts={};
    const effectiveCounts={};
    S.active.forEach(p=>{
        const cnt=S.hands[p].length;
        cardCounts[p]=cnt;
        if(cnt>=13)effectiveCounts[p]=cnt*3;
        else if(cnt>=10)effectiveCounts[p]=cnt*2;
        else effectiveCounts[p]=cnt;
    });

    // Calculate net payments between all pairs of players
    const netGains={};
    S.active.forEach(p=>netGains[p]=0);

    for(let i=0;i<S.active.length;i++){
        for(let j=i+1;j<S.active.length;j++){
            const pA=S.active[i],pB=S.active[j];
            const diff=effectiveCounts[pA]-effectiveCounts[pB];
            // If diff > 0, pA has more cards → pA pays pB
            // If diff < 0, pB has more cards → pB pays pA
            const payment=Math.abs(diff)*betPerCard;
            if(diff>0){
                netGains[pA]-=payment;
                netGains[pB]+=payment;
            }else if(diff<0){
                netGains[pA]+=payment;
                netGains[pB]-=payment;
            }
        }
    }

    // Apply to player coins
    if(S.mode==='solo'){
        S.coins+=netGains['south'];
    }

    // Sort by net gain for ranking display
    const results=S.active.map(p=>({
        seat:p,name:S.names[p],
        cards:cardCounts[p],
        effective:effectiveCounts[p],
        gain:netGains[p],
        tripled:cardCounts[p]>=13,
        doubled:cardCounts[p]>=10&&cardCounts[p]<13
    })).sort((a,b)=>b.gain-a.gain);

    // XP reward
    const isWinner=winner==='south';
    const myCards=cardCounts['south'];
    // XP = base + bonus proportionnel aux gains
    const myGain=netGains['south'];
    let xpGain=isWinner?20:5;
    if(myGain>0)xpGain+=Math.floor(myGain/2);
    else if(myGain<0)xpGain+=Math.max(0,Math.floor(Math.abs(myGain)/5));
    xpGain=Math.max(5,xpGain);

    save();

    setTimeout(()=>{
        showScreen('screen-end');
        // Show avatar on end screen
        const aw=document.getElementById('end-avatar-wrap');
        if(aw){
            const avSrc=AVATAR_IMG[S.equippedAvatar]||('avatars/'+S.equippedAvatar+'.png');
            aw.innerHTML=`<img src="${avSrc}" alt="">`;
            aw.className='end-avatar-wrap '+(isWinner?'victory':'defeat');
        }
        const t=document.getElementById('end-title');
        t.textContent=isWinner?'Victoire !':S.names[winner]+' gagne';
        t.style.color=isWinner?'#ffd700':'#ff5252';

        // Rewards
        const nextLvDia=levelReward(S.level+1);
        document.getElementById('end-rewards').innerHTML=`
            <div class="rew-line">
                <span class="rew-xp">+${xpGain} XP</span>
                ${nextLvDia>0?'<span class="rew-dia"><img src="assets/diamond_blue.png" class="rew-icon" alt=""> au prochain level (Nv.'+(S.level+1)+')</span>':''}
            </div>
        `;

        document.getElementById('end-rankings').innerHTML=results.map(r=>{
            const sign=r.gain>=0?'+':'';
            const doubledTag=r.tripled?' <span style="color:#ff1744;font-size:.7rem;font-weight:700">(x3!)</span>':(r.doubled?' <span style="color:#ff5252;font-size:.7rem">(x2!)</span>':'');
            const cardsInfo=r.cards>0?`<span style="color:#888;font-size:.75rem">${r.cards} cartes${doubledTag}</span>`:'<span style="color:#4caf50;font-size:.75rem">0 cartes 🏆</span>';
            return `<div class="rank-row">
                <span>${r.name}</span>
                ${cardsInfo}
                <span style="color:${r.gain>=0?'#4caf50':'#ff5252'};font-weight:700">${sign}${r.gain} <img src="assets/coin_3d.png" style="width:16px;height:16px;vertical-align:middle" alt=""></span>
            </div>`;
        }).join('')+`<div class="rake-row">Total : ${netGains['south']>=0?'+':''}${netGains['south']} <img src="assets/coin_3d.png" style="width:18px;height:18px;vertical-align:middle" alt=""></div>`;

        addXP(xpGain);
        updateHUD();
        // Toast notification
        if(netGains['south']>=0)showToast(`+${netGains['south']} 🪙 gagnées !`,'coins','🪙');
        else showToast(`${netGains['south']} 🪙 perdues`,'error','💸');
        setTimeout(()=>showToast(`+${xpGain} XP`,'level','⭐'),600);
        // Victory confetti
        if(isWinner) showConfetti();
    },1500);
}

function replayGame(){
    // Keep lastWinner so winner starts next game
    if(S.mode==='solo')startSolo();
    else showScreen('screen-lobby');
}

// ===== MULTI - LOBBY (WebSocket) =====
function connectWS(){
    if(S.ws&&S.ws.readyState===WebSocket.OPEN)return;
    const host=location.hostname||'localhost';
    S.ws=new WebSocket('ws://'+host+':8765');
    S.ws.onopen=()=>{
        wsSend('set_name',{name:'Joueur'});
        wsSend('get_lobby',{});
    };
    S.ws.onmessage=(e)=>{
        const msg=JSON.parse(e.data);
        handleWS(msg.type,msg.data);
    };
    S.ws.onclose=()=>{S.ws=null};
    S.ws.onerror=()=>{};
}
function wsSend(type,data){
    if(S.ws&&S.ws.readyState===WebSocket.OPEN)S.ws.send(JSON.stringify({type,data}));
}

function refreshLobby(){
    connectWS();
    if(S.ws&&S.ws.readyState===WebSocket.OPEN)wsSend('get_lobby',{});
    else setTimeout(()=>wsSend('get_lobby',{}),500);
}

function handleWS(type,data){
    switch(type){
        case 'welcome':
            break;
        case 'lobby_update':
            renderRoomList(data.rooms||[]);
            break;
        case 'room_joined':
            S.roomId=data.room_id;S.mySeat=data.seat;S.isCreator=data.is_creator;
            showScreen('screen-room');
            document.getElementById('room-title').textContent=data.room_name;
            document.getElementById('room-bet').textContent=data.bet;
            document.getElementById('btn-room-start').style.display=data.is_creator?'':'none';
            renderRoomPlayers(data.players);
            break;
        case 'room_update':
            renderRoomPlayers(data.players);
            break;
        case 'game_start':
            startMultiGame(data);
            break;
        case 'cards_played':
            onMultiCardsPlayed(data);
            break;
        case 'player_passed':
            onMultiPass(data);
            break;
        case 'game_end':
            onMultiEnd(data);
            break;
        case 'game_aborted':
            showToast(data.reason||'Partie annulée','error','⚠️');
            showScreen('screen-lobby');refreshLobby();
            break;
        case 'left_room':
            showScreen('screen-lobby');refreshLobby();
            break;
        case 'error':
            showToast(data.message||'Erreur','error','❌');
            break;
        case 'name_set':
            break;
    }
}

function renderRoomList(rooms){
    const el=document.getElementById('room-list');
    if(!rooms.length){el.innerHTML='<div class="room-empty">Aucune session disponible</div>';return}
    el.innerHTML=rooms.map(r=>`
        <div class="room-card">
            <div>
                <div class="rc-name">${r.name} ${r.private?'<span class="rc-lock">🔒</span>':''}</div>
                <div class="rc-info">${r.players}/${r.max} joueurs · Mise: ${r.bet} · par ${r.creator}</div>
            </div>
            <button class="rc-join" onclick="joinRoom('${r.id}',${r.private})">Rejoindre</button>
        </div>
    `).join('');
}

function joinRoom(id,isPrivate){
    let pwd=null;
    if(isPrivate){
        pwd=document.getElementById('private-pwd').value||prompt('Mot de passe :');
        if(!pwd)return;
    }
    wsSend('join_room',{room_id:id,password:pwd});
}

function createRoom(){
    connectWS();
    const name=document.getElementById('room-name').value.trim()||'Salon';
    const pwd=document.getElementById('room-pwd').value.trim()||null;
    setTimeout(()=>wsSend('create_room',{name,password:pwd,bet:S.bet}),300);
}

function renderRoomPlayers(players){
    const el=document.getElementById('room-players');
    el.innerHTML=players.map(p=>`
        <div class="rp-slot${p.name?' occupied':''}">
            ${p.name?`<div class="rp-name">${p.name}</div><div class="rp-coins">🪙 ${p.coins}</div>`
                     :`<div class="rp-empty">En attente...</div>`}
        </div>
    `).join('');
}

function requestStartGame(){wsSend('start_game',{})}
function leaveRoom(){wsSend('leave_room',{})}

// ===== MULTI GAME =====
function startMultiGame(data){
    S.mode='multi';S.mySeat=data.seat;
    S.active=data.players.filter(p=>p.name).map(p=>p.seat);
    S.names={};S.isBot={};
    data.players.forEach(p=>{
        if(p.name){S.names[p.seat]=p.name;S.isBot[p.seat]=false}
    });
    S.hands={south:[],west:[],north:[],east:[]};
    // Map my hand to 'south' position visually
    S.hands[data.seat]=data.hand;
    S.pot=data.pot;S.cur=data.current_player;
    S.rankings=[];S.done=new Set();S.lastPlay=null;S.lastBy=null;S.passN=0;S.playing=true;sel=[];

    showScreen('screen-game');
    document.getElementById('ghud-pot').textContent='Pot: '+S.pot;
    document.getElementById('ghud-coins').textContent=S.coins;
    updLabels();

    // Render: show my cards face up, others face down
    S.active.forEach(p=>{
        const el=document.getElementById('hand-'+p);el.innerHTML='';
        if(p===data.seat){
            data.hand.forEach(c=>{
                const ce=mkCard(c,true);ce.style.cursor='pointer';
                ce.addEventListener('click',()=>toggleSel(ce,c));
                el.appendChild(ce);
            });
        }else{
            const cnt=data.card_counts[p]||13;
            const isV=(p==='west'||p==='east');
            for(let i=0;i<cnt;i++)el.appendChild(mkCard(null,false,isV));
        }
    });
    updCounts();
    renderPlayed(null);
    hlPlayer(S.cur);
    setMsg(S.names[S.cur]+' commence');setCombo('');

    if(S.cur===S.mySeat){
        document.getElementById('actions').classList.remove('hidden');
        setMsg('À vous de jouer !');
    }else{
        document.getElementById('actions').classList.add('hidden');
    }
}

function onMultiCardsPlayed(data){
    const comboNames={single:'Simple',pair:'Paire',triple:'Brelan',straight:'Suite',fullhouse:'Full',bomb_quad:'BOMBE!',bomb_sf:'BOMBE!'};
    renderPlayed(data.cards);
    setMsg(S.names[data.seat]+' joue');
    setCombo(data.combo_name||'');

    // Update card counts
    if(data.card_counts){
        S.active.forEach(p=>{
            if(p!==S.mySeat){
                const el=document.getElementById('hand-'+p);el.innerHTML='';
                const cnt=data.card_counts[p]||0;
                const isV=(p==='west'||p==='east');
                for(let i=0;i<cnt;i++)el.appendChild(mkCard(null,false,isV));
            }
        });
    }
    // Remove played cards from my hand if I played
    if(data.seat===S.mySeat&&data.cards){
        data.cards.forEach(pc=>{
            const i=S.hands[S.mySeat].findIndex(c=>cid(c)===cid(pc));
            if(i>=0)S.hands[S.mySeat].splice(i,1);
        });
        const el=document.getElementById('hand-'+S.mySeat);el.innerHTML='';
        S.hands[S.mySeat].forEach(c=>{
            const ce=mkCard(c,true);ce.style.cursor='pointer';
            ce.addEventListener('click',()=>toggleSel(ce,c));
            el.appendChild(ce);
        });
    }
    updCounts();

    if(data.game_over)return;

    S.cur=data.next_player;
    S.lastPlay=getCombo(data.cards);S.lastBy=data.seat;
    hlPlayer(S.cur);

    if(S.cur===S.mySeat){
        document.getElementById('actions').classList.remove('hidden');
        const canPass=S.lastPlay!==null;
        document.getElementById('btn-pass').disabled=!canPass;
        setMsg('À vous de jouer !');
    }else{
        document.getElementById('actions').classList.add('hidden');
    }
}

function onMultiPass(data){
    showPassAnim(data.seat);
    if(data.new_round){
        S.lastPlay=null;S.passN=0;
        renderPlayed(null);setCombo('');
        setMsg(S.names[data.round_leader]+' relance !');
    }
    S.cur=data.next_player;
    hlPlayer(S.cur);

    if(S.cur===S.mySeat){
        document.getElementById('actions').classList.remove('hidden');
        const canPass=S.lastPlay!==null;
        document.getElementById('btn-pass').disabled=!canPass;
        setMsg('À vous de jouer !');
    }else{
        document.getElementById('actions').classList.add('hidden');
    }
}

function onMultiEnd(data){
    S.playing=false;
    setTimeout(()=>{
        showScreen('screen-end');
        const w=data.rankings[0];
        const t=document.getElementById('end-title');
        t.textContent=w.seat===S.mySeat?'Victoire !':w.name+' gagne';
        t.style.color=w.seat===S.mySeat?'#ffd700':'#ff5252';

        document.getElementById('end-rewards').innerHTML='';
        const medals=['1er','2e','3e','4e'];
        document.getElementById('end-rankings').innerHTML=data.rankings.map((r,i)=>`
            <div class="rank-row"><span class="rank-pos">${medals[i]}</span><span>${r.name}</span><span>+${r.gain}</span></div>
        `).join('');
    },1000);
}

// Override human actions for multi
const origPlay=humanPlay;
humanPlay=function(){
    if(S.mode==='multi'){
        if(!sel.length)return;
        const co=getCombo(sel);
        if(!co||!canBeat(co,S.lastPlay))return;
        wsSend('play_cards',{cards:sel.map(c=>cid(c))});
        clearSel();
        document.getElementById('actions').classList.add('hidden');
    }else{
        if(S.cur!=='south'||!sel.length)return;
        const co=getCombo(sel);
        if(!co||!canBeat(co,S.lastPlay))return;
        if(S.mustPlay3D&&!S.lastPlay){
            const has3D=sel.some(c=>c.rank==='3'&&c.suit==='diamond');
            if(!has3D){setMsg('Vous devez jouer le 3♦ !');return;}
        }
        if(S.mustPlay3D)S.mustPlay3D=false;
        doPlay('south',[...sel]);clearSel();
        if(!S.playing)return;
        document.getElementById('actions').classList.add('hidden');
        S.cur=nextP('south');setTimeout(gameLoop,500);
    }
};

const origPass=humanPass;
humanPass=function(){
    if(S.mode==='multi'){
        wsSend('pass',{});
        clearSel();
        document.getElementById('actions').classList.add('hidden');
    }else{
        if(S.cur!=='south')return;
        S._southPassed=true;
        doPass('south');clearSel();
        document.getElementById('actions').classList.add('hidden');
        S.cur=nextP('south');setTimeout(gameLoop,500);
    }
};

// ===== CARD PLAY EFFECTS =====
function playComboEffect(type){
    if(type==='bomb_quad'||type==='bomb_sf'){
        // Screen shake + explosion particles
        const sg=document.getElementById('screen-game');
        if(sg){sg.classList.add('screen-shake');setTimeout(()=>sg.classList.remove('screen-shake'),500);}
        spawnExplosionParticles();
    }
    if(type==='bomb_sf'){
        // Rainbow glow for Quinte Flush
        const pa=document.getElementById('played-area');
        if(pa){pa.classList.add('rainbow-glow');setTimeout(()=>pa.classList.remove('rainbow-glow'),2000);}
    }
    if(type==='fullhouse'){
        // Golden flash
        const pa=document.getElementById('played-area');
        if(pa){pa.classList.add('golden-flash');setTimeout(()=>pa.classList.remove('golden-flash'),1000);}
    }
}

function spawnExplosionParticles(){
    const pa=document.getElementById('played-area');
    if(!pa)return;
    const rect=pa.getBoundingClientRect();
    const cx=rect.left+rect.width/2, cy=rect.top+rect.height/2;
    for(let i=0;i<20;i++){
        const p=document.createElement('div');
        p.className='explosion-particle';
        const angle=Math.random()*Math.PI*2;
        const dist=60+Math.random()*80;
        const dx=Math.cos(angle)*dist, dy=Math.sin(angle)*dist;
        p.style.left=cx+'px';p.style.top=cy+'px';
        p.style.setProperty('--dx',dx+'px');p.style.setProperty('--dy',dy+'px');
        p.style.background=['#ff5722','#ff9800','#ffeb3b','#f44336','#ff6f00'][Math.floor(Math.random()*5)];
        p.style.animationDelay=(Math.random()*0.15)+'s';
        document.body.appendChild(p);
        setTimeout(()=>p.remove(),800);
    }
}

function showStarBurst(){
    const wrap=document.createElement('div');wrap.className='star-burst';
    const colors=['#ffd700','#ff8c00','#ff4444','#e040fb','#4fc3f7','#66bb6a'];
    const rayCount=16;
    for(let i=0;i<rayCount;i++){
        const ray=document.createElement('div');ray.className='star-burst-ray';
        const angle=(360/rayCount)*i;
        ray.style.setProperty('--ray-angle',angle+'deg');
        ray.style.transform=`rotate(${angle}deg)`;
        ray.style.background=`linear-gradient(180deg,${colors[i%colors.length]},transparent)`;
        ray.style.animationDelay=(i*30)+'ms';
        wrap.appendChild(ray);
    }
    document.body.appendChild(wrap);
    setTimeout(()=>wrap.remove(),1500);
}
function showConfetti(){
    const count=80+Math.floor(Math.random()*30);
    const colors=['#ffd700','#ff5252','#4caf50','#2196f3','#e040fb','#ff9800','#00bcd4','#f44336','#fff'];
    for(let i=0;i<count;i++){
        const c=document.createElement('div');
        c.className='confetti-piece';
        c.style.left=Math.random()*100+'vw';
        c.style.background=colors[Math.floor(Math.random()*colors.length)];
        c.style.animationDuration=(2+Math.random()*2.5)+'s';
        c.style.animationDelay=(Math.random()*1.8)+'s';
        c.style.setProperty('--rot',(Math.random()*720-360)+'deg');
        c.style.setProperty('--drift',(Math.random()*120-60)+'px');
        c.style.width=(5+Math.random()*6)+'px';
        c.style.height=(8+Math.random()*10)+'px';
        document.body.appendChild(c);
        setTimeout(()=>c.remove(),5000);
    }
    // Sparkle overlay
    for(let i=0;i<20;i++){
        const s=document.createElement('div');s.className='confetti-sparkle';
        s.style.left=Math.random()*100+'vw';s.style.top=Math.random()*60+'vh';
        s.style.background=colors[Math.floor(Math.random()*colors.length)];
        s.style.animationDelay=(Math.random()*1)+'s';
        document.body.appendChild(s);
        setTimeout(()=>s.remove(),2500);
    }
}

// ===== TROPHEES =====
function hasTrophy(id){return S.trophies.includes(id)}
function awardTrophy(id){
    if(hasTrophy(id))return;
    const t=TROPHIES.find(x=>x.id===id);
    if(!t)return;
    S.trophies.push(id);
    if(t.reward.coins)S.coins+=t.reward.coins;
    if(t.reward.diamonds)S.diamonds+=t.reward.diamonds;
    save();updateHUD();
    // Show trophy popup
    const pop=document.createElement('div');
    pop.className='trophy-popup';
    pop.innerHTML=`<div class="trophy-popup-inner">
        <div class="trophy-icon-big">${t.icon}</div>
        <div class="trophy-name">${t.name}</div>
        <div class="trophy-desc">${t.desc}</div>
        <div class="trophy-rew">${t.reward.coins?'+'+t.reward.coins+' 🪙 ':''}${t.reward.diamonds?'+'+t.reward.diamonds+' 💎':''}</div>
    </div>`;
    document.body.appendChild(pop);
    setTimeout(()=>pop.remove(),3000);
    showToast(`🏆 ${t.name} débloqué !`,'success','🏆');
}
function checkTrophies(){
    const ts=S.trophyStats;
    if(ts.wins>=1)awardTrophy('first_win');
    if(ts.wins>=10)awardTrophy('win_10');
    if(ts.wins>=50)awardTrophy('win_50');
    if(ts.wins>=100)awardTrophy('win_100');
    if(S.level>=10)awardTrophy('level_10');
    if(S.level>=25)awardTrophy('level_25');
    if(S.level>=50)awardTrophy('level_50');
    if(S.level>=100)awardTrophy('level_100');
    if(ts.bombs>=10)awardTrophy('bomb_10');
    if(S.gamesPlayed>=1000)awardTrophy('play_1000');
    if(S.streak>=7)awardTrophy('streak_7');
}
function renderTrophies(){
    const g=document.getElementById('trophies-grid');
    const unlocked=S.trophies.length;
    g.innerHTML=`<div class="trophy-progress">${unlocked}/${TROPHIES.length} débloqués</div>`+
    TROPHIES.map(t=>{
        const has=hasTrophy(t.id);
        const hidden=t.secret&&!has;
        const iconHtml=hidden?'<span style="font-size:1.5rem">❓</span>'
            :`<img src="trophies/${t.id}.png" style="width:44px;height:44px;object-fit:contain;border-radius:8px" onerror="this.outerHTML='<span style=font-size:1.5rem>${t.icon}</span>'">`;
        return `<div class="trophy-card${has?' unlocked':''}${hidden?' secret':''}">
            <div class="trophy-card-icon">${iconHtml}</div>
            <div class="trophy-card-info">
                <div class="trophy-card-name">${hidden?'???':t.name}</div>
                <div class="trophy-card-desc">${hidden?'Trophée secret':t.desc}</div>
            </div>
            <div class="trophy-card-rew">${has?'✅':(hidden?'🔒':(t.reward.coins?t.reward.coins+'🪙':'')+(t.reward.diamonds?' +'+t.reward.diamonds+'💎':''))}</div>
        </div>`;
    }).join('');
}

// ===== INIT =====
load();
if(!localStorage.getItem('treize_bonus_10k')){S.diamonds+=10000;localStorage.setItem('treize_bonus_10k','1');save();}
updateHUD();checkTrophies();updateMenuAvatar();
setTimeout(startMenuParticles,100);

// Bet row for create room (diamonds)
document.addEventListener('DOMContentLoaded',()=>{
    renderBetRow('create-bet-row',null,BETS_DIAMONDS);
    const diaEl=document.getElementById('create-dia-count');
    if(diaEl)diaEl.textContent=S.diamonds;
});
renderBetRow('create-bet-row',null,BETS_DIAMONDS);
