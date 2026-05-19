import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const $ = (s) => document.querySelector(s);
const lowPerf = window.matchMedia('(max-width:760px),(pointer:coarse)').matches;

const STATUS_COLOR = {
  done: 0x3ddf7a, paused: 0xffae42, unknown: 0x5b6275, idea: 0x6b6fae,
};
function projectColor(p) {
  if (STATUS_COLOR[p.status] !== undefined && p.status !== 'in_progress') {
    return new THREE.Color(STATUS_COLOR[p.status]);
  }
  // in_progress : teinte cyan -> or selon l'avancement
  return new THREE.Color(0x2ad4ff).lerp(new THREE.Color(0xffc24d), (p.completion || 0) / 100);
}

/* ---------- renderer / scene ---------- */
const canvas = $('#scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !lowPerf, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x03040f, 0.0016);

const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 4000);
const DEFAULT_CAM = new THREE.Vector3(0, 26, 96);
camera.position.copy(DEFAULT_CAM);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 22;
controls.maxDistance = 240;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.35;

scene.add(new THREE.AmbientLight(0x8899ff, 0.5));
const core = new THREE.PointLight(0x66ccff, 2.4, 600);
scene.add(core);

let composer = null;
if (!lowPerf) {
  composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.85, 0.5, 0.05));
  composer.addPass(new OutputPass());
}

/* ---------- textures (canvas) ---------- */
function sprite(draw, size = 128) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  draw(c.getContext('2d'), size); const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; return t;
}
const starTex = sprite((g, s) => {
  const r = s / 2, grd = g.createRadialGradient(r, r, 0, r, r, r);
  grd.addColorStop(0, '#fff'); grd.addColorStop(.25, 'rgba(255,255,255,.85)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, s, s);
});
const glowTex = sprite((g, s) => {
  const r = s / 2, grd = g.createRadialGradient(r, r, 0, r, r, r);
  grd.addColorStop(0, 'rgba(255,255,255,.9)'); grd.addColorStop(.4, 'rgba(140,190,255,.35)');
  grd.addColorStop(1, 'rgba(140,190,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, s, s);
});
function nebulaTex(hex) {
  return sprite((g, s) => {
    const r = s / 2, grd = g.createRadialGradient(r, r, 0, r, r, r);
    grd.addColorStop(0, hex + 'cc'); grd.addColorStop(.5, hex + '40');
    grd.addColorStop(1, hex + '00');
    g.fillStyle = grd; g.fillRect(0, 0, s, s);
  }, 256);
}

/* ---------- starfield ---------- */
const STAR_N = lowPerf ? 1800 : 6000;
const sg = new THREE.BufferGeometry();
const sp = new Float32Array(STAR_N * 3);
for (let i = 0; i < STAR_N; i++) {
  const r = 400 + Math.random() * 1400, t = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
  sp[i * 3] = r * Math.sin(ph) * Math.cos(t);
  sp[i * 3 + 1] = r * Math.sin(ph) * Math.sin(t);
  sp[i * 3 + 2] = r * Math.cos(ph);
}
sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
const stars = new THREE.Points(sg, new THREE.PointsMaterial({
  size: 4, map: starTex, transparent: true, depthWrite: false,
  blending: THREE.AdditiveBlending, color: 0xcfe0ff,
}));
scene.add(stars);

/* ---------- nebulae ---------- */
const nebGroup = new THREE.Group();
[['#5b3df0', -300, 80, -260, 620], ['#1f8fff', 320, -60, -340, 540], ['#ff5fa8', -120, -180, -420, 460]]
  .forEach(([hex, x, y, z, sz]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(sz, sz),
      new THREE.MeshBasicMaterial({ map: nebulaTex(hex), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .5 }));
    m.position.set(x, y, z); m.userData.spin = (Math.random() - .5) * .0006;
    nebGroup.add(m);
  });
scene.add(nebGroup);

/* ---------- central hub crystal ---------- */
const hub = new THREE.Group();
const crystal = new THREE.Mesh(
  new THREE.IcosahedronGeometry(5, 0),
  new THREE.MeshStandardMaterial({ color: 0x123, emissive: 0x2ad4ff, emissiveIntensity: 1.4, metalness: .6, roughness: .25, flatShading: true }));
hub.add(crystal);
const hubGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0x2ad4ff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
hubGlow.scale.set(30, 30, 1); hub.add(hubGlow);
scene.add(hub);

/* ---------- dynamic groups ---------- */
const planetGroup = new THREE.Group(); scene.add(planetGroup);
const agentGroup = new THREE.Group(); scene.add(agentGroup);
const beamGroup = new THREE.Group(); scene.add(beamGroup);
const labelLayer = $('#labels');

let planets = [];   // {id,data,mesh,glow,ring,scoreRing,base,label}
let agents = [];    // {id,data,mesh,glow,angle,speed,radius,tilt,beam}
let manifest = null, lastRaw = '';

function disposeGroup(grp) {
  grp.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
  grp.clear();
}

function buildProjects(list) {
  disposeGroup(planetGroup);
  labelLayer.innerHTML = '';
  planets = [];
  const n = list.length, R = 50;
  list.forEach((p, i) => {
    const a = (i / Math.max(n, 1)) * Math.PI * 2;
    const base = new THREE.Vector3(Math.cos(a) * R, (i % 2 ? 1 : -1) * (5 + (i % 3) * 4), Math.sin(a) * R);
    const rad = 2.6 + (p.completion || 0) / 100 * 5;
    const col = projectColor(p);
    const g = new THREE.Group(); g.position.copy(base);

    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(rad, 40, 40),
      new THREE.MeshStandardMaterial({ color: col.clone().multiplyScalar(.4), emissive: col, emissiveIntensity: .9, roughness: .45, metalness: .3 }));
    mesh.userData.pid = p.id; g.add(mesh);

    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: col, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.scale.setScalar(rad * 4.6); g.add(glow);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(rad * 1.35, rad * 1.5, 64),
      new THREE.MeshBasicMaterial({ color: 0x99aaff, transparent: true, opacity: .12, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2; g.add(ring);

    const frac = (p.score || 0) / 100;
    const sRing = new THREE.Mesh(
      new THREE.RingGeometry(rad * 1.35, rad * 1.5, 64, 1, Math.PI / 2, Math.max(frac, .001) * Math.PI * 2),
      new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide, transparent: true, blending: THREE.AdditiveBlending }));
    sRing.rotation.x = -Math.PI / 2; g.add(sRing);

    planetGroup.add(g);

    const el = document.createElement('div'); el.className = 'plabel';
    el.innerHTML = `<div class="pn">${esc(p.name)}</div><span class="ps">${p.score || 0}%</span>`;
    labelLayer.appendChild(el);

    planets.push({ id: p.id, data: p, group: g, mesh, glow, ring, base, radius: rad, label: el, visible: true });
  });
  applyFilter();
}

