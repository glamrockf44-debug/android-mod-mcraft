//@ts-check
// AZ-01 ANDROID OS - a client mod for mcraft.fun (zardoy/minecraft-web-client)
// You become AZ-01, a friendly white-and-teal android, with a visor HUD.
// Made for Azrael. MIT licensed. Free: no keys, no downloads, nothing sent to the server.
// All-ages: no weapons, no damage. Everything is wrapped in try/catch so a missing API never breaks the game.
// Namespaced so it can run next to azrael.jarvis: globals under globalThis.azraelAndroid, DOM ids start with "az01-",
// localStorage keys start with "azraelAndroid.", hotkeys K N B P O (JARVIS uses J F R G X).

const VERSION = '1.0.0'
const NAME = 'AZ-01 ANDROID OS'
const LS = { on: 'azraelAndroid.on', power: 'azraelAndroid.power', voice: 'azraelAndroid.voice', hinted: 'azraelAndroid.hinted' }
const SCAN_RADIUS = 16 // small on purpose: 4 GB Chromebooks stay smooth
const HUD_MS = 250 // HUD text refresh (4 times a second)
const KEYS = { toggle: 'KeyK', night: 'KeyN', boost: 'KeyB', scan: 'KeyP', diag: 'KeyO' }
const CSS = "/* AZ-01 ANDROID OS HUD - azrael.android (white + teal android visor). All ids/classes start with az01 / az- */\n#az01-hud{position:fixed;inset:0;z-index:38;pointer-events:none;font-family:\"Consolas\",\"DejaVu Sans Mono\",monospace,sans-serif;color:#eefcfd;opacity:0;transition:opacity .45s;--az-teal:#2ee6d6;--az-teal2:#14b8c8;--az-ink:rgba(4,26,32,.62);--az-line:rgba(130,255,240,.65)}\n#az01-hud.az-on{opacity:1}\n#az01-hud .az-visor{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(0,0,0,0) 58%,rgba(0,45,55,.34) 86%,rgba(0,30,40,.62) 100%)}\n#az01-hud .az-lines{position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(170,255,245,.045) 0 1px,rgba(0,0,0,0) 1px 3px)}\n#az01-hud .az-sweep{position:absolute;left:0;right:0;top:0;height:18%;background:linear-gradient(180deg,rgba(120,255,240,0),rgba(120,255,240,.05) 50%,rgba(120,255,240,0));animation:az-sweep 7s linear infinite;will-change:transform}\n@keyframes az-sweep{from{transform:translateY(-20vh)}to{transform:translateY(110vh)}}\n#az01-hud .az-corner{position:absolute;width:34px;height:34px;border-color:rgba(235,255,255,.85);border-style:solid;filter:drop-shadow(0 0 3px var(--az-teal))}\n#az01-hud .az-c1{left:10px;top:10px;border-width:2px 0 0 2px}\n#az01-hud .az-c2{right:10px;top:10px;border-width:2px 2px 0 0}\n#az01-hud .az-c3{left:10px;bottom:10px;border-width:0 0 2px 2px}\n#az01-hud .az-c4{right:10px;bottom:10px;border-width:0 2px 2px 0}\n#az01-hud .az-panel{position:absolute;background:var(--az-ink);border:1px solid var(--az-line);padding:5px 9px 6px;font-size:11px;line-height:1.5;text-shadow:0 0 3px rgba(46,230,214,.6);clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px))}\n#az01-hud .az-head{position:absolute;left:22px;top:18px;display:flex;align-items:center;gap:7px;font-size:11px;letter-spacing:2px;color:#fff}\n#az01-hud .az-hex{width:16px;height:18px;background:linear-gradient(160deg,#ffffff,#9ff5ec 55%,#14b8c8);clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);box-shadow:0 0 6px var(--az-teal)}\n#az01-hud .az-head small{color:var(--az-teal);letter-spacing:1px}\n#az01-hud .az-chips{position:absolute;left:22px;top:40px;display:flex;gap:5px}\n#az01-hud .az-chip{display:none;font-size:10px;letter-spacing:1px;padding:0 6px;border:1px solid var(--az-teal);color:#fff;background:rgba(20,150,160,.45);border-radius:2px}\n#az01-hud .az-chip.az-show{display:block}\n#az01-hud .az-chip.az-warn{border-color:#ffd166;background:rgba(150,110,20,.5)}\n#az01-hud .az-left{left:16px;top:66px;width:150px}\n#az01-hud .az-right{right:16px;top:66px;width:176px}\n#az01-hud .az-lbl{color:#8ff3e8;font-size:9px;letter-spacing:1.5px;display:flex;justify-content:space-between}\n#az01-hud .az-lbl b{color:#fff;font-size:12px;font-weight:bold;letter-spacing:0}\n#az01-hud .az-bar{height:6px;margin:2px 0 5px;background:rgba(0,0,0,.45);border:1px solid rgba(130,255,240,.5);overflow:hidden}\n#az01-hud .az-bar i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#14b8c8,#2ee6d6 60%,#f4ffff);transition:width .3s}\n#az01-hud .az-bar.az-mid i{background:linear-gradient(90deg,#c9a227,#ffe08a)}\n#az01-hud .az-bar.az-bad i{background:linear-gradient(90deg,#c2412d,#ff9a7a)}\n#az01-hud .az-sub{font-size:9px;color:#bff8f2;margin-top:-3px;margin-bottom:3px}\n#az01-hud .az-row{display:flex;justify-content:space-between;gap:6px;white-space:nowrap}\n#az01-hud .az-row span:first-child{color:#8ff3e8;font-size:9px;letter-spacing:1.5px;padding-top:1px}\n#az01-hud .az-row span:last-child{color:#fff;overflow:hidden;text-overflow:ellipsis}\n#az01-hud .az-row.az-alert span:last-child{color:#ffd166}\n#az01-hud .az-compass{position:absolute;top:14px;left:50%;transform:translateX(-50%);width:min(280px,40vw);height:24px;overflow:hidden;background:var(--az-ink);border:1px solid var(--az-line);clip-path:polygon(8px 0,calc(100% - 8px) 0,100% 50%,calc(100% - 8px) 100%,8px 100%,0 50%)}\n#az01-hud .az-strip{position:absolute;top:4px;left:0;white-space:nowrap;font-size:11px;color:#bff8f2;will-change:transform}\n#az01-hud .az-strip span{display:inline-block;width:28px;text-align:center}\n#az01-hud .az-strip span.az-card{color:#fff;font-weight:bold}\n#az01-hud .az-needle{position:absolute;left:50%;top:0;width:0;height:0;margin-left:-5px;border-left:5px solid transparent;border-right:5px solid transparent;border-top:5px solid #fff;filter:drop-shadow(0 0 3px var(--az-teal))}\n#az01-hud .az-needle:after{content:'';position:absolute;left:-5px;top:13px;border-left:5px solid transparent;border-right:5px solid transparent;border-bottom:5px solid #fff}\n#az01-hud .az-deg{position:absolute;top:40px;left:50%;transform:translateX(-50%);font-size:10px;color:#fff;letter-spacing:1px;text-shadow:0 0 3px #000}\n#az01-hud .az-target{position:absolute;left:50%;top:calc(50% + 22px);transform:translateX(-50%);font-size:11px;padding:1px 9px;background:var(--az-ink);border:1px solid var(--az-line);white-space:nowrap;display:none}\n#az01-hud .az-target.az-show{display:block}\n#az01-hud .az-target.az-mob{border-color:#ffd166}\n#az01-hud .az-reticle{position:absolute;left:50%;top:50%;width:30px;height:30px;margin:-15px 0 0 -15px;border:1px solid rgba(240,255,255,.55);border-radius:50%;box-shadow:0 0 4px rgba(46,230,214,.5)}\n#az01-hud .az-log{position:absolute;right:16px;bottom:22px;width:250px;font-size:11px;line-height:1.4}\n#az01-hud .az-log div{background:var(--az-ink);border-left:2px solid var(--az-teal);padding:2px 7px;margin-top:3px;color:#fff;animation:az-in .3s ease-out}\n#az01-hud .az-log div b{color:var(--az-teal);font-weight:normal}\n@keyframes az-in{from{opacity:0;transform:translateX(12px)}to{opacity:1;transform:none}}\n#az01-hud .az-diag{position:absolute;left:calc(50% - 150px);top:64px;width:300px;box-sizing:border-box;display:none;font-size:11px}\n#az01-hud .az-diag.az-show{display:block}\n#az01-hud .az-diag h4{margin:0 0 4px;font-size:11px;letter-spacing:2px;color:#fff;border-bottom:1px solid var(--az-line)}\n#az01-hud .az-diag .az-ok{color:#7dffb0}\n#az01-hud .az-diag .az-bad{color:#ffd166}\n#az01-hud .az-ring{position:absolute;left:50%;top:50%;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;border:2px solid #f4ffff;box-shadow:0 0 14px var(--az-teal),inset 0 0 14px var(--az-teal);opacity:0}\n#az01-hud .az-ring.az-go{animation:az-ring 1.4s ease-out}\n#az01-hud .az-ring2.az-go{animation:az-ring 1.4s .25s ease-out}\n@keyframes az-ring{0%{transform:scale(.4);opacity:1}100%{transform:scale(24);opacity:0}}\n#az01-hud .az-tear{position:absolute;left:0;right:0;height:7px;top:30%;background:linear-gradient(90deg,rgba(255,60,90,0),rgba(255,60,90,.5) 30%,rgba(255,255,255,.35) 50%,rgba(60,255,240,.5) 70%,rgba(60,255,240,0));opacity:0;box-shadow:0 0 6px rgba(255,255,255,.3)}\n/* low power glitch */\n#az01-hud.az-low{--az-line:rgba(255,150,110,.75)}\n#az01-hud.az-low .az-panel,#az01-hud.az-low .az-head{animation:az-jit 1.9s steps(1) infinite}\n#az01-hud.az-low .az-panel{text-shadow:2px 0 rgba(255,70,100,.8),-2px 0 rgba(60,255,240,.8)}\n#az01-hud.az-low [data-v=pwr]{color:#ff8a65}\n#az01-hud.az-low .az-tear{animation:az-tear 1.9s steps(1) infinite}\n#az01-hud.az-low .az-lines{background:repeating-linear-gradient(0deg,rgba(255,200,190,.07) 0 1px,rgba(0,0,0,0) 1px 2px)}\n#az01-hud.az-low .az-visor{animation:az-flick 2.3s steps(1) infinite;background:radial-gradient(ellipse at 50% 50%,rgba(0,0,0,0) 48%,rgba(70,10,20,.4) 82%,rgba(50,0,10,.7) 100%)}\n@keyframes az-jit{0%,30%,48%,78%,100%{transform:none;opacity:1}32%{transform:translate(4px,-1px)}35%{transform:translate(-5px,1px);filter:hue-rotate(80deg)}38%{transform:none;opacity:.5}80%{transform:translate(-3px,0)}83%{transform:translate(3px,1px);opacity:.6}86%{transform:none}}\n#az01-hud.az-low .az-compass{animation:az-jitc 1.9s steps(1) infinite}\n@keyframes az-jitc{0%,30%,40%,78%,88%,100%{transform:translateX(-50%)}32%{transform:translateX(calc(-50% + 5px))}35%{transform:translateX(calc(-50% - 4px))}82%{transform:translateX(calc(-50% + 3px))}}\n@keyframes az-tear{0%{opacity:.9;top:18%;height:7px}12%{opacity:.9;top:63%;height:5px}24%{opacity:0}44%{opacity:1;top:37%;height:4px}56%{opacity:0}70%{opacity:1;top:78%;height:9px}84%,100%{opacity:0}}\n@keyframes az-flick{0%,90%,100%{opacity:1}92%{opacity:.4}94%{opacity:1}96%{opacity:.6}}\n/* boot overlay */\n#az01-boot{position:fixed;inset:0;z-index:46;pointer-events:none;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,rgba(8,46,54,.92),rgba(2,14,18,.97));font-family:\"Consolas\",\"DejaVu Sans Mono\",monospace,sans-serif;color:#eefcfd;opacity:1;transition:opacity .5s}\n#az01-boot.az-fade{opacity:0}\n#az01-boot .az-bx{width:min(360px,80vw);text-align:left}\n#az01-boot .az-logo{display:flex;align-items:center;gap:10px;font-size:20px;letter-spacing:4px;color:#fff;margin-bottom:10px;text-shadow:0 0 8px #2ee6d6}\n#az01-boot .az-logo i{width:30px;height:34px;background:linear-gradient(160deg,#fff,#9ff5ec 55%,#14b8c8);clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);animation:az-spin 1.2s linear infinite}\n@keyframes az-spin{from{filter:brightness(1)}50%{filter:brightness(1.6)}to{filter:brightness(1)}}\n#az01-boot .az-lns{font-size:12px;line-height:1.6;min-height:96px;color:#bff8f2}\n#az01-boot .az-lns span{color:#7dffb0}\n#az01-boot .az-pb{height:6px;border:1px solid #2ee6d6;margin-top:8px;overflow:hidden}\n#az01-boot .az-pb i{display:block;height:100%;width:0;background:linear-gradient(90deg,#14b8c8,#f4ffff);transition:width .3s}\n#az01-boot .az-big{margin-top:12px;font-size:18px;letter-spacing:5px;color:#fff;text-align:center;opacity:0;transition:opacity .25s;text-shadow:0 0 10px #2ee6d6}\n#az01-boot.az-done .az-big{opacity:1}\n#az01-boot.az-down{background:radial-gradient(ellipse at center,rgba(8,30,36,.8),rgba(2,10,12,.94))}\n/* night vision tint + toast */\n#az01-nv{position:fixed;inset:0;z-index:37;pointer-events:none;background:radial-gradient(ellipse at center,rgba(90,255,220,.07),rgba(20,120,110,.18));mix-blend-mode:screen;display:none}\n#az01-nv.az-show{display:block}\n#az01-toast{position:fixed;left:16px;top:16px;z-index:39;pointer-events:none;font-family:\"Consolas\",\"DejaVu Sans Mono\",monospace,sans-serif;font-size:11px;color:#fff;background:rgba(4,26,32,.7);border:1px solid rgba(130,255,240,.65);padding:3px 9px;display:none}\n#az01-toast.az-show{display:block}\n#az01-toast b{color:#2ee6d6}\n"