function buildAgents(list, projList) {
  disposeGroup(beamGroup);
  disposeGroup(agentGroup);
  agents = [];
  list.forEach((ag, i) => {
    const working = ag.status === 'working';
    const col = new THREE.Color(working ? 0x3ddf7a : 0xffc24d);
    const m = new THREE.Mesh(
      new THREE.OctahedronGeometry(working ? 1.5 : 1.1, 0),
      new THREE.MeshStandardMaterial({ color: 0x222, emissive: col, emissiveIntensity: working ? 1.5 : .7, flatShading: true }));
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: col, transparent: true, opacity: working ? .9 : .4, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.scale.setScalar(working ? 9 : 5); m.add(glow);
    agentGroup.add(m);

    let beam = null;
    const target = working && ag.currentProject ? projList.find((p) => p.id === ag.currentProject) : null;
    if (target) {
      const bg = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
      beam = new THREE.Line(bg, new THREE.LineBasicMaterial({ color: 0x3ddf7a, transparent: true, opacity: .5, blending: THREE.AdditiveBlending }));
      beam.userData.tid = target.id; beamGroup.add(beam);
    }
    agents.push({
      id: ag.id, data: ag, mesh: m, beam,
      angle: (i / list.length) * Math.PI * 2, speed: 0.08 + (i % 4) * 0.035,
      radius: 15 + (i % 3) * 4, tilt: (i % 5) * 0.22,
    });
  });
}

/* ---------- raycast / interaction ---------- */
const ray = new THREE.Raycaster(), pointer = new THREE.Vector2();
let hovered = null, selected = null, downXY = null;
const tooltip = $('#tooltip');

function pickAt(x, y) {
  pointer.set((x / innerWidth) * 2 - 1, -(y / innerHeight) * 2 + 1);
  ray.setFromCamera(pointer, camera);
  const hits = ray.intersectObjects(planets.filter((p) => p.visible).map((p) => p.mesh));
  return hits.length ? planets.find((p) => p.mesh === hits[0].object) : null;
}
canvas.addEventListener('pointermove', (e) => {
  const p = pickAt(e.clientX, e.clientY);
  hovered = p;
  canvas.style.cursor = p ? 'pointer' : 'grab';
  if (p && p !== selected) {
    tooltip.textContent = `${p.data.name} · ${p.data.score || 0}%`;
    tooltip.style.left = e.clientX + 'px'; tooltip.style.top = e.clientY + 'px';
    tooltip.classList.add('show');
  } else tooltip.classList.remove('show');
});
canvas.addEventListener('pointerdown', (e) => { downXY = [e.clientX, e.clientY]; });
canvas.addEventListener('pointerup', (e) => {
  if (!downXY) return;
  const moved = Math.hypot(e.clientX - downXY[0], e.clientY - downXY[1]);
  downXY = null;
  if (moved > 6) return;
  const p = pickAt(e.clientX, e.clientY);
  if (p) selectProject(p); else deselect();
});
addEventListener('keydown', (e) => { if (e.key === 'Escape') deselect(); });