const S = {
  on: false, booting: false, power: 100, nv: false, boost: false,
  bot: null, origChat: null, wrapper: null,
  timers: [], listeners: [], raf: 0,
  hud: null, els: null, boot: null, toastTimer: null,
  errors: 0, timeScale: 1,
  lastPos: null, lastT: 0, moving: false, speed: 0, charging: 'MEASURING...', rate: 0,
  prevGround: true, lowStage: 0, lastIdleLine: 0, lastLine: 0,
  stats: { bootAt: 0, dist: 0, jumps: 0, boostJumps: 0, scans: 0, boots: 0 },
  fps: 0, frames: 0, fpsT: 0, fpsRaf: 0,
  diagTimer: null, scanMarks: [], scanUntil: 0, scanCooldown: 0,
  canvasFilter: null, lastPowerSave: 0, lastHostileWarn: 0, jumpPeak: null,
}

const safe = (fn, fallback = undefined) => {
  try { return fn() } catch (e) { S.errors++; try { console.warn('[az01] ', e) } catch {} return fallback }
}
const lsGet = (k, d = null) => safe(() => { const v = window.localStorage.getItem(k); return v === null ? d : v }, d)
const lsSet = (k, v) => safe(() => window.localStorage.setItem(k, String(v)))
const ms = (n) => n / S.timeScale
const later = (fn, n) => setTimeout(() => safe(fn), ms(n))
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

// ---------------- game helpers ----------------
const getBot = () => safe(() => (globalThis.bot && globalThis.bot.entity && globalThis.bot.entity.position) ? globalThis.bot : null, null)
const reg = (bot) => safe(() => bot.registry || globalThis.loadedData, null)

function timeInfo (bot) {
  const t = safe(() => bot.time.timeOfDay, null)
  if (typeof t !== 'number') return null
  const isNight = t >= 13000 && t < 23000
  const h = Math.floor(((t / 1000) + 6) % 24); const m = Math.floor((t % 1000) * 60 / 1000)
  const clock = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
  const phase = isNight ? 'NIGHT' : (t >= 12000 && t < 13000 ? 'DUSK' : (t >= 23000 ? 'DAWN' : 'DAY'))
  return { t, isNight, clock, phase }
}

function headingDeg (bot) {
  // mineflayer yaw: 0 = north (-Z), grows toward west. Heading: 0 N, 90 E, 180 S, 270 W
  let d = -bot.entity.yaw * 180 / Math.PI
  d = ((d % 360) + 360) % 360
  return d
}
const DIR8 = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
const dirName = (deg) => DIR8[Math.round(deg / 45) % 8]

function biomeName (bot) {
  return safe(() => {
    const p = bot.entity.position
    const b = bot.blockAt(p.floored ? p.floored() : p)
    const n = b?.biome?.displayName || b?.biome?.name
    return n && n !== 'void' ? String(n).replace(/_/g, ' ') : null
  }, null)
}

function inSunlight (bot, ti) {
  if (!ti || ti.isNight || ti.t >= 12500) return false
  if (safe(() => bot.isRaining, false)) return false
  const sky = safe(() => {
    const p = bot.entity.position
    const b = bot.blockAt(p.offset(0, 1.6, 0))
    return typeof b?.skyLight === 'number' ? b.skyLight : null
  }, null)
  return sky === null ? true : sky >= 13
}

function lifeforms (bot, radius = 24) {
  const me = bot.entity.position
  return safe(() => Object.values(bot.entities || {})
    .filter(e => e && e !== bot.entity && e.position && e.type !== 'object' && e.type !== 'orb' && e.type !== 'projectile' && e.type !== 'other' && (e.type !== 'player' || e.username !== bot.username))
    .map(e => ({ name: e.displayName || e.name || e.username || 'lifeform', hostile: e.type === 'hostile', d: e.position.distanceTo(me) }))
    .filter(e => e.d <= radius), [])
}

function targetInfo (bot) {
  const ent = safe(() => bot.entityAtCursor ? bot.entityAtCursor(6) : null, null)
  const eye = safe(() => bot.entity.position.offset(0, 1.62, 0), null)
  if (ent && eye) {
    const hostile = ent.type === 'hostile'
    return { mob: true, hostile, text: `${hostile ? 'HOSTILE' : 'LIFEFORM'}: ${ent.displayName || ent.name || ent.username || '?'} · ${ent.position.distanceTo(eye).toFixed(1)}m` }
  }
  const blk = safe(() => bot.blockAtCursor ? bot.blockAtCursor(6) : null, null)
  if (!blk || blk.name === 'air' || !eye) return null
  const d = eye.distanceTo(blk.position.offset(0.5, 0.5, 0.5))
  return { mob: false, text: `TARGET: ${blk.displayName || blk.name} · ${d.toFixed(1)}m` }
}

// ---------------- messages (local only) ----------------
const LINES_IDLE = [
  'All systems nominal.',
  'Environment scan: nothing unusual.',
  'Reminder: androids love sunlight. It charges my power cell.',
  'Optics calibrated. Looking good out there.',
  'Tip: press P for a scan pulse to find ores.',
  'Tip: press B for boost mode. Run faster, jump higher.',
  'Motor core humming at a comfortable temperature.',
]

function speakOut (text) {
  safe(() => {
    if (lsGet(LS.voice) !== 'on') return
    const synth = window.speechSynthesis
    if (!synth || typeof window.SpeechSynthesisUtterance !== 'function') return
    synth.cancel()
    const u = new window.SpeechSynthesisUtterance(String(text).slice(0, 200))
    u.rate = 1.0; u.pitch = 1.35
    synth.speak(u)
  })
}

function say (text, { speak = true } = {}) {
  safe(() => {
    S.lastLine = Date.now()
    try { console.log('[az01] ' + text) } catch {}
    if (S.on && S.els) {
      const row = document.createElement('div')
      row.innerHTML = '<b>AZ-01&gt;</b> ' + esc(text).replace(/\n/g, '<br>')
      S.els.log.appendChild(row)
      while (S.els.log.children.length > 3) S.els.log.firstChild.remove()
      later(() => row.remove(), Math.min(14000, 5000 + String(text).length * 70) * S.timeScale)
    } else toast(text)
    if (speak) speakOut(text)
  })
}

function toast (text, keep = 6000) {
  safe(() => {
    ensureCss()
    let t = document.getElementById('az01-toast')
    if (!t) { t = document.createElement('div'); t.id = 'az01-toast'; document.body.appendChild(t) }
    t.innerHTML = '<b>AZ-01&gt;</b> ' + esc(text)
    t.classList.add('az-show')
    clearTimeout(S.toastTimer)
    S.toastTimer = setTimeout(() => safe(() => t.classList.remove('az-show')), keep)
  })
}

// ---------------- HUD ----------------
function ensureCss () {
  safe(() => {
    if (document.getElementById('az01-style')) return
    const st = document.createElement('style'); st.id = 'az01-style'; st.textContent = CSS
    document.head.appendChild(st)
  })
}