/* ---------- camera tween ---------- */
let tween = null;
function flyTo(pos, look, ms = 900) {
  tween = { from: camera.position.clone(), to: pos.clone(),
    fl: controls.target.clone(), tl: look.clone(), t: 0, ms, start: performance.now() };
  controls.autoRotate = false;
}
function selectProject(p) {
  selected = p;
  const dir = camera.position.clone().sub(p.base).normalize();
  flyTo(p.base.clone().add(dir.multiplyScalar(p.radius * 5 + 16)), p.base);
  openDetail(p.data);
  tooltip.classList.remove('show');
}
function deselect() {
  if (!selected) return;
  selected = null;
  flyTo(DEFAULT_CAM, new THREE.Vector3());
  closeDetail();
}

/* ---------- HUD : detail ---------- */
function openDetail(p) {
  $('#d-name').textContent = p.name;
  $('#d-desc').textContent = p.description || '';
  const set = (id, v) => { $('#' + id).style.width = (v || 0) + '%'; $('#' + id + '-v').textContent = (v || 0) + '%'; };
  setTimeout(() => { set('d-comp', p.completion); set('d-opt', p.optimization); set('d-score', p.score); }, 60);
  $('#d-rationale').textContent = p.rationale || '—';
  const ul = $('#d-todo'); ul.innerHTML = '';
  if (!p.todo || !p.todo.length) { const li = document.createElement('li'); li.className = 'empty'; li.textContent = 'Aucun point en attente'; ul.appendChild(li); }
  else p.todo.forEach((t) => { const li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });
  $('#d-updated').textContent = 'Mis à jour ' + ago(p.updatedAt);
  $('#detail').classList.add('open'); $('#detail').setAttribute('aria-hidden', 'false');
}
function closeDetail() { $('#detail').classList.remove('open'); $('#detail').setAttribute('aria-hidden', 'true'); }
$('#detail-close').addEventListener('click', deselect);

/* ---------- HUD : drawer / filters / search ---------- */
$('#drawer-toggle').addEventListener('click', () => $('#drawer').classList.toggle('collapsed'));
let filter = 'all', query = '';
$('#filters').addEventListener('click', (e) => {
  const b = e.target.closest('.chip'); if (!b) return;
  document.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
  b.classList.add('active'); filter = b.dataset.filter; applyFilter();
});
$('#search').addEventListener('input', (e) => { query = e.target.value.trim().toLowerCase(); applyFilter();});
function matchFilter(p) {
  if (filter === 'unfinished') return p.status !== 'done' && (p.completion || 0) < 100;
  if (filter === 'in_progress') return p.status === 'in_progress';
  if (filter === 'done') return p.status === 'done';
  return true;
}
function applyFilter() {
  planets.forEach((pl) => {
    const d = pl.data;
    const q = !query || d.name.toLowerCase().includes(query) || (d.tags || []).join(' ').toLowerCase().includes(query);
    const vis = q && matchFilter(d);
    pl.visible = vis;
    pl.group.visible = vis;
    pl.label.style.opacity = vis ? '1' : '0';
  });
}

function renderAgents() {
  const wrap = $('#agents-list'); wrap.innerHTML = '';
  manifest.agents.forEach((a) => {
    const d = document.createElement('div');
    d.className = 'agent' + (a.status === 'working' ? ' working' : '');
    const proj = a.currentProject ? (manifest.projects.find((p) => p.id === a.currentProject) || {}).name : null;
    d.innerHTML = `<div class="av">${a.emoji || '🛰️'}</div>
      <div><div class="nm">${esc(a.name)}</div><div class="rl">${esc(a.role || '')}</div>
      ${a.status === 'working' ? `<div class="task">▶ ${esc(a.currentTask || 'En cours')}${proj ? ' · ' + esc(proj) : ''}</div>` : ''}</div>
      <span class="st" title="${a.status === 'working' ? 'actif ' + ago(a.lastActiveAt) : 'inactif'}"></span>`;
    wrap.appendChild(d);
  });
}
function renderActivity() {
  const wrap = $('#activity-feed'); wrap.innerHTML = '';
  (manifest.activity || []).slice().reverse().slice(0, 12).forEach((e) => {
    const ag = (manifest.agents.find((x) => x.id === e.agent) || {}).name || e.agent;
    const pr = (manifest.projects.find((x) => x.id === e.project) || {}).name || e.project;
    const d = document.createElement('div'); d.className = 'act';
    d.innerHTML = `<b>${esc(ag)}</b> — ${esc(e.action)} <b>${esc(pr)}</b>${e.note ? '<br>' + esc(e.note) : ''}<span class="t">${ago(e.ts)}</span>`;
    wrap.appendChild(d);
  });
}