function buildHud () {
  if (S.hud && document.body.contains(S.hud)) return
  ensureCss()
  safe(() => {
    const h = document.createElement('div')
    h.id = 'az01-hud'
    let strip = ''
    for (let a = -360; a <= 720; a += 15) {
      const n = ((a % 360) + 360) % 360
      const lbl = { 0: 'N', 90: 'E', 180: 'S', 270: 'W' }[n]
      strip += lbl ? `<span class="az-card">${lbl}</span>` : (n % 45 === 0 ? `<span>${DIR8[n / 45]}</span>` : '<span>·</span>')
    }
    h.innerHTML = `
<div class="az-visor"></div><div class="az-lines"></div><div class="az-sweep"></div><div class="az-tear"></div>
<div class="az-corner az-c1"></div><div class="az-corner az-c2"></div><div class="az-corner az-c3"></div><div class="az-corner az-c4"></div>
<div class="az-head"><div class="az-hex"></div><span>AZ-01</span><small>ANDROID OS ${VERSION}</small></div>
<div class="az-chips"><div class="az-chip" data-c="nv">NIGHT VISION</div><div class="az-chip" data-c="boost">BOOST</div><div class="az-chip" data-c="scan">SCAN</div><div class="az-chip az-warn" data-c="low">LOW POWER</div></div>
<div class="az-compass"><div class="az-strip">${strip}</div><div class="az-needle"></div></div>
<div class="az-deg"></div>
<div class="az-panel az-left">
  <div class="az-lbl"><span>POWER</span><b data-v="pwr">100%</b></div><div class="az-bar" data-b="pwr"><i></i></div><div class="az-sub" data-v="chg"></div>
  <div class="az-lbl"><span>INTEGRITY</span><b data-v="hp">100%</b></div><div class="az-bar" data-b="hp"><i></i></div>
  <div class="az-lbl"><span>FUEL</span><b data-v="food">100%</b></div><div class="az-bar" data-b="food"><i></i></div>
</div>
<div class="az-panel az-right">
  <div class="az-row"><span>POS</span><span data-v="pos"></span></div>
  <div class="az-row"><span>FACING</span><span data-v="face"></span></div>
  <div class="az-row"><span>BIOME</span><span data-v="biome"></span></div>
  <div class="az-row"><span>TIME</span><span data-v="time"></span></div>
  <div class="az-row" data-r="mobs"><span>LIFEFORMS</span><span data-v="mobs"></span></div>
</div>
<div class="az-reticle"></div>
<div class="az-target"></div>
<div class="az-ring"></div><div class="az-ring az-ring2"></div>
<div class="az-panel az-diag"></div>
<div class="az-log"></div>`
    document.body.appendChild(h)
    const q = (s) => h.querySelector(s)
    S.hud = h
    S.els = {
      strip: q('.az-strip'), deg: q('.az-deg'), target: q('.az-target'), log: q('.az-log'), diag: q('.az-diag'),
      rings: h.querySelectorAll('.az-ring'), mobsRow: q('[data-r="mobs"]'),
      v: Object.fromEntries(Array.from(h.querySelectorAll('[data-v]')).map(e => [e.dataset.v, e])),
      b: Object.fromEntries(Array.from(h.querySelectorAll('[data-b]')).map(e => [e.dataset.b, e])),
      c: Object.fromEntries(Array.from(h.querySelectorAll('[data-c]')).map(e => [e.dataset.c, e])),
    }
  })
}

function removeHud () {
  safe(() => { S.hud?.remove() })
  S.hud = null; S.els = null
}

const setBar = (el, pct) => safe(() => {
  el.firstElementChild.style.width = Math.max(0, Math.min(100, pct)).toFixed(0) + '%'
  el.classList.toggle('az-mid', pct < 50 && pct >= 20)
  el.classList.toggle('az-bad', pct < 20)
})

function updateHud () {
  const bot = getBot(); const E = S.els
  if (!bot || !E || !S.on) return
  safe(() => {
    const p = bot.entity.position
    const pw = Math.round(S.power)
    E.v.pwr.textContent = pw + '%'; setBar(E.b.pwr, S.power)
    E.v.chg.textContent = S.charging
    const hp = typeof bot.health === 'number' ? Math.round(bot.health / 20 * 100) : null
    const food = typeof bot.food === 'number' ? Math.round(bot.food / 20 * 100) : null
    E.v.hp.textContent = hp === null ? '--' : hp + '%'; setBar(E.b.hp, hp ?? 100)
    E.v.food.textContent = food === null ? '--' : food + '%'; setBar(E.b.food, food ?? 100)
    E.v.pos.textContent = `${Math.floor(p.x)} ${Math.floor(p.y)} ${Math.floor(p.z)}`
    const hd = headingDeg(bot)
    E.v.face.textContent = `${dirName(hd)} ${Math.round(hd)}°`
    E.v.biome.textContent = biomeName(bot) || 'unknown'
    const ti = timeInfo(bot)
    E.v.time.textContent = ti ? `${ti.clock} ${ti.phase}` : '--'
    const lf = lifeforms(bot)
    const hostile = lf.filter(e => e.hostile).length
    E.v.mobs.textContent = `${lf.length}${hostile ? ` · ${hostile} HOSTILE` : ''}`
    E.mobsRow.classList.toggle('az-alert', hostile > 0)
    // compass strip: 15 degrees per 28 px mark; strip starts at -360
    const w = E.strip.parentNode.clientWidth
    const px = ((hd + 360) / 15) * 28 + 14
    E.strip.style.transform = `translateX(${(w / 2 - px).toFixed(1)}px)`
    E.deg.textContent = `${Math.round(hd)}° ${dirName(hd)}`
    const tg = targetInfo(bot)
    if (tg) { E.target.textContent = tg.text; E.target.classList.add('az-show'); E.target.classList.toggle('az-mob', !!tg.hostile) } else E.target.classList.remove('az-show')
    E.c.nv.classList.toggle('az-show', S.nv)
    E.c.boost.classList.toggle('az-show', S.boost)
    E.c.scan.classList.toggle('az-show', Date.now() < S.scanUntil)
    E.c.low.classList.toggle('az-show', S.power < 20)
    S.hud.classList.toggle('az-low', S.power < 20)
    if (hostile && Date.now() - S.lastHostileWarn > 60000) { S.lastHostileWarn = Date.now(); say('Lifeform alert: a hostile mob is nearby. Stay alert.') }
  })
}

// ---------------- power model ----------------
// per second: moving -0.3, standing still +0.5, sunlight (day + open sky) +0.8,
// night vision -0.3, boost mode -1.0 (+ -0.8 more while moving), boosted jump -1.5 each, scan pulse -4
function powerTick (dt) {
  const bot = getBot()
  if (!bot || !S.on || S.booting) return
  const p = bot.entity.position
  let moved = 0
  if (S.lastPos) moved = Math.hypot(p.x - S.lastPos.x, p.z - S.lastPos.z)
  S.lastPos = { x: p.x, y: p.y, z: p.z }
  if (moved < 50) S.stats.dist += moved
  const spd = dt > 0 ? moved / dt : 0
  S.speed = S.speed * 0.5 + spd * 0.5
  S.moving = spd > 0.6
  const ti = timeInfo(bot)
  const sun = inSunlight(bot, ti)
  let r = 0; const why = []
  if (S.moving) r -= 0.3; else { r += 0.5; why.push('resting') }
  if (sun) { r += 0.8; why.push('sunlight') }
  if (S.nv) r -= 0.3
  if (S.boost) r -= 1.0 + (S.moving ? 0.8 : 0)
  S.rate = r
  S.power = Math.max(0, Math.min(100, S.power + r * dt))
  S.charging = r > 0.05 ? `CHARGING +${r.toFixed(1)}%/s (${why.join(' + ')})` : (r < -0.05 ? `DRAINING ${r.toFixed(1)}%/s` : 'STEADY')
  powerEvents()
  if (Date.now() - S.lastPowerSave > 5000) { S.lastPowerSave = Date.now(); lsSet(LS.power, S.power.toFixed(1)) }
}