/* ---------- helpers ---------- */
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function ago(iso) {
  if (!iso) return 'jamais';
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 60) return "à l'instant";
  if (s < 3600) return 'il y a ' + Math.floor(s / 60) + ' min';
  if (s < 86400) return 'il y a ' + Math.floor(s / 3600) + ' h';
  return 'il y a ' + Math.floor(s / 86400) + ' j';
}

/* ---------- manifest polling ---------- */
async function poll() {
  try {
    const r = await fetch('data/manifest.json?t=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const raw = await r.text();
    if (raw !== lastRaw) {
      lastRaw = raw; manifest = JSON.parse(raw);
      buildProjects(manifest.projects || []);
      buildAgents(manifest.agents || [], manifest.projects || []);
      renderAgents(); renderActivity();
      if (selected) {
        const np = planets.find((p) => p.id === selected.id);
        selected = np || null;
        if (np) openDetail(np.data); else deselect();
      }
    }
    $('#updated-ago').textContent = 'maj ' + ago(manifest.updatedAt);
    $('#poll-dot').style.background = '#3ddf7a';
  } catch (e) {
    $('#poll-dot').style.background = '#ff7a7a';
  }
}

/* ---------- loop ---------- */
const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();

  crystal.rotation.y += 0.004; crystal.rotation.x += 0.0015;
  const pls = 1 + Math.sin(t * 1.6) * 0.06; crystal.scale.setScalar(pls);
  hubGlow.material.opacity = .55 + Math.sin(t * 1.6) * .15;
  stars.rotation.y += 0.00012;
  nebGroup.children.forEach((m) => (m.rotation.z += m.userData.spin));

  planets.forEach((pl, i) => {
    pl.group.position.y = pl.base.y + Math.sin(t * 0.6 + i) * 1.4;
    pl.glow.material.rotation += 0.002;
    const unfinished = pl.data.status !== 'done' && (pl.data.completion || 0) < 100;
    const pulse = unfinished ? 1 + Math.sin(t * 2 + i) * 0.06 : 1;
    pl.mesh.scale.setScalar(pl === hovered || pl === selected ? 1.12 : pulse);
  });

  agents.forEach((a) => {
    a.angle += a.speed * 0.01;
    a.mesh.position.set(
      Math.cos(a.angle) * a.radius,
      Math.sin(a.angle * 1.3 + a.tilt) * 6,
      Math.sin(a.angle) * a.radius);
    a.mesh.rotation.y += 0.02; a.mesh.rotation.x += 0.01;
    if (a.beam) {
      const tp = planets.find((p) => p.id === a.beam.userData.tid);
      if (tp) {
        const pos = a.beam.geometry.attributes.position;
        pos.setXYZ(0, a.mesh.position.x, a.mesh.position.y, a.mesh.position.z);
        pos.setXYZ(1, tp.group.position.x, tp.group.position.y, tp.group.position.z);
        pos.needsUpdate = true;
        a.beam.material.opacity = .3 + Math.sin(t * 4) * .2;
      }
    }
  });

  if (tween) {
    const k = Math.min((performance.now() - tween.start) / tween.ms, 1);
    const e = 1 - Math.pow(1 - k, 3);
    camera.position.lerpVectors(tween.from, tween.to, e);
    controls.target.lerpVectors(tween.fl, tween.tl, e);
    if (k >= 1) { tween = null; if (!selected) controls.autoRotate = true; }
  }
  controls.update();

  // project labels -> screen
  const v = new THREE.Vector3();
  planets.forEach((pl) => {
    if (!pl.visible) { pl.label.style.display = 'none'; return; }
    v.copy(pl.group.position); v.y += pl.radius + 2; v.project(camera);
    if (v.z > 1) { pl.label.style.display = 'none'; return; }
    pl.label.style.display = 'block';
    pl.label.style.left = (v.x * .5 + .5) * innerWidth + 'px';
    pl.label.style.top = (-v.y * .5 + .5) * innerHeight + 'px';
  });

  (composer || renderer).render(scene, camera);
}

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  if (composer) composer.setSize(innerWidth, innerHeight);
});

/* ---------- boot ---------- */
(async function boot() {
  try {
    await poll();
    if (!manifest) throw new Error('manifest illisible');
    $('#loader').classList.add('gone');
    animate();
    setInterval(poll, 3000);
  } catch (e) {
    $('#loader-err').textContent = 'Échec : ' + e.message +
      ' — lance « python -m http.server » dans le dossier puis ouvre http://localhost:8080 (le double-clic ne marche pas avec les modules 3D).';
  }
})();