function powerEvents () {
  const p = S.power
  if (p <= 20 && S.lowStage < 1) { S.lowStage = 1; say('Power at 20%. Seek sunlight.') }
  if (p <= 10 && S.lowStage < 2) { S.lowStage = 2; say('Power critical. Non-essential systems going quiet.') }
  if (p <= 5 && S.lowStage < 3) {
    S.lowStage = 3
    const off = []
    if (S.boost) { S.boost = false; off.push('boost') }
    if (S.nv) { setNightVision(false, true); off.push('night vision') }
    say(off.length ? `Power almost empty. Turned off ${off.join(' and ')} to save energy.` : 'Power almost empty. Rest in the sun to recharge.')
  }
  if (p >= 50 && S.lowStage > 0) { S.lowStage = 0; say('Power restored to 50%. All systems green.') }
}

// ---------------- abilities ----------------
function setNightVision (on, quiet = false) {
  if (on && S.power <= 5) { if (!quiet) say('Not enough power for night vision. Find some sunlight.'); return }
  S.nv = !!on
  safe(() => {
    const cv = safe(() => globalThis.world?.renderer?.domElement, null) || document.getElementById('viewer-canvas') || document.querySelector('canvas')
    let tint = document.getElementById('az01-nv')
    if (!tint) { tint = document.createElement('div'); tint.id = 'az01-nv'; document.body.appendChild(tint) }
    tint.classList.toggle('az-show', S.nv)
    if (cv) {
      if (S.canvasFilter === null) S.canvasFilter = cv.style.filter || ''
      if (S.nv) {
        const ti = timeInfo(getBot())
        const k = !ti ? 1.8 : (ti.isNight ? 2.3 : (ti.phase === 'DAY' ? 1.25 : 1.7))
        cv.style.filter = `brightness(${k}) contrast(1.1) saturate(0.8)`
      } else { cv.style.filter = S.canvasFilter; S.canvasFilter = null }
    }
  })
  if (!quiet) say(S.nv ? 'Night vision ON. Optics brightened.' : 'Night vision OFF.')
}

function refreshNightVision () { if (S.nv) safe(() => setNightVision(true, true)) }

function setBoost (on) {
  if (on && S.power <= 5) { say('Not enough power for boost. Rest in the sun first.'); return }
  S.boost = !!on
  say(S.boost ? 'Boost mode ON. Faster running, higher jumps. Uses extra power.' : 'Boost mode OFF. Saving power.')
}

// physics: runs every game tick (20 per second). Only touches YOUR player's velocity, on this computer.
function onPhysics () {
  const bot = S.bot
  if (!bot || !bot.entity) return
  const e = bot.entity
  const ground = !!e.onGround
  if (S.on && !S.booting) {
    const flying = safe(() => !!(bot.physicsEngineCtx?.state?.flying ?? e.flying), false)
    // jump: the tick we leave the ground with an upward push
    if (S.prevGround && !ground && e.velocity.y > 0.2 && !flying) {
      S.stats.jumps++
      if (S.boost && S.power > 0) { e.velocity.y = 0.6; S.stats.boostJumps++; S.power = Math.max(0, S.power - 1.5) }
      S.jumpPeak = { y0: S.groundY ?? e.position.y, max: e.position.y }
    }
    if (S.jumpPeak) { S.jumpPeak.max = Math.max(S.jumpPeak.max, e.position.y); if (ground) { S.lastJumpHeight = +(S.jumpPeak.max - S.jumpPeak.y0).toFixed(2); S.jumpPeak = null } }
    // speed boost: push along the way you are already moving
    if (S.boost && S.power > 0 && !flying) {
      const cs = bot.controlState || {}
      if (cs.forward || cs.back || cs.left || cs.right) {
        const vx = e.velocity.x; const vz = e.velocity.z; const v = Math.hypot(vx, vz)
        if (v > 0.01 && v < 0.55) { const a = ground ? 0.05 : 0.008; e.velocity.x += vx / v * a; e.velocity.z += vz / v * a }
      }
    }
  }
  if (ground) S.groundY = e.position.y
  S.prevGround = ground
}

// ----- scan pulse: rings on the visor + glowing boxes on ores in the 3D world -----
const ORE_COLORS = [
  [/diamond/, 0x6ff7ff, 'Diamond'], [/emerald/, 0x4dff7a, 'Emerald'], [/gold/, 0xffd84a, 'Gold'], [/iron/, 0xf2c6a0, 'Iron'],
  [/copper/, 0xff9a55, 'Copper'], [/redstone/, 0xff4a5a, 'Redstone'], [/lapis/, 0x4a7dff, 'Lapis'], [/coal/, 0xdedede, 'Coal'],
  [/quartz/, 0xffffff, 'Quartz'], [/amethyst/, 0xc58aff, 'Amethyst'], [/ancient_debris/, 0xb07a5a, 'Ancient debris'],
  [/chest/, 0xffb84a, 'Chest'], [/(_log|_stem)$/, 0x9cff9c, 'Wood'],
]
const SCAN_NAMES = [
  'diamond_ore', 'deepslate_diamond_ore', 'emerald_ore', 'deepslate_emerald_ore', 'gold_ore', 'deepslate_gold_ore', 'nether_gold_ore',
  'iron_ore', 'deepslate_iron_ore', 'copper_ore', 'deepslate_copper_ore', 'redstone_ore', 'deepslate_redstone_ore', 'lit_redstone_ore',
  'lapis_ore', 'deepslate_lapis_ore', 'coal_ore', 'deepslate_coal_ore', 'nether_quartz_ore', 'quartz_ore', 'amethyst_block', 'ancient_debris', 'chest',
]
const LOG_NAMES = ['oak_log', 'birch_log', 'spruce_log', 'jungle_log', 'acacia_log', 'dark_oak_log', 'mangrove_log', 'cherry_log']

function three () {
  return safe(() => {
    const T = globalThis.THREE
    if (!T || typeof T.Mesh !== 'function') return null
    const cands = [globalThis.world, globalThis.viewer?.world]
    const wr = cands.find(w => w && w.scene && w.scene.isScene && w.camera && w.camera.isCamera)
    return wr ? { T, wr } : null
  }, null)
}

// the client renders camera-relative: keep marks in world coords and convert every frame
function sceneOffset (t) {
  return safe(() => {
    const sp = new t.T.Vector3(); t.wr.camera.getWorldPosition(sp)
    const b = S.bot?.entity?.position
    const c = t.wr.getCameraPosition?.()
    const cw = (c && typeof c.x === 'number' && (!b || Math.abs(c.x - b.x) + Math.abs(c.y - b.y) + Math.abs(c.z - b.z) < 12)) ? c : (b ? { x: b.x, y: b.y + 1.62, z: b.z } : null)
    return cw ? { x: cw.x - sp.x, y: cw.y - sp.y, z: cw.z - sp.z } : { x: 0, y: 0, z: 0 }
  }, { x: 0, y: 0, z: 0 })
}

function clearScanMarks () {
  safe(() => {
    for (const m of S.scanMarks) { m.obj.removeFromParent?.(); m.obj.traverse(o => safe(() => { o.geometry?.dispose(); o.material?.dispose() })) }
  })
  S.scanMarks = []
}

function scanLoop () {
  S.raf = 0
  if (!S.scanMarks.length) return
  const t = three()
  const now = Date.now()
  if (!t || now > S.scanUntil || !S.on) { clearScanMarks(); return }
  safe(() => {
    const off = sceneOffset(t)
    const left = (S.scanUntil - now) / 1000
    const fade = Math.min(1, left / 2)
    const pulse = 0.75 + 0.25 * Math.sin(now / 180)
    for (const m of S.scanMarks) {
      m.obj.position.set(m.x + 0.5 - off.x, m.y + 0.5 - off.y, m.z + 0.5 - off.z)
      m.fill.material.opacity = 0.32 * fade * pulse
      m.edge.material.opacity = 0.95 * fade
    }
  })
  S.raf = requestAnimationFrame(scanLoop)
}

function scanPulse () {
  const bot = getBot()
  if (!bot) return 'Join a world first.'
  if (!S.on) return 'AZ-01 is offline. Say "android on" or press K.'
  if (Date.now() < S.scanCooldown) return 'Scanner recharging. Try again in a moment.'
  if (S.power < 4) return 'Not enough power to scan. Seek sunlight.'
  S.scanCooldown = Date.now() + 3000
  S.power = Math.max(0, S.power - 4)
  S.stats.scans++
  safe(() => { for (const r of S.els.rings) { r.classList.remove('az-go'); void r.offsetWidth; r.classList.add('az-go') } })
  const R = reg(bot)
  const byName = safe(() => R.blocksByName, null)
  if (!byName || typeof bot.findBlocks !== 'function') return 'Scan pulse sent, but my scanner cannot read blocks in this world.'
  const oreIds = SCAN_NAMES.map(n => byName[n]?.id).filter(id => typeof id === 'number')
  const logIds = LOG_NAMES.map(n => byName[n]?.id).filter(id => typeof id === 'number')
  const me = bot.entity.position
  const found = safe(() => bot.findBlocks({ matching: oreIds, maxDistance: SCAN_RADIUS, count: 60 }), []) || []
  let logs = []
  if (found.length < 6) logs = safe(() => bot.findBlocks({ matching: logIds, maxDistance: SCAN_RADIUS, count: 8 }), []) || []
  const all = found.concat(logs).map(p => ({ p, b: safe(() => bot.blockAt(p), null) })).filter(x => x.b)
  // keep the 40 closest so the GPU stays happy
  all.sort((a, b) => a.p.distanceTo(me) - b.p.distanceTo(me))
  const pick = all.slice(0, 40)
  const groups = {}
  for (const x of pick) {
    const c = ORE_COLORS.find(([re]) => re.test(x.b.name)) || [null, 0xffffff, x.b.displayName || x.b.name]
    const g = groups[c[2]] ??= { n: 0, d: Infinity, color: c[1] }
    g.n++; g.d = Math.min(g.d, x.p.distanceTo(me)); x.color = c[1]
  }
  // 3D highlight boxes
  clearScanMarks()
  const t = three()
  if (t && pick.length) {
    safe(() => {
      const { T, wr } = t
      const geo = new T.BoxGeometry(1.04, 1.04, 1.04)
      for (const x of pick) {
        const obj = new T.Group()
        const fill = new T.Mesh(geo.clone(), new T.MeshBasicMaterial({ color: x.color, transparent: true, opacity: 0.3, depthTest: false, depthWrite: false }))
        const edge = new T.LineSegments(new T.EdgesGeometry(geo), new T.LineBasicMaterial({ color: x.color, transparent: true, opacity: 0.95, depthTest: false }))
        fill.renderOrder = 998; edge.renderOrder = 999
        obj.add(fill, edge); obj.name = 'az01-scan'
        obj.traverse(o => { o.frustumCulled = false })
        wr.scene.add(obj)
        S.scanMarks.push({ obj, fill, edge, x: x.p.x, y: x.p.y, z: x.p.z })
      }
      geo.dispose()
    })
  }
  S.scanUntil = Date.now() + ms(12000)
  if (S.scanMarks.length && !S.raf) S.raf = requestAnimationFrame(scanLoop)
  const parts = Object.entries(groups).sort((a, b) => a[1].d - b[1].d).slice(0, 6).map(([n, g]) => `${n} x${g.n} (${Math.round(g.d)}m)`)
  if (!parts.length) return `Scan pulse (${SCAN_RADIUS}m): no ores nearby. Try digging deeper.`
  return `Scan pulse (${SCAN_RADIUS}m): ${parts.join(', ')}.${S.scanMarks.length ? ' Highlighted for 12 s.' : ''}`
}

// ----- diagnostics -----
function fpsLoop () {
  S.frames++
  const now = performance.now()
  if (now - S.fpsT >= 1000) { S.fps = Math.round(S.frames * 1000 / (now - S.fpsT)); S.frames = 0; S.fpsT = now }
  S.fpsRaf = S.on ? requestAnimationFrame(fpsLoop) : 0
}

function diagData () {
  const bot = getBot()
  const up = S.stats.bootAt ? Math.round((Date.now() - S.stats.bootAt) / 1000) : 0
  const lf = bot ? lifeforms(bot) : []
  return {
    version: VERSION, online: S.on, uptime_s: up, power: +S.power.toFixed(1), rate: +S.rate.toFixed(2), charging: S.charging,
    integrity: bot && typeof bot.health === 'number' ? Math.round(bot.health / 20 * 100) : null,
    fuel: bot && typeof bot.food === 'number' ? Math.round(bot.food / 20 * 100) : null,
    nightVision: S.nv, boost: S.boost, distance_m: Math.round(S.stats.dist), jumps: S.stats.jumps, boostJumps: S.stats.boostJumps,
    scans: S.stats.scans, lifeforms: lf.length, hostile: lf.filter(e => e.hostile).length, fps: S.fps, errors: S.errors, voice: lsGet(LS.voice) === 'on',
  }
}

function diagnostics () {
  if (!S.on) return 'AZ-01 is offline. Say "android on" or press K, then ask again.'
  const d = diagData()
  const warn = []
  if (d.power < 20) warn.push('low power')
  if (d.integrity !== null && d.integrity < 40) warn.push('low integrity')
  if (d.fuel !== null && d.fuel < 35) warn.push('low fuel')
  const mm = Math.floor(d.uptime_s / 60); const ss = d.uptime_s % 60
  safe(() => {
    const E = S.els
    E.diag.innerHTML = `<h4>AZ-01 DIAGNOSTICS</h4>
<div class="az-row"><span>FIRMWARE</span><span>${VERSION} · uptime ${mm}m ${ss}s</span></div>
<div class="az-row"><span>POWER</span><span>${Math.round(d.power)}% · ${d.rate >= 0 ? '+' : ''}${d.rate.toFixed(1)}%/s</span></div>
<div class="az-row"><span>INTEGRITY</span><span>${d.integrity ?? '--'}%</span></div>
<div class="az-row"><span>FUEL</span><span>${d.fuel ?? '--'}%</span></div>
<div class="az-row"><span>OPTICS</span><span>night vision ${d.nightVision ? 'ON' : 'off'}</span></div>
<div class="az-row"><span>MOTORS</span><span>boost ${d.boost ? 'ON' : 'off'} · ${d.jumps} jumps</span></div>
<div class="az-row"><span>ODOMETER</span><span>${d.distance_m} m walked</span></div>
<div class="az-row"><span>SCANNER</span><span>${d.scans} pulses</span></div>
<div class="az-row"><span>LIFEFORMS</span><span>${d.lifeforms} nearby · ${d.hostile} hostile</span></div>
<div class="az-row"><span>FRAME RATE</span><span>${d.fps || '--'} fps · errors ${d.errors}</span></div>
<div class="az-row"><span>STATUS</span><span class="${warn.length ? 'az-bad' : 'az-ok'}">${warn.length ? 'CHECK: ' + warn.join(', ') : 'ALL SYSTEMS NOMINAL'}</span></div>`
    E.diag.classList.add('az-show')
    clearTimeout(S.diagTimer)
    S.diagTimer = setTimeout(() => safe(() => E.diag.classList.remove('az-show')), ms(12000))
  })
  return warn.length ? `Diagnostics done. Check: ${warn.join(', ')}.` : 'Diagnostics done. All systems nominal.'
}

// ---------------- boot / shutdown ----------------
function boot () {
  const bot = getBot()
  if (!bot) { toast('Join a world first, then say "android on" or press K.'); return 'Join a world first.' }
  if (S.on || S.booting) return S.booting ? 'Already booting...' : 'AZ-01 is already online.'
  S.booting = true
  const token = S.bootToken = (S.bootToken || 0) + 1
  const mine = () => S.booting && S.bootToken === token
  lsSet(LS.on, 'on')
  ensureCss()
  safe(() => {
    document.getElementById('az01-boot')?.remove()
    const o = document.createElement('div')
    o.id = 'az01-boot'
    o.innerHTML = `<div class="az-bx"><div class="az-logo"><i></i>AZ-01 BOOTING...</div><div class="az-lns"></div><div class="az-pb"><i></i></div><div class="az-big">SYSTEMS ONLINE</div></div>`
    document.body.appendChild(o)
    S.boot = o
  })
  const lines = [
    ['OPTICS ARRAY', 'OK'], ['MOTOR CORE', 'OK'], ['POWER CELL', Math.round(S.power) + '%'], ['FUEL + INTEGRITY SENSORS', 'OK'], ['SCANNER', 'READY'],
  ]
  const lns = S.boot?.querySelector('.az-lns'); const pb = S.boot?.querySelector('.az-pb i')
  lines.forEach(([a, b], i) => later(() => {
    if (!mine()) return
    lns.insertAdjacentHTML('beforeend', `<div>&gt; ${a} ... <span>${b}</span></div>`)
    pb.style.width = ((i + 1) / lines.length * 100) + '%'
  }, 300 + i * 380))
  later(() => { S.boot?.classList.add('az-done') }, 300 + lines.length * 380 + 150)
  later(() => {
    if (!mine()) return
    S.booting = false; S.on = true
    S.stats.bootAt = Date.now(); S.stats.boots++
    S.lastPos = null; S.lastT = performance.now()
    buildHud()
    void S.hud?.offsetWidth
    S.hud?.classList.add('az-on')
    S.fpsT = performance.now(); S.frames = 0
    if (!S.fpsRaf) S.fpsRaf = requestAnimationFrame(fpsLoop)
    updateHud()
    S.boot?.classList.add('az-fade')
    later(() => { S.boot?.remove(); S.boot = null }, 600)
    say('AZ-01 online. Hello, Azrael! Say "android help" for commands.')
  }, 300 + lines.length * 380 + 1300)
  return 'AZ-01 booting...'
}

function shutdown (quiet = false) {
  if (!S.on && !S.booting) return 'AZ-01 is already offline.'
  lsSet(LS.on, 'off')
  lsSet(LS.power, S.power.toFixed(1))
  S.on = false; S.booting = false; S.bootToken = (S.bootToken || 0) + 1
  if (S.nv) setNightVision(false, true)
  S.boost = false
  clearScanMarks()
  safe(() => { cancelAnimationFrame(S.raf); S.raf = 0; cancelAnimationFrame(S.fpsRaf); S.fpsRaf = 0 })
  safe(() => document.getElementById('az01-boot')?.remove())
  S.boot = null
  safe(() => { S.hud?.classList.remove('az-on') })
  const h = S.hud
  setTimeout(() => safe(() => { if (!S.on && S.hud === h) removeHud() }), 500)
  if (!quiet) toast('AZ-01 powering down. Press K or say "android on" to boot.', 5000)
  return 'Powering down.'
}

// ---------------- commands ----------------
const HELP = [
  `${NAME} ${VERSION} commands (chat):`,
  'android on / boot android / android off',
  'android scan - scan pulse for ores (P)',
  'android night - night vision on/off (N)',
  'android boost - run faster + jump higher (B)',
  'android diagnostics - system report (O)',
  'android status - power and mode',
  'android voice on / off - talk out loud',
  'Keys: K on/off, N night, B boost, P scan, O diagnostics',
].join('\n')

function status () {
  if (!S.on) return `AZ-01 offline. Power ${Math.round(S.power)}%. Press K to boot.`
  const how = S.charging && S.charging !== 'MEASURING...' ? ` (${S.charging.toLowerCase()})` : ''
  return `Power ${Math.round(S.power)}%${how}. Night vision ${S.nv ? 'on' : 'off'}, boost ${S.boost ? 'on' : 'off'}.`
}

function command (raw) {
  const t = String(raw || '').trim().toLowerCase().replace(/[.!?]+$/, '')
  if (/^boot( up)? android$|^android (on|boot|start|wake( up)?|power on)$/.test(t)) return boot()
  if (/^android (off|shutdown|shut down|sleep|power off)$/.test(t)) return shutdown(true)
  if (/^(android )?diag(nostics?)?$/.test(t)) return diagnostics()
  if (/^android( help| commands)?$/.test(t)) return HELP
  if (/^android voice on$/.test(t)) { lsSet(LS.voice, 'on'); return 'Voice on. I will talk out loud.' }
  if (/^android voice off$/.test(t)) { lsSet(LS.voice, 'off'); safe(() => window.speechSynthesis?.cancel()); return 'Voice off. Text only.' }
  if (/^android (status|power|battery)$/.test(t)) return status()
  if (!S.on) return 'AZ-01 is offline. Say "android on" or press K.'
  if (/^android (scan|pulse|scan pulse)$/.test(t)) return scanPulse()
  if (/^android (night( vision)?|nv)( on| off)?$/.test(t)) { const m = t.match(/ (on|off)$/); setNightVision(m ? m[1] === 'on' : !S.nv); return '' }
  if (/^android (boost|speed|jump)( on| off)?$/.test(t)) { const m = t.match(/ (on|off)$/); setBoost(m ? m[1] === 'on' : !S.boost); return '' }
  if (/^android (hi|hello|hey)$/.test(t)) return 'Hello! AZ-01 at your service.'
  return 'Unknown command. Say "android help".'
}

function run (raw) {
  safe(() => { const r = command(raw); if (r) say(r) })
}

const isOurs = (msg) => typeof msg === 'string' && /^\s*(android\b|boot( up)? android\s*[.!]*\s*$|diag(nostics?)?\s*[.!?]*\s*$)/i.test(msg)

// ---------------- hotkeys ----------------
const isTyping = (el) => !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)
function onKey (e) {
  safe(() => {
    if (e.repeat || e.ctrlKey || e.altKey || e.metaKey) return
    const c = e.code
    if (![KEYS.toggle, KEYS.night, KEYS.boost, KEYS.scan, KEYS.diag].includes(c)) return
    if (isTyping(document.activeElement) || isTyping(e.target)) return
    if (safe(() => globalThis.activeModalStack?.length ?? 0, 0) > 0) return
    if (!getBot()) return
    if (c !== KEYS.toggle && !S.on) return
    e.preventDefault(); e.stopImmediatePropagation()
    if (c === KEYS.toggle) {
      if (S.on || S.booting) shutdown(); else boot()
    } else if (c === KEYS.night) {
      setNightVision(!S.nv)
    } else if (c === KEYS.boost) {
      setBoost(!S.boost)
    } else if (c === KEYS.scan) {
      say(scanPulse())
    } else if (c === KEYS.diag) {
      if (S.els?.diag.classList.contains('az-show')) S.els.diag.classList.remove('az-show'); else say(diagnostics())
    }
  })
}

// ---------------- bot hook ----------------
function hookBot (bot) {
  if (!bot || S.bot === bot) return
  unhookBot()
  S.bot = bot
  S.prevGround = true
  safe(() => {
    if (typeof bot.chat !== 'function') return
    const orig = bot.chat
    S.origChat = orig
    const wrapped = function (message, ...rest) {
      try { if (S.wrapper === wrapped && isOurs(message)) { run(message); return } } catch {}
      return orig.call(this, message, ...rest)
    }
    wrapped.__az01 = true
    S.wrapper = wrapped
    bot.chat = wrapped
  })
  safe(() => {
    const onPhys = () => safe(onPhysics)
    const onEnd = () => safe(() => { if (S.bot === bot) { const was = S.on; shutdown(true); if (was) lsSet(LS.on, 'on'); unhookBot() } })
    const onHealth = () => safe(() => {
      if (!S.on) return
      if (typeof bot.health === 'number' && bot.health > 0 && bot.health <= 6 && Date.now() - (S.lastHpWarn || 0) > 30000) { S.lastHpWarn = Date.now(); say('Integrity low. Find a safe spot and eat something.') }
      if (typeof bot.food === 'number' && bot.food <= 6 && Date.now() - (S.lastFoodWarn || 0) > 60000) { S.lastFoodWarn = Date.now(); say('Fuel low. Eat something to refuel.') }
    })
    bot.on('physicsTick', onPhys); bot.on('end', onEnd); bot.on('health', onHealth)
    S.listeners.push(() => safe(() => { bot.removeListener('physicsTick', onPhys); bot.removeListener('end', onEnd); bot.removeListener('health', onHealth) }))
  })
}

function unhookBot () {
  for (const off of S.listeners.splice(0)) off()
  safe(() => {
    const b = S.bot
    if (b && S.wrapper) {
      if (b.chat === S.wrapper) b.chat = S.origChat
      // if another mod wrapped on top of us, our wrapper stays in the chain but just passes messages through
    }
  })
  S.wrapper = null; S.bot = null; S.origChat = null
}

// ---------------- main loop (every 250 ms) ----------------
let lastSlow = 0
function tick () {
  safe(() => {
    const bot = getBot()
    if (!bot) return
    if (S.bot !== bot) {
      hookBot(bot)
      if (lsGet(LS.on) === 'on') later(boot, 1500)
      else if (lsGet(LS.hinted) !== 'yes') { lsSet(LS.hinted, 'yes'); toast('ANDROID OS installed! Press K or type "android on" in chat.', 9000) }
    }
    const now = performance.now()
    const dt = S.lastT ? Math.min(2, (now - S.lastT) / 1000) : 0
    S.lastT = now
    if (!S.on || document.hidden) return
    powerTick(dt * S.timeScale)
    updateHud()
    if (now - lastSlow > 5000) {
      lastSlow = now
      refreshNightVision()
      // idle voice lines: every ~90 s when nothing else was said
      if (Date.now() - S.lastLine > 90000 && Date.now() - S.lastIdleLine > 90000) {
        S.lastIdleLine = Date.now()
        const ti = timeInfo(bot)
        let line = LINES_IDLE[Math.floor(Math.random() * LINES_IDLE.length)]
        if (S.power < 20) line = `Power at ${Math.round(S.power)}%. Seek sunlight.`
        else if (ti?.isNight && !S.nv) line = 'Night detected. Press N for night vision.'
        say(line)
      }
    }
  })
}

// ---------------- mod entry ----------------
export default (mod) => {
  try {
    ensureCss()
    const saved = parseFloat(lsGet(LS.power, '100'))
    S.power = isFinite(saved) ? Math.max(0, Math.min(100, saved)) : 100
    if (S.power < 15) S.power = 15 // fresh start each session: never boot totally empty
    window.addEventListener('keydown', onKey, true)
    S.timers.push(setInterval(tick, HUD_MS))
    tick()
    globalThis.azraelAndroid = {
      version: VERSION,
      name: NAME,
      run: (t) => run(t),
      command: (t) => command(t),
      on: () => boot(),
      off: () => shutdown(),
      state: () => ({ on: S.on, booting: S.booting, power: +S.power.toFixed(2), rate: S.rate, nv: S.nv, boost: S.boost, scanMarks: S.scanMarks.length, lastJumpHeight: S.lastJumpHeight ?? null, hud: !!document.querySelector('#az01-hud.az-on'), low: !!document.querySelector('#az01-hud.az-low') }),
      diagnostics: () => diagData(),
      errors: () => S.errors,
      setPower: (n) => { S.power = Math.max(0, Math.min(100, +n || 0)); if (S.power > 20) S.lowStage = 0 },
      setTimeScale: (k) => { S.timeScale = Math.max(0.05, Math.min(1, +k || 1)) },
    }
  } catch (e) {
    try { console.warn('[az01] failed to start', e) } catch {}
  }
}

// called by the Mods screen when the mod is disabled
export const deactivate = () => {
  safe(() => {
    window.removeEventListener('keydown', onKey, true)
    for (const t of S.timers.splice(0)) clearInterval(t)
    const was = S.on
    shutdown(true)
    if (was) lsSet(LS.on, 'on')
    removeHud()
    unhookBot()
    for (const id of ['az01-style', 'az01-nv', 'az01-toast', 'az01-boot']) document.getElementById(id)?.remove()
    delete globalThis.azraelAndroid
  })
}
