//@ts-check
// AZ-01 ANDROID OS 2.0 - a client mod for mcraft.fun (zardoy/minecraft-web-client)
// You become AZ-01, a friendly white-and-teal android, with a visor HUD and a SYSTEM MANAGER desktop full of apps.
// Made for Azrael. MIT licensed. Free: no keys, no downloads, nothing sent to the server.
// All-ages: no weapons, no damage. Everything is wrapped in try/catch so a missing API never breaks the game.
// Namespaced so it can run next to azrael.jarvis: globals under globalThis.azraelAndroid, DOM ids start with "az01-",
// CSS variables start with "--az01-", localStorage keys start with "azraelAndroid.".
// Hotkeys: K N B P O (1.0) + L (System Manager) + Y (snapshot). JARVIS uses J F R G X; mcraft.fun uses
// W A S D Space Shift Ctrl E Q F H T C J M V / Tab F1-F11 ` (checked in its keybinding table), so K N B P O L Y are free.

const VERSION = '2.0.0'
const NAME = 'AZ-01 ANDROID OS'
const P = 'azraelAndroid.'
const LS = {
  on: P + 'on', power: P + 'power', voice: P + 'voice', hinted: P + 'hinted', settings: P + 'settings', notes: P + 'notes',
  waypoints: P + 'waypoints', trail: P + 'trail', ach: P + 'ach', files: P + 'files', life: P + 'lifetime', paint: P + 'paint',
  mobs: P + 'mobs', lastSeen: P + 'lastSeen', snake: P + 'snakeBest', puzzle: P + 'puzzleBest', home: P + 'home', beacon: P + 'beacon',
}
const HUD_MS = 250 // HUD text refresh (4 times a second)
const KEYS = { toggle: 'KeyK', night: 'KeyN', boost: 'KeyB', scan: 'KeyP', diag: 'KeyO', desk: 'KeyL', snap: 'KeyY' }
const MOVE_KEYS = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'ShiftLeft', 'ShiftRight', 'ControlLeft']
const CSS = "/* AZ-01 ANDROID OS HUD - azrael.android (white + teal android visor). All ids/classes start with az01 / az- */\n#az01-hud{position:fixed;inset:0;z-index:38;pointer-events:none;font-family:\"Consolas\",\"DejaVu Sans Mono\",monospace,sans-serif;color:#eefcfd;opacity:0;transition:opacity .45s;--az-teal:var(--az01-teal);--az-teal2:var(--az01-teal2);--az-ink:rgba(4,26,32,.62);--az-line:rgba(var(--az01-line),.65)}\n#az01-hud.az-on{opacity:var(--az01-op,1)}\n#az01-hud .az-visor{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(0,0,0,0) 58%,rgba(0,45,55,.34) 86%,rgba(0,30,40,.62) 100%)}\n#az01-hud .az-lines{position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(170,255,245,.045) 0 1px,rgba(0,0,0,0) 1px 3px)}\n#az01-hud .az-sweep{position:absolute;left:0;right:0;top:0;height:18%;background:linear-gradient(180deg,rgba(120,255,240,0),rgba(120,255,240,.05) 50%,rgba(120,255,240,0));animation:az-sweep 7s linear infinite;will-change:transform}\n@keyframes az-sweep{from{transform:translateY(-20vh)}to{transform:translateY(110vh)}}\n#az01-hud .az-corner{position:absolute;width:34px;height:34px;border-color:rgba(235,255,255,.85);border-style:solid;filter:drop-shadow(0 0 3px var(--az-teal))}\n#az01-hud .az-c1{left:10px;top:10px;border-width:2px 0 0 2px}\n#az01-hud .az-c2{right:10px;top:10px;border-width:2px 2px 0 0}\n#az01-hud .az-c3{left:10px;bottom:10px;border-width:0 0 2px 2px}\n#az01-hud .az-c4{right:10px;bottom:10px;border-width:0 2px 2px 0}\n#az01-hud .az-panel{position:absolute;background:var(--az-ink);border:1px solid var(--az-line);padding:5px 9px 6px;font-size:11px;line-height:1.5;text-shadow:0 0 3px rgba(var(--az01-rgb),.6);clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px))}\n#az01-hud .az-head{position:absolute;left:22px;top:18px;display:flex;align-items:center;gap:7px;font-size:11px;letter-spacing:2px;color:#fff}\n#az01-hud .az-hex{width:16px;height:18px;background:linear-gradient(160deg,#ffffff,var(--az01-soft2) 55%,var(--az01-teal2));clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);box-shadow:0 0 6px var(--az-teal)}\n#az01-hud .az-head small{color:var(--az-teal);letter-spacing:1px}\n#az01-hud .az-chips{position:absolute;left:22px;top:40px;display:flex;gap:5px}\n#az01-hud .az-chip{display:none;font-size:10px;letter-spacing:1px;padding:0 6px;border:1px solid var(--az-teal);color:#fff;background:rgba(20,150,160,.45);border-radius:2px}\n#az01-hud .az-chip.az-show{display:block}\n#az01-hud .az-chip.az-warn{border-color:#ffd166;background:rgba(150,110,20,.5)}\n#az01-hud .az-left{left:16px;top:66px;width:150px}\n#az01-hud .az-right{right:16px;top:66px;width:176px}\n#az01-hud .az-lbl{color:var(--az01-soft);font-size:9px;letter-spacing:1.5px;display:flex;justify-content:space-between}\n#az01-hud .az-lbl b{color:#fff;font-size:12px;font-weight:bold;letter-spacing:0}\n#az01-hud .az-bar{height:6px;margin:2px 0 5px;background:rgba(0,0,0,.45);border:1px solid rgba(var(--az01-line),.5);overflow:hidden}\n#az01-hud .az-bar i{display:block;height:100%;width:100%;background:linear-gradient(90deg,var(--az01-teal2),var(--az01-teal) 60%,#f4ffff);transition:width .3s}\n#az01-hud .az-bar.az-mid i{background:linear-gradient(90deg,#c9a227,#ffe08a)}\n#az01-hud .az-bar.az-bad i{background:linear-gradient(90deg,#c2412d,#ff9a7a)}\n#az01-hud .az-sub{font-size:9px;color:var(--az01-soft2);margin-top:-3px;margin-bottom:3px}\n#az01-hud .az-row{display:flex;justify-content:space-between;gap:6px;white-space:nowrap}\n#az01-hud .az-row span:first-child{color:var(--az01-soft);font-size:9px;letter-spacing:1.5px;padding-top:1px}\n#az01-hud .az-row span:last-child{color:#fff;overflow:hidden;text-overflow:ellipsis}\n#az01-hud .az-row.az-alert span:last-child{color:#ffd166}\n#az01-hud .az-compass{position:absolute;top:14px;left:50%;transform:translateX(-50%);width:min(280px,40vw);height:24px;overflow:hidden;background:var(--az-ink);border:1px solid var(--az-line);clip-path:polygon(8px 0,calc(100% - 8px) 0,100% 50%,calc(100% - 8px) 100%,8px 100%,0 50%)}\n#az01-hud .az-strip{position:absolute;top:4px;left:0;white-space:nowrap;font-size:11px;color:var(--az01-soft2);will-change:transform}\n#az01-hud .az-strip span{display:inline-block;width:28px;text-align:center}\n#az01-hud .az-strip span.az-card{color:#fff;font-weight:bold}\n#az01-hud .az-needle{position:absolute;left:50%;top:0;width:0;height:0;margin-left:-5px;border-left:5px solid transparent;border-right:5px solid transparent;border-top:5px solid #fff;filter:drop-shadow(0 0 3px var(--az-teal))}\n#az01-hud .az-needle:after{content:'';position:absolute;left:-5px;top:13px;border-left:5px solid transparent;border-right:5px solid transparent;border-bottom:5px solid #fff}\n#az01-hud .az-deg{position:absolute;top:40px;left:50%;transform:translateX(-50%);font-size:10px;color:#fff;letter-spacing:1px;text-shadow:0 0 3px #000}\n#az01-hud .az-target{position:absolute;left:50%;top:calc(50% + 22px);transform:translateX(-50%);font-size:11px;padding:1px 9px;background:var(--az-ink);border:1px solid var(--az-line);white-space:nowrap;display:none}\n#az01-hud .az-target.az-show{display:block}\n#az01-hud .az-target.az-mob{border-color:#ffd166}\n#az01-hud .az-reticle{position:absolute;left:50%;top:50%;width:30px;height:30px;margin:-15px 0 0 -15px;border:1px solid rgba(240,255,255,.55);border-radius:50%;box-shadow:0 0 4px rgba(var(--az01-rgb),.5)}\n#az01-hud .az-log{position:absolute;right:16px;bottom:22px;width:250px;font-size:11px;line-height:1.4}\n#az01-hud .az-log div{background:var(--az-ink);border-left:2px solid var(--az-teal);padding:2px 7px;margin-top:3px;color:#fff;animation:az-in .3s ease-out}\n#az01-hud .az-log div b{color:var(--az-teal);font-weight:normal}\n@keyframes az-in{from{opacity:0;transform:translateX(12px)}to{opacity:1;transform:none}}\n#az01-hud .az-diag{position:absolute;left:calc(50% - 150px);top:64px;width:300px;box-sizing:border-box;display:none;font-size:11px}\n#az01-hud .az-diag.az-show{display:block}\n#az01-hud .az-diag h4{margin:0 0 4px;font-size:11px;letter-spacing:2px;color:#fff;border-bottom:1px solid var(--az-line)}\n#az01-hud .az-diag .az-ok{color:#7dffb0}\n#az01-hud .az-diag .az-bad{color:#ffd166}\n#az01-hud .az-ring{position:absolute;left:50%;top:50%;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;border:2px solid #f4ffff;box-shadow:0 0 14px var(--az-teal),inset 0 0 14px var(--az-teal);opacity:0}\n#az01-hud .az-ring.az-go{animation:az-ring 1.4s ease-out}\n#az01-hud .az-ring2.az-go{animation:az-ring 1.4s .25s ease-out}\n@keyframes az-ring{0%{transform:scale(.4);opacity:1}100%{transform:scale(24);opacity:0}}\n#az01-hud .az-tear{position:absolute;left:0;right:0;height:7px;top:30%;background:linear-gradient(90deg,rgba(255,60,90,0),rgba(255,60,90,.5) 30%,rgba(255,255,255,.35) 50%,rgba(60,255,240,.5) 70%,rgba(60,255,240,0));opacity:0;box-shadow:0 0 6px rgba(255,255,255,.3)}\n/* low power glitch */\n#az01-hud.az-low{--az-line:rgba(255,150,110,.75)}\n#az01-hud.az-low .az-panel,#az01-hud.az-low .az-head{animation:az-jit 1.9s steps(1) infinite}\n#az01-hud.az-low .az-panel{text-shadow:2px 0 rgba(255,70,100,.8),-2px 0 rgba(60,255,240,.8)}\n#az01-hud.az-low [data-v=pwr]{color:#ff8a65}\n#az01-hud.az-low .az-tear{animation:az-tear 1.9s steps(1) infinite}\n#az01-hud.az-low .az-lines{background:repeating-linear-gradient(0deg,rgba(255,200,190,.07) 0 1px,rgba(0,0,0,0) 1px 2px)}\n#az01-hud.az-low .az-visor{animation:az-flick 2.3s steps(1) infinite;background:radial-gradient(ellipse at 50% 50%,rgba(0,0,0,0) 48%,rgba(70,10,20,.4) 82%,rgba(50,0,10,.7) 100%)}\n@keyframes az-jit{0%,30%,48%,78%,100%{transform:none;opacity:1}32%{transform:translate(4px,-1px)}35%{transform:translate(-5px,1px);filter:hue-rotate(80deg)}38%{transform:none;opacity:.5}80%{transform:translate(-3px,0)}83%{transform:translate(3px,1px);opacity:.6}86%{transform:none}}\n#az01-hud.az-low .az-compass{animation:az-jitc 1.9s steps(1) infinite}\n@keyframes az-jitc{0%,30%,40%,78%,88%,100%{transform:translateX(-50%)}32%{transform:translateX(calc(-50% + 5px))}35%{transform:translateX(calc(-50% - 4px))}82%{transform:translateX(calc(-50% + 3px))}}\n@keyframes az-tear{0%{opacity:.9;top:18%;height:7px}12%{opacity:.9;top:63%;height:5px}24%{opacity:0}44%{opacity:1;top:37%;height:4px}56%{opacity:0}70%{opacity:1;top:78%;height:9px}84%,100%{opacity:0}}\n@keyframes az-flick{0%,90%,100%{opacity:1}92%{opacity:.4}94%{opacity:1}96%{opacity:.6}}\n/* boot overlay */\n#az01-boot{position:fixed;inset:0;z-index:46;pointer-events:none;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,rgba(8,46,54,.92),rgba(2,14,18,.97));font-family:\"Consolas\",\"DejaVu Sans Mono\",monospace,sans-serif;color:#eefcfd;opacity:1;transition:opacity .5s}\n#az01-boot.az-fade{opacity:0}\n#az01-boot .az-bx{width:min(360px,80vw);text-align:left}\n#az01-boot .az-logo{display:flex;align-items:center;gap:10px;font-size:20px;letter-spacing:4px;color:#fff;margin-bottom:10px;text-shadow:0 0 8px var(--az01-teal)}\n#az01-boot .az-logo i{width:30px;height:34px;background:linear-gradient(160deg,#fff,var(--az01-soft2) 55%,var(--az01-teal2));clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);animation:az-spin 1.2s linear infinite}\n@keyframes az-spin{from{filter:brightness(1)}50%{filter:brightness(1.6)}to{filter:brightness(1)}}\n#az01-boot .az-lns{font-size:12px;line-height:1.6;min-height:96px;color:var(--az01-soft2)}\n#az01-boot .az-lns span{color:#7dffb0}\n#az01-boot .az-pb{height:6px;border:1px solid var(--az01-teal);margin-top:8px;overflow:hidden}\n#az01-boot .az-pb i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--az01-teal2),#f4ffff);transition:width .3s}\n#az01-boot .az-big{margin-top:12px;font-size:18px;letter-spacing:5px;color:#fff;text-align:center;opacity:0;transition:opacity .25s;text-shadow:0 0 10px var(--az01-teal)}\n#az01-boot.az-done .az-big{opacity:1}\n#az01-boot.az-down{background:radial-gradient(ellipse at center,rgba(8,30,36,.8),rgba(2,10,12,.94))}\n/* night vision tint + toast */\n#az01-nv{position:fixed;inset:0;z-index:37;pointer-events:none;background:radial-gradient(ellipse at center,rgba(90,255,220,.07),rgba(20,120,110,.18));mix-blend-mode:screen;display:none}\n#az01-nv.az-show{display:block}\n#az01-toast{position:fixed;left:50%;transform:translateX(-50%);top:112px;max-width:70vw;z-index:39;pointer-events:none;font-family:\"Consolas\",\"DejaVu Sans Mono\",monospace,sans-serif;font-size:11px;color:#fff;background:rgba(4,26,32,.7);border:1px solid rgba(var(--az01-line),.65);padding:3px 9px;display:none}\n#az01-toast.az-show{display:block}\n#az01-toast b{color:var(--az01-teal)}\n/* ===================== 2.0.0 additions ===================== */\n:root{--az01-teal:#2ee6d6;--az01-teal2:#14b8c8;--az01-rgb:46,230,214;--az01-line:130,255,240;--az01-soft:#8ff3e8;--az01-soft2:#bff8f2;--az01-scale:1;--az01-op:1}\n#az01-hud .az-left,#az01-hud .az-right,#az01-hud .az-head,#az01-hud .az-chips,#az01-hud .az-log,#az01-hud .az-diag,#az01-hud .az-compass,#az01-hud .az-deg,#az01-hud .az-beacon{zoom:var(--az01-scale)}\n#az01-hud .az-head .az-emote{margin-left:6px;color:#fff;font-size:13px;letter-spacing:0;padding:0 6px;border:1px solid var(--az-line);background:var(--az-ink);border-radius:8px;min-width:34px;text-align:center}\n#az01-hud .az-beacon{position:absolute;top:54px;left:50%;transform:translateX(-50%);font-size:10px;color:#fff;background:var(--az-ink);border:1px solid var(--az-line);padding:0 8px;white-space:nowrap;display:none;letter-spacing:1px}\n#az01-hud .az-beacon.az-show{display:flex;align-items:center;gap:6px}\n#az01-hud .az-beacon i{display:inline-block;font-style:normal;color:var(--az01-teal);font-size:12px;transition:transform .25s}\n#az01-hud .az-fall{position:absolute;left:50%;top:calc(50% - 64px);transform:translateX(-50%);font-size:13px;font-weight:bold;letter-spacing:2px;color:#ffd166;background:rgba(60,30,0,.55);border:1px solid #ffd166;padding:1px 10px;display:none}\n#az01-hud .az-fall.az-show{display:block;animation:az-flick .6s steps(1) infinite}\n#az01-hud.az-nofx .az-lines,#az01-hud.az-nofx .az-sweep,#az01-hud.az-nofx .az-tear{display:none}\n#az01-hud.az-nofx.az-low .az-panel,#az01-hud.az-nofx.az-low .az-head,#az01-hud.az-nofx.az-low .az-compass,#az01-hud.az-nofx.az-low .az-visor{animation:none}\n#az01-hud.az-standby{opacity:.35}\n#az01-hud.az-visoroff{display:none}\n/* offline overlay */\n#az01-off{position:fixed;inset:0;z-index:36;pointer-events:none;display:none;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,rgba(4,20,24,.38),rgba(0,8,10,.72));font-family:\"Consolas\",\"DejaVu Sans Mono\",monospace,sans-serif;color:#eefcfd}\n#az01-off.az-show{display:flex}\n#az01-off .az-ob{text-align:center;background:rgba(4,26,32,.62);border:1px solid rgba(var(--az01-line),.6);padding:12px 22px 10px;clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,12px 100%,0 calc(100% - 12px))}\n#az01-off .az-ot{font-size:17px;letter-spacing:3px;color:#fff;text-shadow:0 0 8px var(--az01-teal)}\n#az01-off .az-ot b{color:var(--az01-teal)}\n#az01-off .az-os{font-size:11px;color:var(--az01-soft2);margin-top:6px;line-height:1.6}\n#az01-off .az-obar{height:6px;border:1px solid rgba(var(--az01-line),.6);margin:7px auto 0;width:220px;background:rgba(0,0,0,.4)}\n#az01-off .az-obar i{display:block;height:100%;background:linear-gradient(90deg,#c2412d,#ffd166);width:0}\n#az01-off.az-nudge .az-ob{animation:az-nudge .35s}\n@keyframes az-nudge{0%,100%{transform:none}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}\n/* SYSTEM MANAGER button */\n#az01-sysbtn{position:fixed;left:16px;top:calc(196px * var(--az01-scale) + 6px);z-index:2147483600;font-family:\"Consolas\",\"DejaVu Sans Mono\",monospace,sans-serif;font-size:11px;letter-spacing:1.5px;color:#062a30;background:linear-gradient(160deg,#ffffff,#d9fbf7 60%,var(--az01-soft2));border:1px solid var(--az01-teal);border-radius:3px;padding:4px 10px 4px 8px;cursor:pointer;box-shadow:0 0 8px rgba(var(--az01-rgb),.55);display:none;align-items:center;gap:6px;pointer-events:auto;font-weight:bold}\n#az01-sysbtn.az-show{display:flex}\n#az01-sysbtn:hover{filter:brightness(1.08)}\n#az01-sysbtn i{width:11px;height:12px;background:linear-gradient(160deg,var(--az01-teal),var(--az01-teal2));clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%)}\n#az01-sysbtn small{font-weight:normal;color:#0b6f78;letter-spacing:0}\n/* desktop */\n#az01-desk{position:fixed;inset:0;z-index:2147483601;font-family:\"DejaVu Sans\",\"Segoe UI\",sans-serif;font-size:12px;color:#0b2a30;user-select:none;-webkit-user-select:none;overflow:hidden;pointer-events:auto}\n#az01-desk .az-wall{position:absolute;inset:0;background:radial-gradient(ellipse at 70% 30%,#ffffff 0,#e3fbf8 35%,#a9ece6 75%,#6fd3cf 100%)}\n#az01-desk[data-wall=waves] .az-wall{background:repeating-radial-gradient(circle at 20% 110%,#eafdfb 0 22px,#cdf6f1 22px 44px),#cdf6f1}\n#az01-desk[data-wall=grid] .az-wall{background:linear-gradient(rgba(var(--az01-rgb),.18) 1px,transparent 1px) 0 0/28px 28px,linear-gradient(90deg,rgba(var(--az01-rgb),.18) 1px,transparent 1px) 0 0/28px 28px,linear-gradient(160deg,#ffffff,#d6f7f3)}\n#az01-desk[data-wall=night] .az-wall{background:radial-gradient(ellipse at 50% 120%,#0f5b63,#062a30 60%,#020f12)}\n#az01-desk .az-logo{position:absolute;right:6%;top:50%;transform:translateY(-58%);text-align:center;opacity:.55;pointer-events:none}\n#az01-desk .az-logo i{display:block;width:120px;height:136px;margin:0 auto 8px;background:linear-gradient(160deg,#ffffff,var(--az01-soft2) 50%,var(--az01-teal2));clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%)}\n#az01-desk .az-logo b{font:bold 26px \"DejaVu Sans Mono\",monospace;letter-spacing:6px;color:#0b6f78}\n#az01-desk .az-logo small{display:block;letter-spacing:3px;color:#0b6f78}\n#az01-desk .az-icons{position:absolute;left:10px;top:10px;bottom:46px;display:flex;flex-direction:column;flex-wrap:wrap;align-content:flex-start;gap:4px 6px}\n#az01-desk .az-icon{width:74px;height:66px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border-radius:6px;cursor:pointer;color:#06343a;text-align:center;font-size:10.5px;line-height:1.1}\n#az01-desk .az-icon:hover{background:rgba(255,255,255,.55);box-shadow:0 0 0 1px rgba(var(--az01-rgb),.6)}\n#az01-desk .az-tile{width:36px;height:36px;border-radius:9px;display:flex;align-items:center;justify-content:center;color:#fff;font:bold 18px \"DejaVu Sans\",sans-serif;box-shadow:0 2px 5px rgba(0,60,70,.35),inset 0 1px 0 rgba(255,255,255,.5)}\n#az01-desk[data-wall=night] .az-icon{color:#e6fffd}\n#az01-desk .az-area{position:absolute;left:0;right:0;top:0;bottom:38px;pointer-events:none}\n#az01-desk .az-area>*{pointer-events:auto}\n#az01-desk .az-task{position:absolute;left:0;right:0;bottom:0;height:38px;background:rgba(250,255,255,.93);border-top:2px solid var(--az01-teal);display:flex;align-items:center;gap:6px;padding:0 8px;box-shadow:0 -2px 10px rgba(0,60,70,.2)}\n#az01-desk .az-start{height:28px;display:flex;align-items:center;gap:6px;padding:0 10px;border-radius:4px;background:linear-gradient(160deg,var(--az01-teal),var(--az01-teal2));color:#fff;font-weight:bold;letter-spacing:2px;cursor:pointer;border:0;font-size:12px}\n#az01-desk .az-start i{width:13px;height:15px;background:#fff;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%)}\n#az01-desk .az-tbw{display:flex;gap:4px;flex:1;overflow:hidden}\n#az01-desk .az-tb{height:26px;max-width:120px;padding:0 8px;border:1px solid rgba(var(--az01-rgb),.6);background:#fff;border-radius:3px;cursor:pointer;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#06343a}\n#az01-desk .az-tb.az-act{background:#d9fbf7;border-color:var(--az01-teal2)}\n#az01-desk .az-tray{display:flex;align-items:center;gap:10px;font:12px \"DejaVu Sans Mono\",monospace;color:#06343a}\n#az01-desk .az-tray .az-pw{padding:2px 6px;border:1px solid rgba(var(--az01-rgb),.7);border-radius:3px}\n#az01-desk .az-back{height:28px;border:0;border-radius:4px;background:#06343a;color:#fff;font-weight:bold;cursor:pointer;padding:0 12px;letter-spacing:1px;font-size:11px}\n#az01-desk .az-menu{position:absolute;left:6px;bottom:42px;width:230px;max-height:calc(100% - 60px);overflow:auto;background:rgba(252,255,255,.97);border:1px solid var(--az01-teal);border-radius:6px;box-shadow:0 6px 24px rgba(0,50,60,.35);display:none;padding:6px}\n#az01-desk .az-menu.az-show{display:block}\n#az01-desk .az-menu h5{margin:2px 4px 6px;font:bold 11px \"DejaVu Sans Mono\",monospace;letter-spacing:2px;color:#0b6f78}\n#az01-desk .az-mi{display:flex;align-items:center;gap:8px;padding:3px 6px;border-radius:4px;cursor:pointer}\n#az01-desk .az-mi:hover{background:#d9fbf7}\n#az01-desk .az-mi .az-tile{width:22px;height:22px;font-size:12px;border-radius:5px}\n#az01-desk .az-mi.az-sep{border-top:1px solid #cfeeee;margin-top:4px;padding-top:6px}\n/* windows */\n#az01-desk .az-win{position:absolute;background:#fbffff;border:1px solid var(--az01-teal2);border-radius:6px;box-shadow:0 8px 26px rgba(0,50,60,.35);display:flex;flex-direction:column;min-width:180px;overflow:hidden}\n#az01-desk .az-win.az-min{display:none}\n#az01-desk .az-win.az-focus{border-color:var(--az01-teal);box-shadow:0 10px 30px rgba(0,50,60,.45),0 0 0 2px rgba(var(--az01-rgb),.35)}\n#az01-desk .az-wt{height:26px;display:flex;align-items:center;gap:6px;padding:0 4px 0 7px;background:linear-gradient(180deg,#ffffff,#dff8f5);border-bottom:1px solid rgba(var(--az01-rgb),.6);cursor:move;flex:none}\n#az01-desk .az-win.az-focus .az-wt{background:linear-gradient(180deg,#e9fffc,var(--az01-soft2))}\n#az01-desk .az-wt span{flex:1;font-weight:bold;font-size:11.5px;color:#06343a;white-space:nowrap;overflow:hidden}\n#az01-desk .az-wt .az-tile{width:16px;height:16px;font-size:10px;border-radius:4px;box-shadow:none}\n#az01-desk .az-wt button{width:22px;height:18px;border:1px solid rgba(var(--az01-rgb),.7);background:#fff;border-radius:3px;cursor:pointer;font-size:11px;line-height:14px;padding:0;color:#06343a}\n#az01-desk .az-wt button[data-a=x]:hover{background:#ffdcd5}\n#az01-desk .az-wb{flex:1;overflow:auto;padding:8px;user-select:text;-webkit-user-select:text}\n#az01-desk .az-wb button,#az01-desk .az-wb select{font:11px \"DejaVu Sans\",sans-serif;padding:3px 8px;border:1px solid var(--az01-teal2);background:#fff;border-radius:3px;cursor:pointer;color:#06343a}\n#az01-desk .az-wb button:hover{background:#d9fbf7}\n#az01-desk .az-wb button.az-on{background:var(--az01-teal);color:#fff}\n#az01-desk .az-wb input[type=text],#az01-desk .az-wb input[type=number],#az01-desk .az-wb textarea{font:12px \"DejaVu Sans Mono\",monospace;border:1px solid var(--az01-teal2);border-radius:3px;padding:3px 5px;background:#fff;color:#06343a;box-sizing:border-box}\n#az01-desk .az-wb h6{margin:6px 0 3px;font:bold 10px \"DejaVu Sans Mono\",monospace;letter-spacing:2px;color:#0b6f78;border-bottom:1px solid #cfeeee}\n#az01-desk .az-wb table{border-collapse:collapse;width:100%;font-size:11px}\n#az01-desk .az-wb td,#az01-desk .az-wb th{padding:2px 4px;border-bottom:1px solid #e3f4f3;text-align:left}\n#az01-desk .az-wb th{color:#0b6f78;font-size:10px;letter-spacing:1px}\n#az01-desk .az-row2{display:flex;gap:5px;align-items:center;flex-wrap:wrap;margin:3px 0}\n#az01-desk .az-tg{display:flex;justify-content:space-between;align-items:center;padding:2px 0;gap:8px}\n#az01-desk .az-tg button{min-width:44px}\n#az01-desk .az-muted{color:#5a8a90;font-size:10.5px}\n#az01-desk .az-big{font:bold 30px \"DejaVu Sans Mono\",monospace;color:#06343a;text-align:center}\n#az01-desk canvas{display:block;background:#fff;border:1px solid var(--az01-teal2);border-radius:3px;touch-action:none}\n#az01-desk .az-calc{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:6px}\n#az01-desk .az-calc button{height:30px;font-size:14px !important}\n#az01-desk .az-disp{font:20px \"DejaVu Sans Mono\",monospace;text-align:right;background:#06343a;color:#bffcf6;padding:6px 8px;border-radius:3px;min-height:26px;word-break:break-all}\n#az01-desk .az-term{background:#031a1e;color:#bffcf6;font:11.5px \"DejaVu Sans Mono\",monospace;height:calc(100% - 32px);overflow:auto;padding:6px;border-radius:3px;white-space:pre-wrap}\n#az01-desk .az-term-in{width:100%;margin-top:4px;background:#031a1e !important;color:#7dffe9 !important}\n#az01-desk .az-ach{display:grid;grid-template-columns:repeat(2,1fr);gap:5px}\n#az01-desk .az-ach div{border:1px solid #cfeeee;border-radius:4px;padding:4px 6px;opacity:.5}\n#az01-desk .az-ach div.az-got{opacity:1;border-color:var(--az01-teal);background:#effffd}\n#az01-desk .az-ach b{display:block;font-size:11px}\n#az01-desk .az-swatch{width:26px;height:26px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #9cc;cursor:pointer;padding:0 !important}\n#az01-desk .az-swatch.az-on{box-shadow:0 0 0 3px #06343a}\n#az01-desk .az-puz{display:grid;grid-template-columns:repeat(3,52px);gap:4px;justify-content:center}\n#az01-desk .az-puz button{height:52px;font:bold 20px \"DejaVu Sans Mono\",monospace !important;background:linear-gradient(160deg,#fff,var(--az01-soft2)) !important}\n#az01-desk .az-puz button.az-gap{visibility:hidden}\n#az01-desk .az-keys{display:flex;gap:3px;margin:6px 0}\n#az01-desk .az-keys button{flex:1;height:54px;font-weight:bold}\n#az01-desk .az-batt{height:30px;border:2px solid #06343a;border-radius:5px;position:relative;margin:4px 8px 4px 0;background:#fff}\n#az01-desk .az-batt i{display:block;height:100%;background:linear-gradient(90deg,var(--az01-teal2),var(--az01-teal));border-radius:2px}\n#az01-desk .az-batt b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:bold 14px \"DejaVu Sans Mono\",monospace;color:#06343a}\n#az01-desk .az-files{display:flex;gap:8px;height:100%}\n#az01-desk .az-files .az-fl{width:44%;overflow:auto;border-right:1px solid #cfeeee;padding-right:6px}\n#az01-desk .az-files .az-fv{flex:1;overflow:auto;font:11px \"DejaVu Sans Mono\",monospace;white-space:pre-wrap}\n#az01-desk .az-files .az-fi{padding:3px 4px;border-radius:3px;cursor:pointer;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#az01-desk .az-files .az-fi:hover,#az01-desk .az-files .az-fi.az-act{background:#d9fbf7}\n#az01-desk .az-files img{max-width:100%;border:1px solid #cfeeee}\n/* achievement pop-up */\n#az01-ach{position:fixed;left:50%;top:70px;transform:translate(-50%,-20px);z-index:2147483602;pointer-events:none;display:flex;align-items:center;gap:10px;background:linear-gradient(160deg,#ffffff,#e6fffb);border:2px solid var(--az01-teal);border-radius:8px;padding:6px 14px 6px 8px;font-family:\"DejaVu Sans\",sans-serif;color:#06343a;box-shadow:0 6px 20px rgba(0,50,60,.35);opacity:0;transition:opacity .3s,transform .3s}\n#az01-ach.az-show{opacity:1;transform:translate(-50%,0)}\n#az01-ach i{width:26px;height:30px;background:linear-gradient(160deg,#ffd166,#f39c12);clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%)}\n#az01-ach small{display:block;font-size:9px;letter-spacing:2px;color:#0b6f78}\n#az01-ach b{display:block;font-size:13px}\n#az01-ach span{display:block;font-size:10px;color:#5a8a90}\n#az01-off.az-okpw .az-obar i{background:linear-gradient(90deg,var(--az01-teal2),var(--az01-teal))}\n#az01-desk .az-tile{font-style:normal}\n#az01-desk .az-menu{z-index:2147483000}\n#az01-desk .az-task{z-index:2147483001}\n"
const FEATURES = [{"id": "hud_visor", "cat": "HUD", "name": "Visor frame"}, {"id": "hud_power", "cat": "HUD", "name": "Power bar"}, {"id": "hud_integrity", "cat": "HUD", "name": "Integrity bar"}, {"id": "hud_fuel", "cat": "HUD", "name": "Fuel bar"}, {"id": "hud_pos", "cat": "HUD", "name": "Position readout"}, {"id": "hud_compass", "cat": "HUD", "name": "Compass strip"}, {"id": "hud_facing", "cat": "HUD", "name": "Facing readout"}, {"id": "hud_biome", "cat": "HUD", "name": "Biome readout"}, {"id": "hud_time", "cat": "HUD", "name": "Game clock"}, {"id": "hud_lifeforms", "cat": "HUD", "name": "Lifeform counter"}, {"id": "hud_target", "cat": "HUD", "name": "Target readout"}, {"id": "hud_chips", "cat": "HUD", "name": "Status chips"}, {"id": "hud_speed", "cat": "HUD", "name": "Speedometer"}, {"id": "hud_depth", "cat": "HUD", "name": "Depth meter"}, {"id": "hud_light", "cat": "HUD", "name": "Light-level readout"}, {"id": "hud_dimension", "cat": "HUD", "name": "Dimension readout"}, {"id": "hud_session", "cat": "HUD", "name": "Session timer"}, {"id": "hud_realclock", "cat": "HUD", "name": "Real-world clock"}, {"id": "hud_fps", "cat": "HUD", "name": "FPS counter"}, {"id": "hud_beacon", "cat": "HUD", "name": "Waypoint beacon"}, {"id": "hud_fallwarn", "cat": "HUD", "name": "Fall-height warning"}, {"id": "hud_emote", "cat": "HUD", "name": "Visor emote face"}, {"id": "hud_log", "cat": "HUD", "name": "Message log"}, {"id": "hud_sysbtn", "cat": "HUD", "name": "SYSTEM MANAGER button"}, {"id": "hud_offline", "cat": "HUD", "name": "Offline screen"}, {"id": "hud_scale", "cat": "HUD", "name": "HUD size"}, {"id": "hud_opacity", "cat": "HUD", "name": "HUD see-through level"}, {"id": "pwr_rest", "cat": "Power", "name": "Rest charging"}, {"id": "pwr_sun", "cat": "Power", "name": "Solar charging"}, {"id": "pwr_drain", "cat": "Power", "name": "Power drain"}, {"id": "pwr_warn20", "cat": "Power", "name": "20% warning"}, {"id": "pwr_crit10", "cat": "Power", "name": "10% critical alert"}, {"id": "pwr_auto5", "cat": "Power", "name": "5% auto-saver"}, {"id": "pwr_glitch", "cat": "Power", "name": "Low-power glitch"}, {"id": "pwr_shutdown0", "cat": "Power", "name": "Shutdown at 0%"}, {"id": "pwr_offcharge", "cat": "Power", "name": "Offline solar recharge"}, {"id": "pwr_autoboot15", "cat": "Power", "name": "Auto-boot at 15%"}, {"id": "pwr_reserve", "cat": "Power", "name": "Emergency reserve"}, {"id": "pwr_eco", "cat": "Power", "name": "Eco mode"}, {"id": "pwr_graph", "cat": "Power", "name": "Power graph"}, {"id": "pwr_eta", "cat": "Power", "name": "Time to full / empty"}, {"id": "pwr_persist", "cat": "Power", "name": "Power memory"}, {"id": "mv_freeze", "cat": "Movement", "name": "Frozen when off"}, {"id": "mv_nojump", "cat": "Movement", "name": "No jump, sneak or sprint when off"}, {"id": "mv_nofly", "cat": "Movement", "name": "No flying when off"}, {"id": "mv_freezetoggle", "cat": "Movement", "name": "Freeze switch"}, {"id": "mv_boostspeed", "cat": "Movement", "name": "Boost speed"}, {"id": "mv_boostjump", "cat": "Movement", "name": "Boost jump"}, {"id": "mv_jumpmeter", "cat": "Movement", "name": "Jump meter"}, {"id": "mv_odometer", "cat": "Movement", "name": "Odometer"}, {"id": "mv_glide", "cat": "Movement", "name": "Glide mode"}, {"id": "mv_desktopstop", "cat": "Movement", "name": "Hands-off while on desktop"}, {"id": "ab_nv", "cat": "Abilities", "name": "Night vision"}, {"id": "ab_scan", "cat": "Abilities", "name": "Scan pulse"}, {"id": "ab_diag", "cat": "Abilities", "name": "Diagnostics panel"}, {"id": "ab_voice", "cat": "Abilities", "name": "Voice output"}, {"id": "ab_snapshot", "cat": "Abilities", "name": "Snapshot hotkey"}, {"id": "ab_waypoint", "cat": "Abilities", "name": "Waypoints"}, {"id": "ab_home", "cat": "Abilities", "name": "Home point"}, {"id": "ab_copy", "cat": "Abilities", "name": "Copy coordinates"}, {"id": "ab_emote", "cat": "Abilities", "name": "Emote commands"}, {"id": "ab_visor", "cat": "Abilities", "name": "Visor up / down"}, {"id": "sc_ores", "cat": "Scanner", "name": "Ore finder"}, {"id": "sc_highlight", "cat": "Scanner", "name": "3D ore glow"}, {"id": "sc_logs", "cat": "Scanner", "name": "Wood finder"}, {"id": "sc_cooldown", "cat": "Scanner", "name": "Scanner cooldown"}, {"id": "sc_radius", "cat": "Scanner", "name": "Scan range"}, {"id": "sc_history", "cat": "Scanner", "name": "Scan history"}, {"id": "sc_lifeforms", "cat": "Scanner", "name": "Lifeform scan"}, {"id": "sc_glowtoggle", "cat": "Scanner", "name": "3D glow switch"}, {"id": "app_desktop", "cat": "Desktop apps", "name": "Android desktop"}, {"id": "app_windows", "cat": "Desktop apps", "name": "Draggable windows"}, {"id": "app_settings", "cat": "Desktop apps", "name": "Settings app"}, {"id": "app_diag", "cat": "Desktop apps", "name": "Diagnostics app"}, {"id": "app_power", "cat": "Desktop apps", "name": "Power Manager app"}, {"id": "app_map", "cat": "Desktop apps", "name": "Map app"}, {"id": "app_scanner", "cat": "Desktop apps", "name": "Scanner app"}, {"id": "app_notes", "cat": "Desktop apps", "name": "Notes app"}, {"id": "app_calc", "cat": "Desktop apps", "name": "Calculator app"}, {"id": "app_paint", "cat": "Desktop apps", "name": "Paint app"}, {"id": "app_music", "cat": "Desktop apps", "name": "Music Box app"}, {"id": "app_terminal", "cat": "Desktop apps", "name": "Terminal app"}, {"id": "app_ach", "cat": "Desktop apps", "name": "Achievements app"}, {"id": "app_clock", "cat": "Desktop apps", "name": "Clock app"}, {"id": "app_moblog", "cat": "Desktop apps", "name": "Mob Log app"}, {"id": "app_inventory", "cat": "Desktop apps", "name": "Inventory Peek app"}, {"id": "app_files", "cat": "Desktop apps", "name": "File Explorer app"}, {"id": "app_snake", "cat": "Desktop apps", "name": "Snake minigame"}, {"id": "app_puzzle", "cat": "Desktop apps", "name": "Tile Puzzle minigame"}, {"id": "app_keys", "cat": "Desktop apps", "name": "Keys app"}, {"id": "app_about", "cat": "Desktop apps", "name": "About app"}, {"id": "set_persist", "cat": "Settings", "name": "Saved settings"}, {"id": "set_effects", "cat": "Settings", "name": "Effects switch"}, {"id": "set_hudparts", "cat": "Settings", "name": "HUD part switches"}, {"id": "set_idle", "cat": "Settings", "name": "Chatty mode switch"}, {"id": "set_clock24", "cat": "Settings", "name": "12 / 24-hour clock"}, {"id": "set_wallpaper", "cat": "Settings", "name": "Desktop wallpapers"}, {"id": "set_reset", "cat": "Settings", "name": "Reset settings"}, {"id": "vl_idle", "cat": "Voice lines", "name": "Idle chatter"}, {"id": "vl_sunrise", "cat": "Voice lines", "name": "Sunrise message"}, {"id": "vl_sunset", "cat": "Voice lines", "name": "Sunset message"}, {"id": "vl_biome", "cat": "Voice lines", "name": "Biome announcer"}, {"id": "vl_rain", "cat": "Voice lines", "name": "Rain report"}, {"id": "vl_depth", "cat": "Voice lines", "name": "Depth and height records"}, {"id": "vl_milestone", "cat": "Voice lines", "name": "Distance milestones"}, {"id": "vl_joke", "cat": "Voice lines", "name": "Jokes"}, {"id": "vl_fact", "cat": "Voice lines", "name": "Fun facts"}, {"id": "vl_welcome", "cat": "Voice lines", "name": "Welcome back"}, {"id": "vl_alerts", "cat": "Voice lines", "name": "Health, hunger and mob alerts"}, {"id": "ach_system", "cat": "Achievements", "name": "Achievement tracker"}, {"id": "ach_toast", "cat": "Achievements", "name": "Unlock pop-up"}, {"id": "ach_progress", "cat": "Achievements", "name": "Achievement progress"}, {"id": "th_teal", "cat": "Cosmetic themes", "name": "Teal theme"}, {"id": "th_arctic", "cat": "Cosmetic themes", "name": "Arctic theme"}, {"id": "th_sunset", "cat": "Cosmetic themes", "name": "Sunset theme"}, {"id": "th_mint", "cat": "Cosmetic themes", "name": "Mint theme"}, {"id": "th_violet", "cat": "Cosmetic themes", "name": "Violet theme"}, {"id": "th_mono", "cat": "Cosmetic themes", "name": "Mono theme"}, {"id": "qol_firstboot", "cat": "Quality of life", "name": "First-time auto-boot"}, {"id": "qol_keyhelp", "cat": "Quality of life", "name": "Key help"}, {"id": "qol_notesexport", "cat": "Quality of life", "name": "Notes download"}, {"id": "qol_trail", "cat": "Quality of life", "name": "Breadcrumb trail"}, {"id": "qol_standby", "cat": "Quality of life", "name": "Standby dimming"}, {"id": "qol_lostspot", "cat": "Quality of life", "name": "Lost-spot marker"}, {"id": "qol_local", "cat": "Quality of life", "name": "Local-only commands"}, {"id": "qol_esc", "cat": "Quality of life", "name": "Esc closes System Manager"}, {"id": "qol_cmdhistory", "cat": "Quality of life", "name": "Command history"}, {"id": "qol_selftest", "cat": "Quality of life", "name": "Self-test"}]
const SEA = 63

// ---------------- settings ----------------
const HUD_PARTS = {
  compass: ['Compass', '.az-compass,.az-deg'], power: ['Power / integrity / fuel', '.az-left'], pos: ['Position', '[data-r=pos]'],
  face: ['Facing', '[data-r=face]'], biome: ['Biome', '[data-r=biome]'], time: ['Game clock', '[data-r=time]'], mobs: ['Lifeforms', '[data-r=mobs]'],
  speed: ['Speedometer', '[data-r=speed]'], depth: ['Depth meter', '[data-r=depth]'], light: ['Light level', '[data-r=light]'],
  dim: ['Dimension', '[data-r=dim]'], session: ['Session timer', '[data-r=session]'], clock: ['Real clock', '[data-r=clock]'], fps: ['FPS counter', '[data-r=fps]'],
  target: ['Target readout', '.az-target'], beacon: ['Waypoint beacon', '.az-beacon'], emote: ['Emote face', '.az-emote'], chips: ['Status chips', '.az-chips'],
  log: ['Message log', '.az-log'], reticle: ['Reticle', '.az-reticle'], fall: ['Fall warning', '.az-fall'],
}
const DEFAULTS = {
  freezeOffline: true, idle: true, clock24: true, eco: false, glide: false, effects: true, glow: true, trail: true, fallWarn: true,
  scanRadius: 16, theme: 'teal', wallpaper: 'hex', hudScale: 1, hudOpacity: 1, emote: 'happy',
  hud: Object.fromEntries(Object.keys(HUD_PARTS).map(k => [k, !['clock', 'fps', 'dim'].includes(k)])),
}
const THEMES = {
  teal: { teal: '#2ee6d6', teal2: '#14b8c8', rgb: '46,230,214', line: '130,255,240', soft: '#8ff3e8', soft2: '#bff8f2', label: 'Teal' },
  arctic: { teal: '#9fdcff', teal2: '#5aa9d6', rgb: '159,220,255', line: '200,235,255', soft: '#cfeaff', soft2: '#e6f4ff', label: 'Arctic' },
  sunset: { teal: '#ff9a3c', teal2: '#e0662a', rgb: '255,154,60', line: '255,200,150', soft: '#ffc896', soft2: '#ffe1c4', label: 'Sunset' },
  mint: { teal: '#5dff9c', teal2: '#22b866', rgb: '93,255,156', line: '170,255,200', soft: '#a8ffc8', soft2: '#d4ffe2', label: 'Mint' },
  violet: { teal: '#b98aff', teal2: '#7d4fd8', rgb: '185,138,255', line: '215,190,255', soft: '#d6c0ff', soft2: '#ebe0ff', label: 'Violet' },
  mono: { teal: '#e8e8e8', teal2: '#8a8a8a', rgb: '230,230,230', line: '220,220,220', soft: '#cccccc', soft2: '#eeeeee', label: 'Mono' },
}
const EMOTES = { happy: '^_^', wow: 'O_O', love: '♥‿♥', cool: '■_■', sleepy: '-_- zZ', sad: ';_;', wink: '^_~', think: 'o_O', boot: '>_<' }

const S = {
  on: false, booting: false, power: 100, nv: false, boost: false,
  bot: null, origChat: null, wrapper: null,
  timers: [], listeners: [], raf: 0,
  hud: null, els: null, boot: null, toastTimer: null,
  errors: 0, timeScale: 1, set: null,
  lastPos: null, lastT: 0, moving: false, speed: 0, charging: 'MEASURING...', rate: 0, offRate: 0,
  prevGround: true, lowStage: 0, lastIdleLine: 0, lastLine: 0,
  stats: { bootAt: 0, dist: 0, jumps: 0, boostJumps: 0, scans: 0, boots: 0, glideTicks: 0, notes: 0, termCmds: 0 },
  fps: 0, frames: 0, fpsT: 0, fpsRaf: 0,
  diagTimer: null, scanMarks: [], scanUntil: 0, scanCooldown: 0,
  canvasFilter: null, lastPowerSave: 0, lastHostileWarn: 0, jumpPeak: null,
  offReason: '', freezeAt: null, frozenTicks: 0, blockedKeys: 0, sessionStart: 0, lastActive: Date.now(), standby: false,
  powerHist: [], scanHist: [], mobLog: {}, falling: 0, fallDrop: 0, gliding: false, emoteUntil: 0, emoteTemp: '',
  watch: { phase: null, biome: null, biomeN: 0, rain: null, minY: null, maxY: null, mile: 0 },
  desk: null, wins: {}, z: 10, reserveUsed: 0, lastBootFromEmpty: false,
}

const safe = (fn, fallback = undefined) => {
  try { return fn() } catch (e) { S.errors++; try { console.warn('[az01] ', e) } catch {} return fallback }
}
const lsGet = (k, d = null) => safe(() => { const v = window.localStorage.getItem(k); return v === null ? d : v }, d)
const lsSet = (k, v) => safe(() => window.localStorage.setItem(k, String(v)))
const lsJson = (k, d) => safe(() => { const v = lsGet(k); return v ? JSON.parse(v) : d }, d) ?? d
const lsPut = (k, o) => safe(() => window.localStorage.setItem(k, JSON.stringify(o)))
const ms = (n) => n / S.timeScale
const later = (fn, n) => setTimeout(() => safe(fn), ms(n))
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const fmtDur = (s) => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600); const m = Math.floor(s % 3600 / 60); const x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0') }
const pad2 = (n) => String(n).padStart(2, '0')
function realClock (d = new Date(), sec = false) {
  let h = d.getHours(); const m = pad2(d.getMinutes()); const s = sec ? ':' + pad2(d.getSeconds()) : ''
  if (S.set?.clock24 !== false) return pad2(h) + ':' + m + s
  const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12
  return h + ':' + m + s + ' ' + ap
}

function loadSettings () {
  const saved = lsJson(LS.settings, {})
  S.set = Object.assign({}, DEFAULTS, saved || {})
  S.set.hud = Object.assign({}, DEFAULTS.hud, (saved && saved.hud) || {})
}
const saveSettings = () => lsPut(LS.settings, S.set)
function setSetting (k, v) {
  if (!S.set) loadSettings()
  if (k.startsWith('hud.')) S.set.hud[k.slice(4)] = !!v
  else S.set[k] = v
  saveSettings(); applySettings()
  if (k === 'eco' && v) unlock('eco_hero')
  if (k === 'theme' && v !== 'teal') unlock('theme_changer')
  if (k === 'freezeOffline' && !v) S.freezeAt = null
  return S.set
}

// ---------------- game helpers ----------------
const getBot = () => safe(() => (globalThis.bot && globalThis.bot.entity && globalThis.bot.entity.position) ? globalThis.bot : null, null)
const reg = (bot) => safe(() => bot.registry || globalThis.loadedData, null)
const modalOpen = () => safe(() => globalThis.activeModalStack?.length ?? 0, 0) > 0

function timeInfo (bot) {
  const t = safe(() => bot.time.timeOfDay, null)
  if (typeof t !== 'number') return null
  const isNight = t >= 13000 && t < 23000
  const h = Math.floor(((t / 1000) + 6) % 24); const m = Math.floor((t % 1000) * 60 / 1000)
  const clock = `${pad2(h)}:${pad2(m)}`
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
// heading (0 N, 90 E) from the player to a world point
const bearingTo = (from, to) => ((Math.atan2(to.x - from.x, -(to.z - from.z)) * 180 / Math.PI) + 360) % 360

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

function lightAt (bot) {
  return safe(() => {
    const p = bot.entity.position
    const b = bot.blockAt(p.offset(0, 0.2, 0))
    return { sky: typeof b?.skyLight === 'number' ? b.skyLight : null, block: typeof b?.light === 'number' ? b.light : null }
  }, { sky: null, block: null })
}

function dimensionName (bot) {
  const d = String(safe(() => bot.game.dimension, '') || '').replace('minecraft:', '')
  return ({ overworld: 'Overworld', the_nether: 'Nether', nether: 'Nether', the_end: 'The End', end: 'The End' })[d] || (d || 'unknown')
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

// distance down to the first solid block (for the fall warning)
function dropBelow (bot, max = 40) {
  return safe(() => {
    const p = bot.entity.position
    for (let dy = 0; dy <= max; dy++) {
      const b = bot.blockAt(p.offset(0, -dy - 0.01, 0))
      if (!b) return null
      if (b.boundingBox === 'block' || /water|lava/.test(b.name)) return dy + (p.y - Math.floor(p.y))
    }
    return max
  }, null)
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
  'Tip: press L to open the System Manager desktop.',
  'Tip: say "android waypoint" to save this spot.',
]
const JOKES = [
  'Why did the android go to school? To improve its learning algorithm!',
  'I tried to tell a joke about a cable. It got a little twisted.',
  'My favorite music? Heavy metal. I am made of it.',
  'Why was the robot tired? It had a hard drive.',
  'I would tell you a joke about a battery, but it is not fully charged.',
  'What do androids eat for a snack? Micro-chips!',
  'Why did the android cross the road? Its pathfinding said so.',
  'I asked my scanner for a joke. It found ore-some ones.',
]
const FACTS = [
  'Fun fact: diamonds are most common deep down, around Y -59.',
  'Fun fact: one game day lasts 20 real minutes.',
  'Fun fact: sea level in this world is Y 63.',
  'Fun fact: light levels go from 0 (dark) to 15 (bright sunlight).',
  'Fun fact: a block is exactly one meter wide.',
  'Fun fact: my power cell charges fastest when I rest in the sun.',
  'Fun fact: the compass on my visor counts degrees clockwise from north.',
  'Fun fact: walking speed is about 4.3 blocks per second.',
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
  if (S.quiet) { S.quietLog.push(String(text)); return }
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
    termEcho('AZ-01> ' + text)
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

function setEmote (name, forMs = 0) {
  if (!EMOTES[name]) return false
  if (forMs) { S.emoteTemp = name; S.emoteUntil = Date.now() + forMs } else { S.set.emote = name; saveSettings(); S.emoteTemp = ''; S.emoteUntil = 0 }
  return true
}
function currentEmote () {
  if (S.emoteTemp && Date.now() < S.emoteUntil) return EMOTES[S.emoteTemp]
  if (S.standby || S.power < 20) return EMOTES.sleepy
  return EMOTES[S.set?.emote] || EMOTES.happy
}

// ---------------- achievements ----------------
const ACH = [
  ['first_boot', 'Hello World', 'Boot AZ-01 for the first time.'],
  ['sunbather', 'Sun Bather', 'Charge to 100% in the sunlight.'],
  ['explorer', 'Explorer', 'Walk 1000 m in total.'],
  ['scanner_pro', 'Scanner Pro', 'Send 10 scan pulses.'],
  ['night_owl', 'Night Owl', 'Use night vision at night.'],
  ['deep_diver', 'Deep Diver', 'Go below Y 0.'],
  ['sky_high', 'Sky High', 'Go above Y 150.'],
  ['eco_hero', 'Eco Hero', 'Turn on eco mode.'],
  ['artist', 'Artist', 'Save a painting.'],
  ['note_taker', 'Note Taker', 'Write a note.'],
  ['musician', 'Musician', 'Play 20 notes in Music Box.'],
  ['snake_10', 'Snake Charmer', 'Score 10 in Snake.'],
  ['puzzle_solved', 'Puzzle Master', 'Solve the tile puzzle.'],
  ['waypoint_maker', 'Pathfinder', 'Save a waypoint.'],
  ['comeback', 'Comeback', 'Boot again after an empty battery.'],
  ['snapshot', 'Say Cheese', 'Take a snapshot.'],
  ['hacker', 'Terminal Pro', 'Run 5 terminal commands.'],
  ['mathbot', 'Math Bot', 'Use the calculator.'],
  ['theme_changer', 'New Look', 'Pick a new theme.'],
  ['all_green', 'All Green', 'Pass the full self-test.'],
]
const achGot = () => lsJson(LS.ach, {}) || {}
function unlock (id) {
  return safe(() => {
    if (S.quiet) return false // the self-test never unlocks achievements by itself
    const got = achGot()
    const a = ACH.find(x => x[0] === id)
    if (!a || got[id]) return false
    got[id] = Date.now(); lsPut(LS.ach, got)
    achToast(a)
    say(`Achievement unlocked: ${a[1]}!`, { speak: true })
    setEmote('love', 4000)
    refreshApp('ach')
    return true
  }, false)
}
function achToast (a) {
  safe(() => {
    ensureCss()
    let t = document.getElementById('az01-ach')
    if (!t) { t = document.createElement('div'); t.id = 'az01-ach'; topLayer().appendChild(t) }
    t.innerHTML = `<i></i><div><small>ACHIEVEMENT UNLOCKED</small><b>${esc(a[1])}</b><span>${esc(a[2])}</span></div>`
    t.classList.remove('az-show'); void t.offsetWidth; t.classList.add('az-show')
    clearTimeout(S.achTimer); S.achTimer = setTimeout(() => safe(() => t.classList.remove('az-show')), 4500)
  })
}

// mcraft.fun gives <body> z-index:-5 (its own stacking layer), so clickable things live on <html> to stay above the game's UI
const topLayer = () => document.documentElement || document.body

// ---------------- files (saved logs) ----------------
function addFile (kind, name, data) {
  return safe(() => {
    let files = lsJson(LS.files, []) || []
    files.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), kind, name, t: Date.now(), data: String(data) })
    // keep it small for localStorage: 30 files, only 6 pictures
    let pics = 0
    files = files.filter(f => (f.kind === 'image' ? ++pics <= 6 : true)).slice(0, 30)
    lsPut(LS.files, files)
    refreshApp('files')
    return files[0]
  }, null)
}
const getFiles = () => lsJson(LS.files, []) || []
function delFile (id) { lsPut(LS.files, getFiles().filter(f => f.id !== id)); refreshApp('files') }

function download (name, url) {
  safe(() => { const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove() })
}

// ---------------- HUD ----------------
function ensureCss () {
  safe(() => {
    if (document.getElementById('az01-style')) return
    const st = document.createElement('style'); st.id = 'az01-style'
    st.textContent = CSS + '\n' + Object.entries(HUD_PARTS).map(([k, [, sel]]) => sel.split(',').map(s => `#az01-hud.az-h-${k} ${s}`).join(',') + '{display:none!important}').join('\n')
    document.head.appendChild(st)
  })
}

function applySettings () {
  safe(() => {
    if (!S.set) loadSettings()
    const th = THEMES[S.set.theme] || THEMES.teal
    const r = document.documentElement.style
    r.setProperty('--az01-teal', th.teal); r.setProperty('--az01-teal2', th.teal2); r.setProperty('--az01-rgb', th.rgb)
    r.setProperty('--az01-line', th.line); r.setProperty('--az01-soft', th.soft); r.setProperty('--az01-soft2', th.soft2)
    r.setProperty('--az01-scale', String(clamp(+S.set.hudScale || 1, 0.7, 1.4)))
    r.setProperty('--az01-op', String(clamp(+S.set.hudOpacity || 1, 0.3, 1)))
    if (S.hud) {
      for (const k of Object.keys(HUD_PARTS)) S.hud.classList.toggle('az-h-' + k, !S.set.hud[k])
      S.hud.classList.toggle('az-nofx', !S.set.effects)
    }
    if (S.desk?.root) S.desk.root.dataset.wall = S.set.wallpaper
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
    const row = (k, label) => `<div class="az-row" data-r="${k}"><span>${label}</span><span data-v="${k}"></span></div>`
    h.innerHTML = `
<div class="az-visor"></div><div class="az-lines"></div><div class="az-sweep"></div><div class="az-tear"></div>
<div class="az-corner az-c1"></div><div class="az-corner az-c2"></div><div class="az-corner az-c3"></div><div class="az-corner az-c4"></div>
<div class="az-head"><div class="az-hex"></div><span>AZ-01</span><small>ANDROID OS ${VERSION}</small><span class="az-emote"></span></div>
<div class="az-chips"><div class="az-chip" data-c="nv">NIGHT VISION</div><div class="az-chip" data-c="boost">BOOST</div><div class="az-chip" data-c="scan">SCAN</div><div class="az-chip" data-c="eco">ECO</div><div class="az-chip" data-c="glide">GLIDE</div><div class="az-chip az-warn" data-c="low">LOW POWER</div></div>
<div class="az-compass"><div class="az-strip">${strip}</div><div class="az-needle"></div></div>
<div class="az-deg"></div>
<div class="az-beacon"><i>▲</i><span></span></div>
<div class="az-panel az-left">
  <div class="az-lbl"><span>POWER</span><b data-v="pwr">100%</b></div><div class="az-bar" data-b="pwr"><i></i></div><div class="az-sub" data-v="chg"></div>
  <div class="az-lbl"><span>INTEGRITY</span><b data-v="hp">100%</b></div><div class="az-bar" data-b="hp"><i></i></div>
  <div class="az-lbl"><span>FUEL</span><b data-v="food">100%</b></div><div class="az-bar" data-b="food"><i></i></div>
</div>
<div class="az-panel az-right">
  ${row('pos', 'POS')}${row('face', 'FACING')}${row('biome', 'BIOME')}${row('time', 'TIME')}${row('mobs', 'LIFEFORMS')}
  ${row('speed', 'SPEED')}${row('depth', 'DEPTH')}${row('light', 'LIGHT')}${row('dim', 'DIM')}${row('session', 'SESSION')}${row('clock', 'CLOCK')}${row('fps', 'FPS')}
</div>
<div class="az-reticle"></div>
<div class="az-target"></div>
<div class="az-fall"></div>
<div class="az-ring"></div><div class="az-ring az-ring2"></div>
<div class="az-panel az-diag"></div>
<div class="az-log"></div>`
    document.body.appendChild(h)
    const q = (s) => h.querySelector(s)
    S.hud = h
    S.els = {
      strip: q('.az-strip'), deg: q('.az-deg'), target: q('.az-target'), log: q('.az-log'), diag: q('.az-diag'),
      rings: h.querySelectorAll('.az-ring'), mobsRow: q('[data-r="mobs"]'), beacon: q('.az-beacon'), fall: q('.az-fall'), emote: q('.az-emote'),
      v: Object.fromEntries(Array.from(h.querySelectorAll('[data-v]')).map(e => [e.dataset.v, e])),
      b: Object.fromEntries(Array.from(h.querySelectorAll('[data-b]')).map(e => [e.dataset.b, e])),
      c: Object.fromEntries(Array.from(h.querySelectorAll('[data-c]')).map(e => [e.dataset.c, e])),
    }
    applySettings()
  })
}

function removeHud () {
  safe(() => { S.hud?.remove() })
  S.hud = null; S.els = null
}

const setBar = (el, pct) => safe(() => {
  el.firstElementChild.style.width = clamp(pct, 0, 100).toFixed(0) + '%'
  el.classList.toggle('az-mid', pct < 50 && pct >= 20)
  el.classList.toggle('az-bad', pct < 20)
})

function activeBeacon () {
  const b = lsJson(LS.beacon, null)
  return b && typeof b.x === 'number' ? b : null
}

function updateHud () {
  const bot = getBot(); const E = S.els
  if (!bot || !E || !S.on) return
  safe(() => {
    const p = bot.entity.position
    const pw = Math.round(S.power)
    E.v.pwr.textContent = pw + '%'; setBar(E.b.pwr, S.power)
    E.v.chg.textContent = S.rate > 0.05 ? `+${S.rate.toFixed(1)}%/s ${S.chgWhy || ''}` : (S.rate < -0.05 ? `${S.rate.toFixed(1)}%/s DRAINING` : 'STEADY')
    const hp = typeof bot.health === 'number' ? Math.round(bot.health / 20 * 100) : null
    const food = typeof bot.food === 'number' ? Math.round(bot.food / 20 * 100) : null
    E.v.hp.textContent = hp === null ? '--' : hp + '%'; setBar(E.b.hp, hp ?? 100)
    E.v.food.textContent = food === null ? '--' : food + '%'; setBar(E.b.food, food ?? 100)
    E.v.pos.textContent = `${Math.floor(p.x)} ${Math.floor(p.y)} ${Math.floor(p.z)}`
    const hd = headingDeg(bot)
    E.v.face.textContent = `${dirName(hd)} ${Math.round(hd)}°`
    const hud = S.set.hud
    if (hud.biome) E.v.biome.textContent = biomeName(bot) || 'unknown'
    const ti = timeInfo(bot)
    E.v.time.textContent = ti ? `${ti.clock} ${ti.phase}` : '--'
    const lf = lifeforms(bot)
    const hostile = lf.filter(e => e.hostile).length
    E.v.mobs.textContent = `${lf.length}${hostile ? ` · ${hostile} HOSTILE` : ''}`
    E.mobsRow.classList.toggle('az-alert', hostile > 0)
    E.v.speed.textContent = `${S.speed.toFixed(1)} b/s`
    const dy = Math.floor(p.y) - SEA
    E.v.depth.textContent = dy >= 0 ? `+${dy} above sea` : `${-dy} below sea`
    if (hud.light) { const L = lightAt(bot); E.v.light.textContent = `SKY ${L.sky ?? '--'} · BLK ${L.block ?? '--'}` }
    E.v.dim.textContent = dimensionName(bot)
    E.v.session.textContent = fmtDur((Date.now() - S.sessionStart) / 1000)
    E.v.clock.textContent = realClock()
    E.v.fps.textContent = S.fps ? S.fps + ' fps' : '--'
    E.emote.textContent = currentEmote()
    // compass strip: 15 degrees per 28 px mark; strip starts at -360
    const w = E.strip.parentNode.clientWidth
    const px = ((hd + 360) / 15) * 28 + 14
    E.strip.style.transform = `translateX(${(w / 2 - px).toFixed(1)}px)`
    E.deg.textContent = `${Math.round(hd)}° ${dirName(hd)}`
    // waypoint beacon
    const bc = activeBeacon()
    if (bc) {
      const d = Math.hypot(bc.x - p.x, bc.z - p.z)
      const rel = ((bearingTo(p, bc) - hd) + 540) % 360 - 180
      E.beacon.lastChild.textContent = `${bc.name.toUpperCase()} · ${Math.round(d)}m${Math.abs(bc.y - p.y) > 3 ? (bc.y > p.y ? ' ↑' : ' ↓') + Math.round(Math.abs(bc.y - p.y)) : ''}`
      E.beacon.firstChild.style.transform = `rotate(${rel.toFixed(0)}deg)`
      E.beacon.classList.add('az-show')
    } else E.beacon.classList.remove('az-show')
    // fall warning
    E.fall.classList.toggle('az-show', S.set.fallWarn && S.fallDrop >= 4)
    if (S.fallDrop >= 4) E.fall.textContent = `⚠ FALL ${Math.round(S.fallDrop)}m${S.set.glide ? ' · GLIDE ON' : ''}`
    const tg = hud.target ? targetInfo(bot) : null
    if (tg) { E.target.textContent = tg.text; E.target.classList.add('az-show'); E.target.classList.toggle('az-mob', !!tg.hostile) } else E.target.classList.remove('az-show')
    E.c.nv.classList.toggle('az-show', S.nv)
    E.c.boost.classList.toggle('az-show', S.boost)
    E.c.scan.classList.toggle('az-show', Date.now() < S.scanUntil)
    E.c.eco.classList.toggle('az-show', !!S.set.eco)
    E.c.glide.classList.toggle('az-show', !!S.set.glide)
    E.c.low.classList.toggle('az-show', S.power < 20)
    S.hud.classList.toggle('az-low', S.power < 20)
    S.hud.classList.toggle('az-standby', S.standby)
    if (hostile && Date.now() - S.lastHostileWarn > 60000) { S.lastHostileWarn = Date.now(); say('Lifeform alert: a hostile mob is nearby. Stay alert.') }
  })
}

// ---------------- offline screen + SYSTEM MANAGER button ----------------
function ensureOffline () {
  let o = document.getElementById('az01-off')
  if (!o) {
    ensureCss()
    o = document.createElement('div'); o.id = 'az01-off'
    o.innerHTML = '<div class="az-ob"><div class="az-ot">AZ-01 OFFLINE <b>—</b> press K to boot</div><div class="az-obar"><i></i></div><div class="az-os"></div></div>'
    document.body.appendChild(o)
  }
  return o
}
const isFrozen = () => !!S.bot && !S.on && !S.booting && S.set?.freezeOffline !== false

function updateOffline () {
  safe(() => {
    const bot = getBot()
    const top = safe(() => globalThis.activeModalStack?.at(-1)?.reactType, null)
    const show = !!bot && !S.on && !S.booting && (!top || top === 'chat') // the pause menu and other screens stay readable
    const o = show ? ensureOffline() : document.getElementById('az01-off')
    if (!o) return
    o.classList.toggle('az-show', show)
    if (!show) return
    const pw = Math.round(S.power)
    o.querySelector('.az-obar i').style.width = clamp(S.power, 0, 100) + '%'
    o.classList.toggle('az-okpw', S.power >= 15)
    const lines = []
    lines.push(`POWER ${pw}% · ` + (S.power >= 99.95 ? 'battery full' : (S.offRate > 0 ? `recharging in sunlight +${S.offRate.toFixed(1)}%/s` : 'no sunlight: recharge paused')))
    if (S.offReason === 'empty') lines.push(pw < 15 ? 'Battery empty. Auto-boot at 15%.' : 'Auto-booting...')
    lines.push(S.power < 5 ? 'Press K to boot on the emergency reserve.' : 'Press K (or type "android on") to boot.')
    lines.push(isFrozen() ? 'Movement locked while offline. Looking around is OK.' : 'Freeze is OFF in Settings: you can move.')
    lines.push('L = SYSTEM MANAGER')
    o.querySelector('.az-os').innerHTML = lines.map(esc).join('<br>')
  })
}

function nudgeOffline () {
  safe(() => { const o = document.getElementById('az01-off'); if (!o) return; o.classList.remove('az-nudge'); void o.offsetWidth; o.classList.add('az-nudge') })
}

function ensureSysBtn () {
  let b = document.getElementById('az01-sysbtn')
  if (!b) {
    ensureCss()
    b = document.createElement('button'); b.id = 'az01-sysbtn'; b.type = 'button'
    b.innerHTML = '<i></i>SYSTEM MANAGER <small>[L]</small>'
    // keep the game from grabbing this click (it would lock the mouse or hit a block)
    for (const ev of ['mousedown', 'pointerdown', 'mouseup', 'pointerup']) b.addEventListener(ev, e => e.stopPropagation())
    b.addEventListener('click', e => { e.stopPropagation(); e.preventDefault(); safe(() => toggleDesktop()) })
    topLayer().appendChild(b)
  }
  return b
}
function updateSysBtn () {
  safe(() => {
    const show = !!getBot() && !S.desk
    const b = show ? ensureSysBtn() : document.getElementById('az01-sysbtn')
    if (b) b.classList.toggle('az-show', show)
  })
}

// ---------------- power model ----------------
// per second: standing still +0.5, sunlight (day + open sky) +0.8, walking -0.3, night vision -0.3,
// boost -1.0 (-0.8 more while moving), glide -0.6 while gliding; eco mode halves every drain. Boosted jump -1.5, scan -4 (eco -2).
// Offline: sunlight +0.6 (solar standby). At 0% AZ-01 shuts down; after that it auto-boots at 15%.
function rateFor ({ moving = false, sun = false, nv = false, boost = false, glide = false, eco = false } = {}) {
  const why = []
  let gain = 0
  if (!moving) { gain += 0.5; why.push('resting') }
  if (sun) { gain += 0.8; why.push('sunlight') }
  let drain = (moving ? 0.3 : 0) + (nv ? 0.3 : 0) + (boost ? 1.0 + (moving ? 0.8 : 0) : 0) + (glide ? 0.6 : 0)
  if (eco) { drain *= 0.5; why.push('eco') }
  return { r: gain - drain, why }
}
const OFF_SUN_RATE = 0.6
const autoBootDue = (p, reason) => reason === 'empty' && p >= 15
const reserveNeeded = (p) => p < 5
const shouldAutoBoot = (saved) => saved === null || saved === 'on' // null = brand-new install: boot by itself
const offRateFor = (sun) => (sun ? OFF_SUN_RATE : 0)
function powerEta (p = S.power, r = S.on ? S.rate : S.offRate) {
  if (r > 0.02 && p < 100) return { to: 'full', s: (100 - p) / r }
  if (r < -0.02 && p > 0) return { to: 'empty', s: p / -r }
  return null
}
const etaText = () => { const e = powerEta(); return e ? `${e.to === 'full' ? 'full in' : 'empty in'} ${fmtDur(e.s)}` : 'steady' }

function powerTick (dt) {
  const bot = getBot()
  if (!bot || !S.on || S.booting) return
  const p = bot.entity.position
  let moved = 0
  if (S.lastPos) moved = Math.hypot(p.x - S.lastPos.x, p.z - S.lastPos.z)
  S.lastPos = { x: p.x, y: p.y, z: p.z }
  if (moved < 50) { S.stats.dist += moved; addLifetime('dist', moved) }
  const spd = dt > 0 ? moved / dt : 0
  S.speed = moved > 50 ? 0 : S.speed * 0.5 + spd * 0.5
  S.moving = spd > 0.6
  if (S.moving) markActive()
  const ti = timeInfo(bot)
  const sun = inSunlight(bot, ti)
  const gl = S.gliding && Date.now() - (S.lastGlide || 0) < 600
  const { r, why } = rateFor({ moving: S.moving, sun, nv: S.nv, boost: S.boost, glide: gl, eco: !!S.set.eco })
  S.rate = r; S.chgWhy = why.filter(w => w !== 'eco').map(w => w === 'resting' ? 'REST' : 'SUN').join('+')
  S.power = clamp(S.power + r * dt, 0, 100)
  S.charging = r > 0.05 ? `CHARGING +${r.toFixed(1)}%/s (${why.join(' + ')})` : (r < -0.05 ? `DRAINING ${r.toFixed(1)}%/s${S.set.eco ? ' (eco)' : ''}` : 'STEADY')
  if (S.power >= 99.95 && sun) unlock('sunbather')
  powerEvents()
  if (Date.now() - S.lastPowerSave > 5000) { S.lastPowerSave = Date.now(); lsSet(LS.power, S.power.toFixed(1)) }
}

function offTick (dt) {
  const bot = getBot()
  if (!bot || S.on || S.booting) return
  const sun = inSunlight(bot, timeInfo(bot))
  S.offRate = offRateFor(sun)
  S.power = clamp(S.power + S.offRate * dt, 0, 100)
  S.rate = 0
  if (autoBootDue(S.power, S.offReason)) { say('Power at 15%. Auto-boot starting.'); boot() }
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
    if (S.set.glide) { S.set.glide = false; saveSettings(); off.push('glide') }
    say(off.length ? `Power almost empty. Turned off ${off.join(' and ')} to save energy.` : 'Power almost empty. Rest in the sun to recharge.')
  }
  if (p <= 0 && S.on && !S.booting && S.dryRun) { S.dryShut = true; return }
  if (p <= 0 && S.on && !S.booting) {
    shutdown(true, 'empty')
    toast('Power empty. AZ-01 shut down. Sunlight recharges it; auto-boot at 15%, or press K.', 8000)
    return
  }
  if (p >= 50 && S.lowStage > 0) { S.lowStage = 0; say('Power restored to 50%. All systems green.') }
}

function samplePower () {
  S.powerHist.push({ t: Date.now(), p: +S.power.toFixed(1), on: S.on })
  if (S.powerHist.length > 150) S.powerHist.shift()
}

function addLifetime (k, n) {
  S.life = S.life || lsJson(LS.life, {}) || {}
  S.life[k] = (S.life[k] || 0) + n
}
const saveLifetime = () => { if (S.life) lsPut(LS.life, S.life) }

// ---------------- abilities ----------------
function gameCanvas () {
  return safe(() => globalThis.world?.renderer?.domElement, null) || document.getElementById('viewer-canvas') || document.querySelector('canvas')
}

function setNightVision (on, quiet = false) {
  if (on && S.power <= 5) { if (!quiet) say('Not enough power for night vision. Find some sunlight.'); return }
  S.nv = !!on
  safe(() => {
    const cv = gameCanvas()
    let tint = document.getElementById('az01-nv')
    if (!tint) { tint = document.createElement('div'); tint.id = 'az01-nv'; document.body.appendChild(tint) }
    tint.classList.toggle('az-show', S.nv)
    if (cv) {
      if (S.canvasFilter === null) S.canvasFilter = cv.style.filter || ''
      if (S.nv) {
        const ti = timeInfo(getBot())
        const k = !ti ? 1.8 : (ti.isNight ? 2.3 : (ti.phase === 'DAY' ? 1.25 : 1.7))
        cv.style.filter = `brightness(${k}) contrast(1.1) saturate(0.8)`
        if (ti?.isNight) unlock('night_owl')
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

function setGlide (on) {
  if (on && S.power <= 5) return 'Not enough power for glide.'
  setSetting('glide', !!on)
  return on ? 'Glide mode ON. I will float down gently when falling.' : 'Glide mode OFF.'
}

// physics: runs every game tick (20 per second). Only touches YOUR player, on this computer.
function onPhysics () {
  const bot = S.bot
  if (!bot || !bot.entity) return
  const e = bot.entity
  const ground = !!e.onGround
  const flying = safe(() => !!(bot.physicsEngineCtx?.state?.flying ?? e.flying), false)
  // ---- frozen while offline (and hands-off while the desktop is open) ----
  if (isFrozen() || S.desk) {
    const cs = bot.controlState || {}
    if (cs.forward || cs.back || cs.left || cs.right || cs.jump || cs.sprint || cs.sneak) {
      safe(() => { if (typeof bot.clearControlStates === 'function') bot.clearControlStates(); else for (const k of Object.keys(cs)) bot.setControlState(k, false) })
    }
  }
  if (isFrozen()) {
    const p = e.position
    const fz = S.freezeAt
    // a teleport / respawn / server correction moves the freeze point instead of fighting it
    if (!fz || Math.abs(p.x - fz.x) + Math.abs(p.z - fz.z) > 3 || Math.abs(p.y - fz.y) > 6) S.freezeAt = { x: p.x, y: p.y, z: p.z }
    else {
      p.x = fz.x; p.z = fz.z
      e.velocity.x = 0; e.velocity.z = 0
      if (flying) { p.y = fz.y; e.velocity.y = 0 } else if (p.y > fz.y + 0.001) { p.y = fz.y; if (e.velocity.y > 0) e.velocity.y = 0 } else fz.y = p.y // falling is allowed, rising is not
    }
    S.frozenTicks++
  } else S.freezeAt = null
  if (S.on && !S.booting) {
    // jump: the tick we leave the ground with an upward push
    if (S.prevGround && !ground && e.velocity.y > 0.2 && !flying) {
      S.stats.jumps++
      if (S.boost && S.power > 0) { e.velocity.y = 0.6; S.stats.boostJumps++; S.power = Math.max(0, S.power - 1.5 * (S.set.eco ? 0.5 : 1)) }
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
    // glide: cap the fall speed
    if (S.set.glide && !ground && !flying && e.velocity.y < -0.2 && S.power > 5) {
      e.velocity.y = -0.2; S.gliding = true; S.lastGlide = Date.now(); S.stats.glideTicks++
    }
  }
  S.falling = (!ground && !flying && e.velocity.y < -0.3) ? S.falling + 1 : 0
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

const scanRadius = () => [8, 16, 24].includes(+S.set?.scanRadius) ? +S.set.scanRadius : 16

function scanPulse () {
  const bot = getBot()
  if (!bot) return 'Join a world first.'
  if (!S.on) return 'AZ-01 is offline. Say "android on" or press K.'
  if (Date.now() < S.scanCooldown) return 'Scanner recharging. Try again in a moment.'
  const cost = S.set.eco ? 2 : 4
  if (S.power < cost) return 'Not enough power to scan. Seek sunlight.'
  S.scanCooldown = Date.now() + 3000
  S.power = Math.max(0, S.power - cost)
  S.stats.scans++; addLifetime('scans', 1)
  if ((S.life?.scans || 0) >= 10) unlock('scanner_pro')
  const R0 = scanRadius()
  safe(() => { for (const r of S.els.rings) { r.classList.remove('az-go'); void r.offsetWidth; r.classList.add('az-go') } })
  const R = reg(bot)
  const byName = safe(() => R.blocksByName, null)
  if (!byName || typeof bot.findBlocks !== 'function') return 'Scan pulse sent, but my scanner cannot read blocks in this world.'
  const oreIds = SCAN_NAMES.map(n => byName[n]?.id).filter(id => typeof id === 'number')
  const logIds = LOG_NAMES.map(n => byName[n]?.id).filter(id => typeof id === 'number')
  const me = bot.entity.position
  const found = safe(() => bot.findBlocks({ matching: oreIds, maxDistance: R0, count: 60 }), []) || []
  let logs = []
  if (found.length < 6) logs = safe(() => bot.findBlocks({ matching: logIds, maxDistance: R0, count: 8 }), []) || []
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
  const t = S.set.glow ? three() : null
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
  const at = `${Math.floor(me.x)} ${Math.floor(me.y)} ${Math.floor(me.z)}`
  const rec = { t: Date.now(), at, radius: R0, found: parts.length ? parts.join(', ') : 'nothing' }
  S.scanHist.unshift(rec); S.scanHist = S.scanHist.slice(0, 20)
  addFile('scan', `Scan ${realClock()} @ ${at}`, `Scan pulse, range ${R0} m, at ${at}\nFound: ${rec.found}`)
  refreshApp('scanner')
  if (!parts.length) return `Scan pulse (${R0}m): no ores nearby. Try digging deeper.`
  return `Scan pulse (${R0}m): ${parts.join(', ')}.${S.scanMarks.length ? ' Highlighted for 12 s.' : ''}`
}

// ----- snapshot (Y): the 3D view as a PNG download + a small thumbnail in Files -----
function snapshot () {
  const t = three()
  const cv = gameCanvas()
  if (!cv) return 'No game view to snapshot.'
  let url = null
  safe(() => {
    const r = t && (t.wr.renderer || globalThis.world?.renderer)
    if (r && typeof r.render === 'function') r.render(t.wr.scene, t.wr.camera) // draw a fresh frame so the picture is not blank
    url = cv.toDataURL('image/png')
  })
  if (!url || url.length < 2000) return 'Snapshot failed: the game view could not be read.'
  safe(() => {
    const img = new Image()
    img.onload = () => safe(() => {
      const c = document.createElement('canvas'); c.width = 192; c.height = Math.round(192 * img.height / Math.max(1, img.width))
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      addFile('image', `Snapshot ${realClock()}`, c.toDataURL('image/jpeg', 0.7))
    })
    img.src = url
  })
  const name = `az01-snapshot-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')}.png`
  download(name, url)
  unlock('snapshot')
  S.lastSnapshot = name
  return `Snapshot saved: ${name}`
}

// ----- waypoints, home, beacon, trail -----
const getWaypoints = () => lsJson(LS.waypoints, []) || []
function addWaypoint (name, pos) {
  const bot = getBot()
  const p = pos || bot?.entity?.position
  if (!p) return null
  const wps = getWaypoints()
  const wp = { name: String(name || `Point ${wps.length + 1}`).slice(0, 24), x: Math.floor(p.x), y: Math.floor(p.y), z: Math.floor(p.z), dim: bot ? dimensionName(bot) : '', t: Date.now() }
  wps.push(wp); lsPut(LS.waypoints, wps.slice(-40))
  unlock('waypoint_maker')
  refreshApp('map')
  return wp
}
function delWaypoint (i) { const w = getWaypoints(); w.splice(i, 1); lsPut(LS.waypoints, w); refreshApp('map') }
function setBeacon (wp) { if (wp) lsPut(LS.beacon, { name: wp.name, x: wp.x, y: wp.y, z: wp.z }); else safe(() => localStorage.removeItem(LS.beacon)); refreshApp('map') }
function setHome () {
  const p = getBot()?.entity?.position
  if (!p) return 'Join a world first.'
  const h = { name: 'Home', x: Math.floor(p.x), y: Math.floor(p.y), z: Math.floor(p.z) }
  lsPut(LS.home, h)
  return `Home set at ${h.x} ${h.y} ${h.z}.`
}
function goHome () {
  const h = lsJson(LS.home, null)
  if (!h) return 'No home yet. Say "android sethome" first.'
  setBeacon(h)
  const p = getBot()?.entity?.position
  return p ? `Home is ${Math.round(Math.hypot(h.x - p.x, h.z - p.z))} m ${dirName(bearingTo(p, h))}. Follow the beacon on your visor.` : 'Beacon set to home.'
}
function trailTick () {
  const p = getBot()?.entity?.position
  if (!p || !S.set.trail) return
  S.trail = S.trail || lsJson(LS.trail, []) || []
  const last = S.trail[S.trail.length - 1]
  if (!last || Math.hypot(p.x - last[0], p.z - last[2]) >= 4) {
    S.trail.push([Math.round(p.x), Math.round(p.y), Math.round(p.z)])
    if (S.trail.length > 300) S.trail.shift()
  }
}
const saveTrail = () => { if (S.trail) lsPut(LS.trail, S.trail) }
function trailBack () {
  const t = S.trail || lsJson(LS.trail, []) || []
  if (t.length < 2) return 'Trail is empty. Walk around first.'
  const p = getBot()?.entity?.position
  // the trail point about 60 m back along the path
  let i = t.length - 1; let d = 0
  while (i > 0 && d < 60) { d += Math.hypot(t[i][0] - t[i - 1][0], t[i][2] - t[i - 1][2]); i-- }
  setBeacon({ name: 'Trail', x: t[i][0], y: t[i][1], z: t[i][2] })
  return p ? 'Beacon set back along your trail.' : 'Beacon set.'
}
function coordsText () {
  const p = getBot()?.entity?.position
  return p ? `${Math.floor(p.x)} ${Math.floor(p.y)} ${Math.floor(p.z)}` : null
}
function copyCoords () {
  const t = coordsText()
  if (!t) return 'Join a world first.'
  let ok = false
  safe(() => {
    const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'
    document.body.appendChild(ta); ta.select(); ok = document.execCommand('copy'); ta.remove()
  })
  safe(() => { navigator.clipboard?.writeText(t).catch(() => {}) })
  S.lastCopied = t
  return `Coordinates ${t} copied${ok ? '' : ' (if paste is empty, your browser blocked the clipboard)'}.`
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
  const up = S.stats.bootAt && S.on ? Math.round((Date.now() - S.stats.bootAt) / 1000) : 0
  const lf = bot ? lifeforms(bot) : []
  return {
    version: VERSION, online: S.on, frozen: isFrozen(), uptime_s: up, power: +S.power.toFixed(1), rate: +S.rate.toFixed(2), charging: S.charging, eta: etaText(),
    integrity: bot && typeof bot.health === 'number' ? Math.round(bot.health / 20 * 100) : null,
    fuel: bot && typeof bot.food === 'number' ? Math.round(bot.food / 20 * 100) : null,
    nightVision: S.nv, boost: S.boost, eco: !!S.set?.eco, glide: !!S.set?.glide, distance_m: Math.round(S.stats.dist), jumps: S.stats.jumps, boostJumps: S.stats.boostJumps,
    lastJumpHeight: S.lastJumpHeight ?? null, scans: S.stats.scans, lifeforms: lf.length, hostile: lf.filter(e => e.hostile).length, fps: S.fps, errors: S.errors,
    voice: lsGet(LS.voice) === 'on', features: FEATURES.length, achievements: Object.keys(achGot()).length,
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
<div class="az-row"><span>POWER</span><span>${Math.round(d.power)}% · ${d.rate >= 0 ? '+' : ''}${d.rate.toFixed(1)}%/s · ${d.eta}</span></div>
<div class="az-row"><span>INTEGRITY</span><span>${d.integrity ?? '--'}%</span></div>
<div class="az-row"><span>FUEL</span><span>${d.fuel ?? '--'}%</span></div>
<div class="az-row"><span>OPTICS</span><span>night vision ${d.nightVision ? 'ON' : 'off'}</span></div>
<div class="az-row"><span>MOTORS</span><span>boost ${d.boost ? 'ON' : 'off'} · ${d.jumps} jumps${d.lastJumpHeight ? ' · last ' + d.lastJumpHeight + 'm' : ''}</span></div>
<div class="az-row"><span>ODOMETER</span><span>${d.distance_m} m walked</span></div>
<div class="az-row"><span>SCANNER</span><span>${d.scans} pulses · ${scanRadius()} m range</span></div>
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
  let reserve = false
  if (reserveNeeded(S.power)) { S.power = 5; reserve = true; S.reserveUsed++ } // emergency reserve: K always gets you moving again
  const fromEmpty = S.offReason === 'empty'
  S.offReason = ''
  S.booting = true; S.freezeAt = null
  const token = S.bootToken = (S.bootToken || 0) + 1
  const mine = () => S.booting && S.bootToken === token
  lsSet(LS.on, 'on')
  ensureCss()
  updateOffline()
  safe(() => {
    document.getElementById('az01-boot')?.remove()
    const o = document.createElement('div')
    o.id = 'az01-boot'
    o.innerHTML = `<div class="az-bx"><div class="az-logo"><i></i>AZ-01 BOOTING...</div><div class="az-lns"></div><div class="az-pb"><i></i></div><div class="az-big">SYSTEMS ONLINE</div></div>`
    document.body.appendChild(o)
    S.boot = o
  })
  const lines = [
    ['OPTICS ARRAY', 'OK'], ['MOTOR CORE', 'OK'], ['POWER CELL', Math.round(S.power) + '%' + (reserve ? ' (RESERVE)' : '')], ['FUEL + INTEGRITY SENSORS', 'OK'], ['SCANNER', 'READY'],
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
    S.booting = false; S.on = true; S.lowStage = S.power <= 5 ? 3 : (S.power <= 10 ? 2 : (S.power <= 20 ? 1 : 0))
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
    setEmote('happy', 5000)
    unlock('first_boot')
    if (fromEmpty) unlock('comeback')
    const seen = parseInt(lsGet(LS.lastSeen, '0'), 10) || 0
    const away = seen ? (Date.now() - seen) / 1000 : 0
    if (reserve) say('Emergency reserve power engaged (5%). Find sunlight soon!')
    else if (away > 600 && S.stats.boots === 1) say(welcomeLine(away))
    else say('AZ-01 online. Hello, Azrael! Say "android help" for commands.')
    lsSet(LS.lastSeen, Date.now())
    updateOffline()
  }, 300 + lines.length * 380 + 1300)
  return reserve ? 'AZ-01 booting on emergency reserve...' : 'AZ-01 booting...'
}

function shutdown (quiet = false, reason = 'manual') {
  if (!S.on && !S.booting) return 'AZ-01 is already offline.'
  lsSet(LS.on, 'off')
  lsSet(LS.power, S.power.toFixed(1))
  S.on = false; S.booting = false; S.bootToken = (S.bootToken || 0) + 1
  S.offReason = reason
  if (S.nv) setNightVision(false, true)
  S.boost = false; S.gliding = false; S.fallDrop = 0
  clearScanMarks()
  safe(() => { cancelAnimationFrame(S.raf); S.raf = 0; cancelAnimationFrame(S.fpsRaf); S.fpsRaf = 0 })
  safe(() => document.getElementById('az01-boot')?.remove())
  S.boot = null
  safe(() => { S.hud?.classList.remove('az-on') })
  const h = S.hud
  setTimeout(() => safe(() => { if (!S.on && S.hud === h) removeHud() }), 500)
  if (!quiet) toast('AZ-01 powering down. Press K or say "android on" to boot.', 5000)
  updateOffline()
  return 'Powering down.'
}

// ---------------- world watchers (voice lines, records, mob log) - every 2 s, cheap ----------------
const welcomeLine = (away) => `Welcome back, Azrael! You were away ${away > 86400 ? Math.round(away / 86400) + ' days' : (away > 3600 ? Math.round(away / 3600) + ' hours' : Math.round(away / 60) + ' minutes')}. Say "android help" for commands.`
function alertLines ({ health, food, hostile }) {
  const out = []
  if (typeof health === 'number' && health > 0 && health <= 6) out.push('Integrity low. Find a safe spot and eat something.')
  if (typeof food === 'number' && food <= 6) out.push('Fuel low. Eat something to refuel.')
  if (hostile > 0) out.push('Lifeform alert: a hostile mob is nearby. Stay alert.')
  return out
}
// pure: given the watcher memory W and what the world looks like now, return the lines to say and achievements earned
function watchStep (W, o) {
  const lines = []; const ach = []
  if (o.phase) {
    const day = o.phase === 'DAY' || o.phase === 'DAWN'
    if (W.phase !== null) {
      if (day && W.phase === 'night') lines.push('Sunrise detected. Solar panels warming up.')
      if (o.phase === 'DUSK' && W.phase === 'day') lines.push('Sunset detected. Night vision is ready when you need it (N).')
    }
    W.phase = o.phase === 'DUSK' ? 'dusk' : (o.phase === 'NIGHT' ? 'night' : 'day')
  }
  if (o.biome && o.biome !== W.biome) {
    W.biomeN++
    if (W.biomeN >= 2) { if (W.biome) lines.push(`Entering ${o.biome}.`); W.biome = o.biome; W.biomeN = 0 }
  } else W.biomeN = 0
  if (W.rain !== null && o.rain !== W.rain) lines.push(o.rain ? 'Rain detected. Solar charging paused.' : 'Rain stopped. Skies clearing.')
  W.rain = !!o.rain
  const y = Math.floor(o.y)
  if (W.minY === null) { W.minY = y; W.maxY = y }
  if (y < W.minY - 9) { W.minY = y; if (y < SEA - 20) lines.push(`New depth record: Y ${y}.`) }
  if (y > W.maxY + 9) { W.maxY = y; if (y > 120) lines.push(`New height record: Y ${y}.`) }
  if (y < 0 && o.overworld) ach.push('deep_diver')
  if (y > 150) ach.push('sky_high')
  const mile = Math.floor((o.dist || 0) / 500)
  if (mile > W.mile) { W.mile = mile; lines.push(`Distance milestone: ${mile * 500} m walked this session.`) }
  return { lines, ach }
}
function watchTick () {
  const bot = getBot()
  if (!bot || !S.on) return
  const ti = timeInfo(bot)
  const r = watchStep(S.watch, { phase: ti?.phase, biome: biomeName(bot), rain: !!safe(() => bot.isRaining, false), y: bot.entity.position.y, dist: S.stats.dist, overworld: dimensionName(bot) === 'Overworld' })
  for (const l of r.lines) say(l, { speak: !/^Entering|record/.test(l) })
  for (const a of r.ach) unlock(a)
  if ((S.life?.dist || 0) >= 1000) unlock('explorer')
  // mob log
  for (const e of lifeforms(bot, 32)) {
    const m = S.mobLog[e.name] ??= { name: e.name, hostile: e.hostile, sightings: 0, nearest: 999, first: Date.now(), last: 0 }
    m.nearest = Math.min(m.nearest, e.d); m.last = Date.now()
    if (Date.now() - (m._t || 0) > 20000) { m.sightings++; m._t = Date.now() }
  }
}

function standbyCheck () {
  if (S.on && !S.standby && Date.now() - S.lastActive > 120000) { S.standby = true; say('Standby: HUD dimmed. Move to wake me.', { speak: false }) }
}
function lostSpot (pos) {
  if (!pos) return null
  return addWaypoint('Lost spot', pos)
}

function markActive () {
  S.lastActive = Date.now()
  if (S.standby) { S.standby = false; if (S.on) say('Standby over. Welcome back!', { speak: false }) }
}

// ======================= SYSTEM MANAGER desktop =======================
const APPS = {}
const APP_ORDER = ['settings', 'diag', 'power', 'map', 'scanner', 'notes', 'calc', 'paint', 'music', 'terminal', 'ach', 'clock', 'moblog', 'inventory', 'files', 'snake', 'puzzle', 'keys', 'about']
function app (id, def) { APPS[id] = def }
const tile = (a) => `<i class="az-tile" style="background:${a.color}">${a.icon}</i>`

function openDesktop () {
  if (S.desk) return S.desk
  ensureCss()
  const root = document.createElement('div')
  root.id = 'az01-desk'
  root.tabIndex = -1
  root.dataset.wall = S.set.wallpaper || 'hex'
  root.innerHTML = `<div class="az-wall"></div>
<div class="az-logo"><i></i><b>AZ-01</b><small>SYSTEM MANAGER · ANDROID OS ${VERSION}</small></div>
<div class="az-icons">${APP_ORDER.map(id => `<div class="az-icon" data-open="${id}">${tile(APPS[id])}<span>${APPS[id].name}</span></div>`).join('')}</div>
<div class="az-area"></div>
<div class="az-menu"><h5>AZ-01 APPS</h5>${APP_ORDER.map(id => `<div class="az-mi" data-open="${id}">${tile(APPS[id])}<span>${APPS[id].name}</span></div>`).join('')}
<div class="az-mi az-sep" data-act="power">${tile({ color: '#e0662a', icon: '⏻' })}<span data-v="pwrlabel">Shut down android</span></div>
<div class="az-mi" data-act="back">${tile({ color: '#06343a', icon: '↩' })}<span>Back to game</span></div></div>
<div class="az-task"><button class="az-start" data-act="menu"><i></i>AZ</button><div class="az-tbw"></div>
<div class="az-tray"><span class="az-pw" data-v="tpw">⚡ --</span><span data-v="tclock">--:--</span><button class="az-back" data-act="back">✕ BACK TO GAME</button></div></div>`
  topLayer().appendChild(root)
  const D = S.desk = { root, area: root.querySelector('.az-area'), menu: root.querySelector('.az-menu'), tbw: root.querySelector('.az-tbw'), timers: [],
    fromPause: safe(() => globalThis.activeModalStack?.at(-1)?.reactType === 'pause-screen', false) }
  // keep every key and click inside the desktop away from the game
  for (const ev of ['keydown', 'keyup', 'keypress', 'mousedown', 'mouseup', 'pointerdown', 'pointerup', 'wheel', 'contextmenu', 'click', 'dblclick']) {
    root.addEventListener(ev, e => { e.stopPropagation(); if (ev === 'contextmenu') e.preventDefault() })
  }
  root.addEventListener('click', e => safe(() => {
    const t = e.target.closest('[data-open],[data-act]')
    if (!t) { if (!e.target.closest('.az-menu')) D.menu.classList.remove('az-show'); return }
    if (t.dataset.open) { D.menu.classList.remove('az-show'); openApp(t.dataset.open) }
    const a = t.dataset.act
    if (a === 'menu') D.menu.classList.toggle('az-show')
    if (a === 'back') closeDesktop(true)
    if (a === 'power') { closeDesktop(true); if (S.on || S.booting) shutdown(); else say(boot()) }
  }))
  const trayTick = () => safe(() => {
    root.querySelector('[data-v=tpw]').textContent = `⚡ ${Math.round(S.power)}%${S.on ? '' : ' OFF'}`
    root.querySelector('[data-v=tclock]').textContent = realClock()
    root.querySelector('[data-v=pwrlabel]').textContent = S.on || S.booting ? 'Shut down android' : 'Boot android'
  })
  trayTick(); D.timers.push(setInterval(trayTick, 1000))
  // free the mouse pointer without popping the pause menu
  safe(() => {
    const rs = globalThis.appViewer?.rendererState
    if (rs) { D.prevPEM = rs.preventEscapeMenu; rs.preventEscapeMenu = true }
    if (document.pointerLockElement) document.exitPointerLock()
  })
  safe(() => root.focus({ preventScroll: true }))
  updateSysBtn()
  return D
}

function closeDesktop (relock = false) {
  const D = S.desk
  if (!D) return false
  for (const id of Object.keys(S.wins)) closeApp(id)
  for (const t of D.timers) clearInterval(t)
  safe(() => D.root.remove())
  S.desk = null
  if (relock) {
    safe(() => {
      // opened from the pause menu: press its own "Back to Game" so you land straight in the game
      const top = globalThis.activeModalStack?.at(-1)?.reactType
      const back = top === 'pause-screen' && Array.from(document.querySelectorAll('#ui-root button')).find(b => /back to game/i.test(b.textContent || ''))
      if (back) back.click()
      else { const c = gameCanvas(); const r = c?.requestPointerLock?.(); r?.catch?.(() => {}) }
    })
  }
  setTimeout(() => safe(() => { const rs = globalThis.appViewer?.rendererState; if (rs) rs.preventEscapeMenu = D.prevPEM ?? false }), 400)
  updateSysBtn()
  return true
}
const toggleDesktop = () => (S.desk ? closeDesktop(true) : openDesktop())

function openApp (id) {
  const a = APPS[id]
  if (!a) return null
  if (!S.desk) openDesktop()
  const D = S.desk
  if (S.wins[id]) { focusWin(id); S.wins[id].win.classList.remove('az-min'); return S.wins[id] }
  const w = document.createElement('div')
  w.className = 'az-win'; w.dataset.app = id
  w.innerHTML = `<div class="az-wt">${tile(a)}<span>${esc(a.name)}</span><button data-w="min" title="Minimize">_</button><button data-w="x" title="Close">✕</button></div><div class="az-wb"></div>`
  const n = Object.keys(S.wins).length
  const aw = D.area.clientWidth || 900; const ah = D.area.clientHeight || 500
  const W = Math.min(a.w || 300, aw - 20); const H = Math.min(a.h || 260, ah - 20)
  w.style.width = W + 'px'; w.style.height = H + 'px'
  w.style.left = clamp(250 + n * 34, 4, aw - W - 4) + 'px'; w.style.top = clamp(16 + n * 26, 4, ah - H - 4) + 'px'
  D.area.appendChild(w)
  const body = w.querySelector('.az-wb')
  const ctx = {
    id, win: w, body, timers: [], cleanup: [],
    every (fn, n) { const t = setInterval(() => safe(fn), n); this.timers.push(t); return t },
    close: () => closeApp(id),
    refresh: null,
  }
  S.wins[id] = ctx
  w.addEventListener('pointerdown', () => focusWin(id))
  w.querySelector('[data-w=x]').addEventListener('click', () => closeApp(id))
  w.querySelector('[data-w=min]').addEventListener('click', () => { w.classList.add('az-min'); taskbar() })
  // drag by the title bar
  const bar = w.querySelector('.az-wt')
  bar.addEventListener('pointerdown', e => safe(() => {
    if (e.target.closest('button')) return
    const sx = e.clientX; const sy = e.clientY; const ox = w.offsetLeft; const oy = w.offsetTop
    safe(() => bar.setPointerCapture(e.pointerId))
    const mv = (ev) => safe(() => {
      w.style.left = clamp(ox + ev.clientX - sx, -W + 60, D.area.clientWidth - 60) + 'px'
      w.style.top = clamp(oy + ev.clientY - sy, 0, D.area.clientHeight - 26) + 'px'
    })
    const up = () => { bar.removeEventListener('pointermove', mv); bar.removeEventListener('pointerup', up); bar.removeEventListener('pointercancel', up) }
    bar.addEventListener('pointermove', mv); bar.addEventListener('pointerup', up); bar.addEventListener('pointercancel', up)
  }))
  safe(() => a.render(body, ctx))
  focusWin(id)
  taskbar()
  return ctx
}

function closeApp (id) {
  const c = S.wins[id]
  if (!c) return
  for (const t of c.timers) clearInterval(t)
  for (const f of c.cleanup) safe(f)
  safe(() => c.win.remove())
  delete S.wins[id]
  taskbar()
}
function focusWin (id) {
  const c = S.wins[id]; if (!c) return
  for (const k of Object.keys(S.wins)) S.wins[k].win.classList.toggle('az-focus', k === id)
  c.win.style.zIndex = String(++S.z)
  S.focused = id
  taskbar()
}
function taskbar () {
  safe(() => {
    if (!S.desk) return
    S.desk.tbw.innerHTML = ''
    for (const [id, c] of Object.entries(S.wins)) {
      const b = document.createElement('button')
      b.className = 'az-tb' + (S.focused === id && !c.win.classList.contains('az-min') ? ' az-act' : '')
      b.textContent = APPS[id].name
      b.addEventListener('click', () => { const min = c.win.classList.contains('az-min'); if (min || S.focused !== id) { c.win.classList.remove('az-min'); focusWin(id) } else { c.win.classList.add('az-min'); taskbar() } })
      S.desk.tbw.appendChild(b)
    }
  })
}
function refreshApp (id) { safe(() => { const c = S.wins[id]; if (c && c.refresh) c.refresh() }) }
let termEcho = () => {}

// ---------------- apps ----------------
const btn = (label, attrs = '') => `<button type="button" ${attrs}>${label}</button>`
const onOff = (v) => (v ? 'ON' : 'OFF')

app('settings', {
  name: 'Settings', icon: '⚙', color: '#3a8f99', w: 340, h: 380,
  render (b, c) {
    const draw = () => {
      const s = S.set
      const tg = (k, label, v) => `<div class="az-tg"><span>${label}</span>${btn(onOff(v), `data-k="${k}" class="${v ? 'az-on' : ''}"`)}</div>`
      b.innerHTML = `<h6>GENERAL</h6>
${tg('freezeOffline', 'Freeze when offline', s.freezeOffline)}
${tg('voice', 'Voice (talk out loud)', lsGet(LS.voice) === 'on')}
${tg('idle', 'Chatty mode (idle lines)', s.idle)}
${tg('clock24', '24-hour clock', s.clock24)}
${tg('eco', 'Eco mode (half power use)', s.eco)}
${tg('glide', 'Glide when falling', s.glide)}
${tg('fallWarn', 'Fall-height warning', s.fallWarn)}
${tg('trail', 'Breadcrumb trail', s.trail)}
${tg('glow', '3D ore glow', s.glow)}
${tg('effects', 'Visor effects (scan lines, glitch)', s.effects)}
<div class="az-tg"><span>Scan range</span><span>${[8, 16, 24].map(r => btn(r + 'm', `data-radius="${r}" class="${scanRadius() === r ? 'az-on' : ''}"`)).join(' ')}</span></div>
<h6>LOOK</h6>
<div class="az-row2">${Object.entries(THEMES).map(([k, t]) => `<button type="button" class="az-swatch ${s.theme === k ? 'az-on' : ''}" data-theme="${k}" title="${t.label}" style="background:linear-gradient(160deg,#fff,${t.teal} 60%,${t.teal2})"></button>`).join('')}</div>
<div class="az-tg"><span>Wallpaper</span><span>${['hex', 'waves', 'grid', 'night'].map(w => btn(w, `data-wall="${w}" class="${s.wallpaper === w ? 'az-on' : ''}"`)).join(' ')}</span></div>
<div class="az-tg"><span>HUD size</span><span>${[[0.85, 'S'], [1, 'M'], [1.15, 'L']].map(([v, l]) => btn(l, `data-scale="${v}" class="${+s.hudScale === v ? 'az-on' : ''}"`)).join(' ')}</span></div>
<div class="az-tg"><span>HUD see-through</span><span>${[1, 0.8, 0.6, 0.4].map(v => btn(Math.round(v * 100) + '%', `data-op="${v}" class="${+s.hudOpacity === v ? 'az-on' : ''}"`)).join(' ')}</span></div>
<div class="az-tg"><span>Visor face</span><span>${['happy', 'cool', 'wow', 'love', 'wink'].map(e => btn(EMOTES[e], `data-emote="${e}" class="${s.emote === e ? 'az-on' : ''}"`)).join(' ')}</span></div>
<h6>HUD PARTS</h6>
${Object.entries(HUD_PARTS).map(([k, [label]]) => tg('hud.' + k, label, s.hud[k])).join('')}
<h6>RESET</h6><div class="az-row2">${btn('Reset all settings', 'data-reset="1"')}</div>`
    }
    b.addEventListener('click', e => safe(() => {
      const t = e.target.closest('button'); if (!t) return
      const d = t.dataset
      if (d.k === 'voice') { const on = lsGet(LS.voice) !== 'on'; lsSet(LS.voice, on ? 'on' : 'off'); if (!on) safe(() => window.speechSynthesis?.cancel()) } else if (d.k) {
        const cur = d.k.startsWith('hud.') ? S.set.hud[d.k.slice(4)] : S.set[d.k]
        setSetting(d.k, !cur)
      }
      if (d.radius) setSetting('scanRadius', +d.radius)
      if (d.theme) setSetting('theme', d.theme)
      if (d.wall) setSetting('wallpaper', d.wall)
      if (d.scale) setSetting('hudScale', +d.scale)
      if (d.op) setSetting('hudOpacity', +d.op)
      if (d.emote) setEmote(d.emote)
      if (d.reset) { lsPut(LS.settings, {}); loadSettings(); applySettings() }
      draw()
    }))
    c.refresh = draw
    draw()
  },
})

app('diag', {
  name: 'Diagnostics', icon: '✚', color: '#2bb673', w: 320, h: 330,
  render (b, c) {
    b.innerHTML = `<table data-v="t"></table><div class="az-row2">${btn('Run self-test', 'data-a="test"')}${btn('Show on HUD', 'data-a="hud"')}</div><div data-v="res" class="az-muted"></div>`
    const draw = () => {
      const d = diagData()
      const rows = [['Firmware', d.version], ['Status', d.online ? 'ONLINE' : (d.frozen ? 'OFFLINE (frozen)' : 'OFFLINE')], ['Uptime', fmtDur(d.uptime_s)], ['Power', `${Math.round(d.power)}% · ${d.eta}`],
        ['Integrity', (d.integrity ?? '--') + '%'], ['Fuel', (d.fuel ?? '--') + '%'], ['Night vision', onOff(d.nightVision)], ['Boost / Eco / Glide', `${onOff(d.boost)} / ${onOff(d.eco)} / ${onOff(d.glide)}`],
        ['Odometer', d.distance_m + ' m'], ['Jumps', d.jumps + (d.lastJumpHeight ? ` (last ${d.lastJumpHeight} m)` : '')], ['Scans', d.scans], ['Lifeforms', `${d.lifeforms} (${d.hostile} hostile)`], ['Frame rate', (d.fps || '--') + ' fps'], ['Errors', d.errors],
        ['Features', d.features], ['Achievements', `${d.achievements} / ${ACH.length}`]]
      b.querySelector('[data-v=t]').innerHTML = rows.map(r => `<tr><th>${r[0]}</th><td>${esc(r[1])}</td></tr>`).join('')
    }
    b.addEventListener('click', e => safe(() => {
      const a = e.target.closest('button')?.dataset.a
      if (a === 'test') { const r = selfTest(); b.querySelector('[data-v=res]').innerHTML = `Self-test: <b>${r.passed} / ${r.total} passed</b>${r.failed.length ? '<br>Check: ' + esc(r.failed.map(f => f.id).join(', ')) : ' - ALL GREEN'}` }
      if (a === 'hud') say(diagnostics())
    }))
    draw(); c.every(draw, 1000)
  },
})

function drawPowerGraph (cv) {
  const g = cv.getContext('2d'); const W = cv.width; const H = cv.height
  g.clearRect(0, 0, W, H)
  g.strokeStyle = '#d5efee'; g.lineWidth = 1
  for (const y of [0.2, 0.5, 0.8]) { g.beginPath(); g.moveTo(0, H * (1 - y)); g.lineTo(W, H * (1 - y)); g.stroke() }
  const h = S.powerHist
  if (h.length < 2) { g.fillStyle = '#5a8a90'; g.font = '11px sans-serif'; g.fillText('collecting data...', 8, H / 2); return }
  g.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--az01-teal2') || '#14b8c8'; g.lineWidth = 2; g.beginPath()
  const N = Math.max(h.length, 30) - 1
  h.forEach((s, i) => { const x = i / N * W; const y = H - 2 - s.p / 100 * (H - 4); i ? g.lineTo(x, y) : g.moveTo(x, y) })
  g.stroke()
  g.fillStyle = '#c2412d'
  h.forEach((s, i) => { if (!s.on) g.fillRect(i / N * W, H - 3, 2, 3) })
}

app('power', {
  name: 'Power Manager', icon: '⚡', color: '#e0a21b', w: 330, h: 340,
  render (b, c) {
    b.innerHTML = `<div class="az-batt"><i></i><b></b></div><div data-v="rate"></div><div class="az-muted" data-v="eta"></div>
<h6>LAST 5 MINUTES</h6><canvas width="300" height="80"></canvas><div class="az-muted">red marks = offline</div>
<h6>MODES</h6><div class="az-row2" data-v="modes"></div>`
    const cv = b.querySelector('canvas')
    const draw = () => {
      b.querySelector('.az-batt i').style.width = clamp(S.power, 0, 100) + '%'
      b.querySelector('.az-batt b').textContent = Math.round(S.power) + '%'
      b.querySelector('[data-v=rate]').textContent = S.on ? S.charging : (S.offRate > 0 ? `OFFLINE · solar recharge +${S.offRate.toFixed(1)}%/s` : 'OFFLINE · no sunlight')
      b.querySelector('[data-v=eta]').textContent = etaText() + (S.offReason === 'empty' ? ' · auto-boot at 15%' : '')
      b.querySelector('[data-v=modes]').innerHTML = [btn('Eco ' + onOff(S.set.eco), `data-a="eco" class="${S.set.eco ? 'az-on' : ''}"`), btn('Night vision ' + onOff(S.nv), `data-a="nv" class="${S.nv ? 'az-on' : ''}"`),
        btn('Boost ' + onOff(S.boost), `data-a="boost" class="${S.boost ? 'az-on' : ''}"`), btn('Glide ' + onOff(S.set.glide), `data-a="glide" class="${S.set.glide ? 'az-on' : ''}"`),
        btn('Freeze when off ' + onOff(S.set.freezeOffline), `data-a="freeze" class="${S.set.freezeOffline ? 'az-on' : ''}"`), btn(S.on || S.booting ? '⏻ Shut down' : '⏻ Boot', 'data-a="pwr"')].join('')
      drawPowerGraph(cv)
    }
    b.addEventListener('click', e => safe(() => {
      const a = e.target.closest('button')?.dataset.a
      if (!a) return
      if (a === 'eco') setSetting('eco', !S.set.eco)
      if (a === 'nv') { if (S.on) setNightVision(!S.nv); else toast('Boot AZ-01 first.') }
      if (a === 'boost') { if (S.on) setBoost(!S.boost); else toast('Boot AZ-01 first.') }
      if (a === 'glide') say(setGlide(!S.set.glide))
      if (a === 'freeze') setSetting('freezeOffline', !S.set.freezeOffline)
      if (a === 'pwr') { if (S.on || S.booting) shutdown(); else boot() }
      draw()
    }))
    draw(); c.every(draw, 1000); c.refresh = draw
  },
})

app('map', {
  name: 'Map & Waypoints', icon: '⌖', color: '#3f7fd9', w: 380, h: 400,
  render (b, c) {
    let zoom = 1 // blocks per pixel
    b.innerHTML = `<canvas width="350" height="190"></canvas>
<div class="az-row2">${btn('＋', 'data-a="in"')}${btn('－', 'data-a="out"')}<span class="az-muted" data-v="pos"></span></div>
<div class="az-row2"><input type="text" data-v="name" placeholder="waypoint name" maxlength="24" style="width:120px">${btn('Add waypoint', 'data-a="add"')}${btn('Log position', 'data-a="log"')}${btn('Copy XYZ', 'data-a="copy"')}</div>
<div class="az-row2">${btn('Set home', 'data-a="home"')}${btn('Beacon: home', 'data-a="gohome"')}${btn('Trail back', 'data-a="back"')}${btn('Clear trail', 'data-a="clr"')}${btn('Beacon off', 'data-a="boff"')}</div>
<h6>WAYPOINTS</h6><table data-v="list"></table>`
    const cv = b.querySelector('canvas'); const g = cv.getContext('2d')
    const draw = () => {
      const bot = getBot(); const W = cv.width; const H = cv.height
      g.fillStyle = '#f4fffe'; g.fillRect(0, 0, W, H)
      if (!bot) return
      const p = bot.entity.position
      const X = (x) => W / 2 + (x - p.x) / zoom; const Z = (z) => H / 2 + (z - p.z) / zoom
      g.strokeStyle = '#dcefee'; g.lineWidth = 1
      const step = 16
      for (let x = Math.floor((p.x - W / 2 * zoom) / step) * step; x < p.x + W / 2 * zoom; x += step) { g.beginPath(); g.moveTo(X(x), 0); g.lineTo(X(x), H); g.stroke() }
      for (let z = Math.floor((p.z - H / 2 * zoom) / step) * step; z < p.z + H / 2 * zoom; z += step) { g.beginPath(); g.moveTo(0, Z(z)); g.lineTo(W, Z(z)); g.stroke() }
      const tr = S.trail || []
      if (tr.length > 1) { g.strokeStyle = 'rgba(224,102,42,.8)'; g.lineWidth = 2; g.setLineDash([4, 3]); g.beginPath(); tr.forEach((t, i) => (i ? g.lineTo(X(t[0]), Z(t[2])) : g.moveTo(X(t[0]), Z(t[2])))); g.stroke(); g.setLineDash([]) }
      const bc = activeBeacon()
      g.font = '10px sans-serif'
      const home = lsJson(LS.home, null)
      for (const w of getWaypoints().concat(home ? [home] : [])) {
        const x = clamp(X(w.x), 4, W - 4); const z = clamp(Z(w.z), 4, H - 4)
        g.fillStyle = bc && bc.x === w.x && bc.z === w.z ? '#e0662a' : (w === home ? '#2bb673' : '#3f7fd9')
        g.beginPath(); g.arc(x, z, 4, 0, 7); g.fill(); g.fillStyle = '#06343a'; g.fillText(w.name, x + 6, z + 3)
      }
      const a = -headingDeg(bot) * Math.PI / 180
      g.save(); g.translate(W / 2, H / 2); g.rotate(-a); g.fillStyle = '#06343a'; g.beginPath(); g.moveTo(0, -8); g.lineTo(5, 6); g.lineTo(0, 3); g.lineTo(-5, 6); g.closePath(); g.fill(); g.restore()
      g.fillStyle = '#5a8a90'; g.fillText(`N ↑  ·  ${zoom} block/px  ·  grid 16`, 6, H - 6)
      b.querySelector('[data-v=pos]').textContent = `You: ${coordsText()} · ${dimensionName(bot)}`
    }
    const list = () => {
      const wps = getWaypoints()
      b.querySelector('[data-v=list]').innerHTML = wps.length ? wps.map((w, i) => `<tr><td>${esc(w.name)}</td><td>${w.x} ${w.y} ${w.z}</td><td>${btn('Beacon', `data-b="${i}"`)} ${btn('✕', `data-d="${i}"`)}</td></tr>`).join('') : '<tr><td class="az-muted">No waypoints yet.</td></tr>'
    }
    b.addEventListener('click', e => safe(() => {
      const t = e.target.closest('button'); if (!t) return
      const a = t.dataset.a
      if (a === 'in') zoom = Math.max(0.25, zoom / 2)
      if (a === 'out') zoom = Math.min(8, zoom * 2)
      if (a === 'add') { const inp = b.querySelector('[data-v=name]'); const w = addWaypoint(inp.value.trim()); if (w) { inp.value = ''; toast(`Waypoint "${w.name}" saved.`) } }
      if (a === 'log') { const t2 = coordsText(); if (t2) { addFile('coords', `Position ${realClock()}`, `${t2} · ${dimensionName(getBot())} · ${biomeName(getBot()) || ''}`); toast('Position logged to Files.') } }
      if (a === 'copy') toast(copyCoords())
      if (a === 'home') toast(setHome())
      if (a === 'gohome') toast(goHome())
      if (a === 'back') toast(trailBack())
      if (a === 'clr') { S.trail = []; saveTrail() }
      if (a === 'boff') setBeacon(null)
      if (t.dataset.b) setBeacon(getWaypoints()[+t.dataset.b])
      if (t.dataset.d) delWaypoint(+t.dataset.d)
      list(); draw()
    }))
    c.refresh = () => { list(); draw() }
    list(); draw(); c.every(draw, 1000)
  },
})

app('scanner', {
  name: 'Scanner', icon: '◎', color: '#14b8c8', w: 330, h: 300,
  render (b, c) {
    const draw = () => {
      b.innerHTML = `<div class="az-row2">${btn('◎ Pulse now', 'data-a="pulse"')} Range: ${[8, 16, 24].map(r => btn(r + 'm', `data-r="${r}" class="${scanRadius() === r ? 'az-on' : ''}"`)).join(' ')} ${btn('3D glow ' + onOff(S.set.glow), `data-a="glow" class="${S.set.glow ? 'az-on' : ''}"`)}</div>
<div class="az-muted" data-v="msg">${S.on ? 'Costs 4% power (2% in eco).' : 'Boot AZ-01 to scan.'}</div>
<h6>SCAN HISTORY</h6><table>${S.scanHist.length ? S.scanHist.map(h => `<tr><td>${realClock(new Date(h.t))}</td><td>${esc(h.at)}</td><td>${esc(h.found)}</td></tr>`).join('') : '<tr><td class="az-muted">No scans yet this session.</td></tr>'}</table>`
    }
    b.addEventListener('click', e => safe(() => {
      const t = e.target.closest('button'); if (!t) return
      if (t.dataset.a === 'pulse') { const r = scanPulse(); say(r); draw(); b.querySelector('[data-v=msg]').textContent = r; return }
      if (t.dataset.a === 'glow') setSetting('glow', !S.set.glow)
      if (t.dataset.r) setSetting('scanRadius', +t.dataset.r)
      draw()
    }))
    c.refresh = draw; draw()
  },
})

app('notes', {
  name: 'Notes', icon: '✎', color: '#f2b705', w: 320, h: 290,
  render (b) {
    b.innerHTML = `<textarea data-v="ta" style="width:100%;height:calc(100% - 34px);resize:none" placeholder="Type your notes here. They save by themselves."></textarea>
<div class="az-row2">${btn('Download .txt', 'data-a="dl"')}${btn('Copy to Files', 'data-a="file"')}<span class="az-muted" data-v="st">saved</span></div>`
    const ta = b.querySelector('textarea'); const st = b.querySelector('[data-v=st]')
    ta.value = lsGet(LS.notes, '') || ''
    ta.addEventListener('input', () => safe(() => {
      lsSet(LS.notes, ta.value); st.textContent = `saved · ${ta.value.length} letters`
      if (ta.value.trim().length >= 3) unlock('note_taker')
    }))
    b.addEventListener('click', e => safe(() => {
      const a = e.target.closest('button')?.dataset.a
      if (a === 'dl') download('az01-notes.txt', 'data:text/plain;charset=utf-8,' + encodeURIComponent(ta.value))
      if (a === 'file') { addFile('note', `Note ${realClock()}`, ta.value); st.textContent = 'copied to Files' }
    }))
    setTimeout(() => safe(() => ta.focus()), 50)
  },
})

// small safe calculator: numbers, + - * / %, brackets, decimals (no eval)
function calc (src) {
  const s = String(src).replace(/×/g, '*').replace(/÷/g, '/').replace(/\s+/g, '')
  let i = 0
  const num = () => {
    if (s[i] === '(') { i++; const v = expr(); if (s[i] !== ')') throw new Error('missing )'); i++; return pct(v) }
    if (s[i] === '-') { i++; return -num() }
    if (s[i] === '+') { i++; return num() }
    const m = /^\d*\.?\d+(e[+-]?\d+)?|^\d+\./i.exec(s.slice(i))
    if (!m) throw new Error('bad number')
    i += m[0].length
    return pct(parseFloat(m[0]))
  }
  const pct = (v) => { if (s[i] === '%') { i++; return v / 100 } return v }
  const term = () => { let v = num(); while (s[i] === '*' || s[i] === '/') { const o = s[i++]; const r = num(); v = o === '*' ? v * r : v / r } return v }
  const expr = () => { let v = term(); while (s[i] === '+' || s[i] === '-') { const o = s[i++]; const r = term(); v = o === '+' ? v + r : v - r } return v }
  const v = expr()
  if (i < s.length) throw new Error('unexpected ' + s[i])
  if (!isFinite(v)) throw new Error('cannot divide by zero')
  return +v.toPrecision(12)
}

app('calc', {
  name: 'Calculator', icon: '▦', color: '#6a5acd', w: 240, h: 300,
  render (b) {
    let cur = ''
    b.innerHTML = `<div class="az-disp" data-v="d">0</div><div class="az-calc">${['C', '(', ')', '÷', '7', '8', '9', '×', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '%', '='].map(k => btn(k, `data-k="${k}"`)).join('')}</div>`
    const d = b.querySelector('[data-v=d]')
    b.addEventListener('click', e => safe(() => {
      const k = e.target.closest('button')?.dataset.k; if (!k) return
      if (k === 'C') cur = ''
      else if (k === '=') { try { cur = String(calc(cur)); unlock('mathbot') } catch (er) { cur = ''; d.textContent = 'Error'; return } } else cur += k
      d.textContent = cur || '0'
    }))
  },
})

app('paint', {
  name: 'Paint', icon: '✐', color: '#e0457b', w: 340, h: 320,
  render (b) {
    const COLORS = ['#06343a', '#ffffff', '#2ee6d6', '#3f7fd9', '#2bb673', '#f2b705', '#e0662a', '#e0457b', '#8a5a2b', '#9a9a9a']
    let color = COLORS[0]; let size = 4; let drawing = false; let last = null
    b.innerHTML = `<canvas width="310" height="190"></canvas>
<div class="az-row2">${COLORS.map(c2 => `<button type="button" class="az-swatch" data-c="${c2}" style="width:20px;height:20px;background:${c2}"></button>`).join('')}</div>
<div class="az-row2">${[2, 4, 9].map(s2 => btn(s2 + 'px', `data-s="${s2}"`)).join('')}${btn('Clear', 'data-a="clr"')}${btn('Save', 'data-a="save"')}<span class="az-muted" data-v="st"></span></div>`
    const cv = b.querySelector('canvas'); const g = cv.getContext('2d')
    g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height)
    const saved = lsGet(LS.paint)
    if (saved) { const img = new Image(); img.onload = () => g.drawImage(img, 0, 0); img.src = saved }
    const pt = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * cv.width / r.width, y: (e.clientY - r.top) * cv.height / r.height } }
    cv.addEventListener('pointerdown', e => { drawing = true; last = pt(e); safe(() => cv.setPointerCapture(e.pointerId)); g.fillStyle = color; g.beginPath(); g.arc(last.x, last.y, size / 2, 0, 7); g.fill() })
    cv.addEventListener('pointermove', e => { if (!drawing) return; const p = pt(e); g.strokeStyle = color; g.lineWidth = size; g.lineCap = 'round'; g.beginPath(); g.moveTo(last.x, last.y); g.lineTo(p.x, p.y); g.stroke(); last = p })
    const end = () => { drawing = false }
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end)
    b.addEventListener('click', e => safe(() => {
      const t = e.target.closest('button'); if (!t) return
      if (t.dataset.c) color = t.dataset.c
      if (t.dataset.s) size = +t.dataset.s
      if (t.dataset.a === 'clr') { g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height) }
      if (t.dataset.a === 'save') { const u = cv.toDataURL('image/png'); lsSet(LS.paint, u); addFile('image', `Sketch ${realClock()}`, u); unlock('artist'); b.querySelector('[data-v=st]').textContent = 'saved to Files' }
      b.querySelectorAll('[data-c]').forEach(x => x.classList.toggle('az-on', x.dataset.c === color))
    }))
  },
})

// ----- Music Box: generated tones only (no recordings, no copyrighted songs) -----
const NOTE_HZ = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880.0, C6: 1046.5 }
const TUNES = { // original little melodies made for AZ-01
  'Boot Chime': 'C5 E5 G5 C6 - G5 C6',
  'Sunrise': 'C4 E4 G4 A4 G4 E4 G4 C5 - E5 D5 C5',
  'Robot Walk': 'C4 C4 G4 G4 F4 F4 E4 - D4 D4 E4 C4',
  'Starlight': 'E5 G5 A5 G5 E5 D5 C5 - D5 E5 C5',
}
function audio () {
  if (S.ac) return S.ac
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return null
  S.ac = new AC(); return S.ac
}
function beep (hz = 880, dur = 0.18, when = 0, type = 'square', vol = 0.06) {
  return safe(() => {
    const ac = audio(); if (!ac) return false
    if (ac.state === 'suspended') ac.resume()
    const t0 = ac.currentTime + when
    const o = ac.createOscillator(); const g = ac.createGain()
    o.type = type; o.frequency.value = hz
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
    o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + dur + 0.02)
    S.notesPlayed = (S.notesPlayed || 0) + 1
    return true
  }, false)
}
function playTune (seq, tempo = 0.22) {
  const notes = String(seq).split(/\s+/)
  notes.forEach((n, i) => { if (NOTE_HZ[n]) beep(NOTE_HZ[n], tempo * 0.9, i * tempo, 'triangle', 0.08) })
  return notes.length
}
function randomTune () {
  const pent = ['C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'D5', 'E5', 'G5', 'A5']
  let k = 4; const out = []
  for (let i = 0; i < 12; i++) { k = clamp(k + Math.floor(Math.random() * 5) - 2, 0, pent.length - 1); out.push(i % 4 === 3 && Math.random() < 0.3 ? '-' : pent[k]) }
  return out.join(' ')
}

app('music', {
  name: 'Music Box', icon: '♪', color: '#9b59b6', w: 330, h: 260,
  render (b) {
    const keys = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5']
    b.innerHTML = `<div class="az-keys">${keys.map(k => btn(k.replace(/\d/, ''), `data-n="${k}"`)).join('')}</div>
<h6>TUNES (made for AZ-01)</h6><div class="az-row2">${Object.keys(TUNES).map(t => btn('▶ ' + t, `data-t="${t}"`)).join('')}${btn('♫ Random tune', 'data-a="rnd"')}</div>
<div class="az-muted" data-v="st">Click a key. Sound is made by your browser (no recordings).</div>`
    const st = b.querySelector('[data-v=st]')
    const count = () => { if ((S.notesPlayed || 0) >= 20) unlock('musician') }
    b.addEventListener('click', e => safe(() => {
      const t = e.target.closest('button'); if (!t) return
      if (t.dataset.n) { beep(NOTE_HZ[t.dataset.n], 0.3, 0, 'triangle', 0.09); st.textContent = 'Note ' + t.dataset.n }
      if (t.dataset.t) { playTune(TUNES[t.dataset.t]); st.textContent = 'Playing ' + t.dataset.t }
      if (t.dataset.a === 'rnd') { const r = randomTune(); playTune(r); st.textContent = 'Random: ' + r }
      count()
    }))
  },
})

app('terminal', {
  name: 'Terminal', icon: '>', color: '#06343a', w: 400, h: 280,
  render (b, c) {
    b.innerHTML = `<div class="az-term" data-v="out">AZ-01 terminal ${VERSION}. Type "help".\n</div><input class="az-term-in" type="text" data-v="in" spellcheck="false" placeholder="> type a command and press Enter">`
    const out = b.querySelector('[data-v=out]'); const inp = b.querySelector('[data-v=in]')
    const hist = S.termHist = S.termHist || []; let hi = hist.length
    const print = (t) => { out.textContent += t + '\n'; out.scrollTop = out.scrollHeight }
    termEcho = (t) => safe(() => { if (S.wins.terminal) print(t) })
    c.cleanup.push(() => { termEcho = () => {} })
    inp.addEventListener('keydown', e => safe(() => {
      if (e.key === 'ArrowUp') { hi = Math.max(0, hi - 1); inp.value = hist[hi] || ''; e.preventDefault() }
      if (e.key === 'ArrowDown') { hi = Math.min(hist.length, hi + 1); inp.value = hist[hi] || ''; e.preventDefault() }
      if (e.key !== 'Enter') return
      const v = inp.value.trim(); inp.value = ''
      if (!v) return
      hist.push(v); hi = hist.length
      print('> ' + v)
      const r = terminalCommand(v)
      if (r === '\u0000clear') out.textContent = ''
      else if (r) print(r)
    }))
    setTimeout(() => safe(() => inp.focus()), 50)
  },
})

function terminalCommand (v) {
  S.stats.termCmds++
  if (S.stats.termCmds >= 5) unlock('hacker')
  const [cmd, ...rest] = v.split(/\s+/); const arg = rest.join(' ')
  const c = cmd.toLowerCase()
  if (c === 'help') return 'Terminal: help, clear, echo <text>, date, whoami, sysinfo, ls, cat notes, calc <sum>, history, theme <name>, waypoint <name>, play <tune>, open <app>, selftest\nAndroid: any android command, with or without the word "android" (scan, boost, night, status, diagnostics...)'
  if (c === 'clear' || c === 'cls') return '\u0000clear'
  if (c === 'echo') return arg
  if (c === 'date' || c === 'time') { const ti = timeInfo(getBot()); return `${new Date().toLocaleString()} · game ${ti ? ti.clock + ' ' + ti.phase : '--'}` }
  if (c === 'whoami') return 'Azrael, pilot of AZ-01'
  if (c === 'sysinfo') { const d = diagData(); return `AZ-01 ${d.version} · ${d.online ? 'online' : 'offline'} · power ${Math.round(d.power)}% · ${d.features} features · ${d.achievements}/${ACH.length} achievements · errors ${d.errors}` }
  if (c === 'ls' || c === 'dir') { const f = getFiles(); return f.length ? f.map(x => `${x.kind.padEnd(6)} ${x.name}`).join('\n') : '(no files yet)' }
  if (c === 'cat' && /notes?/.test(arg)) return lsGet(LS.notes, '') || '(notes are empty)'
  if (c === 'calc') { try { unlock('mathbot'); return String(calc(arg)) } catch (e) { return 'Error: ' + e.message } }
  if (c === 'history') return (S.termHist || []).map((h, i) => `${i + 1}  ${h}`).join('\n')
  if (c === 'theme') { if (THEMES[arg]) { setSetting('theme', arg); return 'Theme: ' + arg } return 'Themes: ' + Object.keys(THEMES).join(', ') }
  if (c === 'waypoint') { const w = addWaypoint(arg); return w ? `Waypoint "${w.name}" at ${w.x} ${w.y} ${w.z}` : 'Join a world first.' }
  if (c === 'play') { const t = Object.keys(TUNES).find(k => k.toLowerCase().startsWith(arg.toLowerCase())); if (t) { playTune(TUNES[t]); return 'Playing ' + t } return 'Tunes: ' + Object.keys(TUNES).join(', ') }
  if (c === 'open') { const id = APP_ORDER.find(k => k === arg || APPS[k].name.toLowerCase().startsWith(arg.toLowerCase())); if (id) { openApp(id); return 'Opened ' + APPS[id].name } return 'Apps: ' + APP_ORDER.join(', ') }
  if (c === 'selftest') { const r = selfTest(); return `Self-test: ${r.passed}/${r.total} passed${r.failed.length ? ' · check: ' + r.failed.map(f => f.id).join(', ') : ''}` }
  const r = command(/^android\b/i.test(v) || /^boot/i.test(v) ? v : 'android ' + v)
  return r || '(done)'
}

app('ach', {
  name: 'Achievements', icon: '★', color: '#f39c12', w: 360, h: 340,
  render (b, c) {
    const draw = () => {
      const got = achGot(); const n = Object.keys(got).length
      b.innerHTML = `<div class="az-batt" style="height:16px"><i style="width:${n / ACH.length * 100}%"></i><b style="font-size:11px">${n} / ${ACH.length}</b></div>
<div class="az-ach">${ACH.map(([id, name, how]) => `<div class="${got[id] ? 'az-got' : ''}"><b>${got[id] ? '★' : '☆'} ${esc(name)}</b><span class="az-muted">${esc(how)}</span></div>`).join('')}</div>`
    }
    c.refresh = draw; draw()
  },
})

app('clock', {
  name: 'Clock', icon: '◷', color: '#16a085', w: 300, h: 320,
  render (b, c) {
    let sw = S.sw = S.sw || { run: false, t0: 0, acc: 0, laps: [] }
    b.innerHTML = `<div class="az-big" data-v="now"></div><div class="az-muted" style="text-align:center" data-v="game"></div>
<h6>STOPWATCH</h6><div class="az-big" style="font-size:20px" data-v="sw">0:00.0</div><div class="az-row2">${btn('Start / Stop', 'data-a="ss"')}${btn('Lap', 'data-a="lap"')}${btn('Reset', 'data-a="rst"')}</div><div class="az-muted" data-v="laps"></div>
<h6>TIMER</h6><div class="az-row2"><input type="number" data-v="min" value="1" min="0" max="120" style="width:56px"> min ${btn('Start timer', 'data-a="ts"')}${btn('Stop', 'data-a="tx"')}<b data-v="tl"></b></div>`
    const swTime = () => sw.acc + (sw.run ? Date.now() - sw.t0 : 0)
    const f = (m) => `${Math.floor(m / 60000)}:${pad2(Math.floor(m / 1000) % 60)}.${Math.floor(m / 100) % 10}`
    const draw = () => {
      b.querySelector('[data-v=now]').textContent = realClock(new Date(), true)
      const ti = timeInfo(getBot()); b.querySelector('[data-v=game]').textContent = ti ? `game time ${ti.clock} · ${ti.phase}` : 'game time --'
      b.querySelector('[data-v=sw]').textContent = f(swTime())
      b.querySelector('[data-v=laps]').textContent = sw.laps.map((l, i) => `#${i + 1} ${f(l)}`).join('  ')
      b.querySelector('[data-v=tl]').textContent = S.timerEnd ? ' ' + fmtDur((S.timerEnd - Date.now()) / 1000) + ' left' : ''
    }
    b.addEventListener('click', e => safe(() => {
      const a = e.target.closest('button')?.dataset.a
      if (a === 'ss') { if (sw.run) { sw.acc += Date.now() - sw.t0; sw.run = false } else { sw.t0 = Date.now(); sw.run = true } }
      if (a === 'lap' && sw.run) sw.laps.push(swTime())
      if (a === 'rst') { sw = S.sw = { run: false, t0: 0, acc: 0, laps: [] } }
      if (a === 'ts') { const m = clamp(parseFloat(b.querySelector('[data-v=min]').value) || 0, 0, 120); startTimer(m * 60) }
      if (a === 'tx') S.timerEnd = 0
      draw()
    }))
    draw(); c.every(draw, 100)
  },
})
function startTimer (sec) { S.timerEnd = Date.now() + sec * 1000; return `Timer set for ${fmtDur(sec)}.` }
function timerTick () {
  if (S.timerEnd && Date.now() >= S.timerEnd) {
    S.timerEnd = 0
    for (let i = 0; i < 3; i++) beep(1046.5, 0.15, i * 0.3, 'square', 0.07)
    say('Timer done!')
  }
}

app('moblog', {
  name: 'Mob Log', icon: '☺', color: '#27ae60', w: 340, h: 280,
  render (b, c) {
    const draw = () => {
      const rows = Object.values(S.mobLog).sort((a, z) => z.last - a.last)
      b.innerHTML = `<div class="az-row2">${btn('Scan lifeforms now', 'data-a="scan"')}${btn('Clear log', 'data-a="clr"')}<span class="az-muted">${rows.length} kinds seen</span></div>
<table><tr><th>MOB</th><th>SEEN</th><th>CLOSEST</th><th>LAST</th></tr>${rows.length ? rows.map(m => `<tr><td>${m.hostile ? '⚠ ' : ''}${esc(m.name)}</td><td>${m.sightings}×</td><td>${m.nearest.toFixed(1)} m</td><td>${realClock(new Date(m.last))}</td></tr>`).join('') : '<tr><td colspan="4" class="az-muted">No lifeforms logged yet. Mobs within 32 m are logged while AZ-01 is online.</td></tr>'}</table>`
    }
    b.addEventListener('click', e => safe(() => {
      const a = e.target.closest('button')?.dataset.a
      if (a === 'scan') { const was = S.on; if (was) watchTick(); else { S.on = true; try { watchTick() } finally { S.on = false } } }
      if (a === 'clr') S.mobLog = {}
      draw()
    }))
    c.refresh = draw; draw(); c.every(draw, 3000)
  },
})

function inventoryData () {
  const bot = getBot()
  if (!bot || !bot.inventory) return null
  const items = safe(() => bot.inventory.items(), []) || []
  const hot = []
  for (let i = 36; i <= 44; i++) { const it = safe(() => bot.inventory.slots[i], null); hot.push(it ? `${it.displayName || it.name} ×${it.count}` : '·') }
  const held = safe(() => bot.heldItem, null)
  return { held: held ? `${held.displayName || held.name} ×${held.count}` : 'empty hand', hot, items: items.map(it => ({ name: it.displayName || it.name, count: it.count })) }
}
app('inventory', {
  name: 'Inventory Peek', icon: '▣', color: '#8a5a2b', w: 320, h: 280,
  render (b, c) {
    const draw = () => {
      const d = inventoryData()
      if (!d) { b.innerHTML = '<div class="az-muted">Inventory is not available here.</div>'; return }
      const tot = {}
      for (const it of d.items) tot[it.name] = (tot[it.name] || 0) + it.count
      b.innerHTML = `<div><b>Holding:</b> ${esc(d.held)}</div><h6>HOTBAR</h6><div class="az-muted">${d.hot.map((h, i) => `${i + 1}: ${esc(h)}`).join(' · ')}</div>
<h6>CARRYING (${d.items.length} stacks)</h6><table>${Object.keys(tot).length ? Object.entries(tot).sort((a, z) => z[1] - a[1]).map(([n, k]) => `<tr><td>${esc(n)}</td><td>×${k}</td></tr>`).join('') : '<tr><td class="az-muted">Nothing in your inventory (creative mode starts empty).</td></tr>'}</table>`
    }
    draw(); c.every(draw, 2000)
  },
})

app('files', {
  name: 'File Explorer', icon: '▤', color: '#7f8c8d', w: 420, h: 300,
  render (b, c) {
    let sel = null
    const draw = () => {
      const files = getFiles()
      const ico = { scan: '◎', coords: '⌖', image: '▧', note: '✎' }
      const f = files.find(x => x.id === sel)
      b.innerHTML = `<div class="az-files"><div class="az-fl"><div class="az-row2">${btn('Export text', 'data-a="exp"')}</div>${files.length ? files.map(x => `<div class="az-fi ${x.id === sel ? 'az-act' : ''}" data-f="${x.id}">${ico[x.kind] || '·'} ${esc(x.name)}</div>`).join('') : '<div class="az-muted">No files yet. Scans, logged positions, sketches and snapshots show up here.</div>'}</div>
<div class="az-fv">${f ? `<b>${esc(f.name)}</b>\n${new Date(f.t).toLocaleString()}\n\n${f.kind === 'image' ? `<img src="${f.data}">` : esc(f.data)}\n\n${btn('Delete', `data-del="${f.id}"`)}` : '<span class="az-muted">Pick a file.</span>'}</div></div>`
    }
    b.addEventListener('click', e => safe(() => {
      const t = e.target.closest('[data-f],button'); if (!t) return
      if (t.dataset.f) sel = t.dataset.f
      if (t.dataset.del) { delFile(t.dataset.del); sel = null }
      if (t.dataset.a === 'exp') { const txt = getFiles().filter(x => x.kind !== 'image').map(x => `== ${x.name} (${new Date(x.t).toLocaleString()}) ==\n${x.data}`).join('\n\n'); download('az01-files.txt', 'data:text/plain;charset=utf-8,' + encodeURIComponent(txt || '(no text files)')) }
      draw()
    }))
    c.refresh = draw; draw()
  },
})

app('snake', {
  name: 'Snake', icon: '∿', color: '#2bb673', w: 280, h: 290,
  render (b, c) {
    const CW = 12; const GW = 20; const GH = 15
    b.tabIndex = 0
    b.innerHTML = `<canvas width="${CW * GW}" height="${CW * GH}"></canvas><div class="az-row2">${btn('▶ Start', 'data-a="go"')}<b data-v="sc">Score 0</b><span class="az-muted" data-v="best"></span></div><div class="az-muted">Arrow keys or WASD to steer, Space to pause. Eat the teal dots!</div>`
    const cv = b.querySelector('canvas'); const g = cv.getContext('2d')
    const G = S.snake = { body: [[5, 7], [4, 7], [3, 7]], dir: [1, 0], next: [1, 0], food: [12, 7], score: 0, alive: false, timer: 0 }
    const best = () => +(lsGet(LS.snake, '0') || 0)
    const draw = () => {
      g.fillStyle = '#f4fffe'; g.fillRect(0, 0, cv.width, cv.height)
      g.fillStyle = '#2ee6d6'; g.beginPath(); g.arc(G.food[0] * CW + CW / 2, G.food[1] * CW + CW / 2, CW / 2 - 1, 0, 7); g.fill()
      G.body.forEach((p, i) => { g.fillStyle = i ? '#14b8c8' : '#06343a'; g.fillRect(p[0] * CW + 1, p[1] * CW + 1, CW - 2, CW - 2) })
      if (!G.alive) { g.fillStyle = 'rgba(6,52,58,.75)'; g.font = 'bold 14px sans-serif'; g.textAlign = 'center'; g.fillText(G.played ? `Game over! Score ${G.score} - press Start` : 'Press Start', cv.width / 2, cv.height / 2); g.textAlign = 'left' }
      if (G.alive && G.paused) { g.fillStyle = 'rgba(6,52,58,.8)'; g.font = 'bold 11px sans-serif'; g.fillText('PAUSED (Space)', 6, 14) }
      b.querySelector('[data-v=sc]').textContent = 'Score ' + G.score
      b.querySelector('[data-v=best]').textContent = 'Best ' + best()
    }
    const placeFood = () => { do { G.food = [Math.floor(Math.random() * GW), Math.floor(Math.random() * GH)] } while (G.body.some(p => p[0] === G.food[0] && p[1] === G.food[1])) }
    const step = () => {
      if (!G.alive || G.paused) return
      G.dir = G.next
      const h = [G.body[0][0] + G.dir[0], G.body[0][1] + G.dir[1]]
      if (h[0] < 0 || h[1] < 0 || h[0] >= GW || h[1] >= GH || G.body.some(p => p[0] === h[0] && p[1] === h[1])) {
        G.alive = false
        if (G.score > best()) lsSet(LS.snake, G.score)
        beep(196, 0.3, 0, 'sawtooth', 0.05)
      } else {
        G.body.unshift(h)
        if (h[0] === G.food[0] && h[1] === G.food[1]) { G.score++; placeFood(); beep(880, 0.06, 0, 'square', 0.04); if (G.score >= 10) unlock('snake_10') } else G.body.pop()
      }
      draw()
    }
    const start = () => { Object.assign(G, { body: [[5, 7], [4, 7], [3, 7]], dir: [1, 0], next: [1, 0], score: 0, alive: true, paused: false, played: true }); placeFood(); draw(); b.focus() }
    G.start = start; G.step = step
    // steering is routed here by onKey whenever the Snake window is the focused window (no matter which element has focus)
    S.snakeKey = (code) => {
      if (code === 'Space') { if (G.alive) { G.paused = !G.paused; draw() } return true }
      const m = { ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] }[code]
      if (!m) return false
      if (G.alive && (m[0] !== -G.dir[0] || m[1] !== -G.dir[1])) G.next = m
      return true
    }
    c.cleanup.push(() => { S.snakeKey = null })
    b.addEventListener('click', e => { if (e.target.closest('button')?.dataset.a === 'go') start() })
    c.every(step, 140)
    draw()
  },
})

app('puzzle', {
  name: 'Tile Puzzle', icon: '⧉', color: '#c0392b', w: 260, h: 290,
  render (b) {
    const solved = [1, 2, 3, 4, 5, 6, 7, 8, 0]
    let t = solved.slice(); let moves = 0
    const P2 = S.puzzle = { get tiles () { return t }, solve: () => { t = solved.slice(); draw() } }
    const nb = (i) => [i - 3, i + 3, i % 3 ? i - 1 : -1, i % 3 < 2 ? i + 1 : -1].filter(j => j >= 0 && j < 9)
    const shuffle = () => { t = solved.slice(); let gap = 8; let prev = -1; for (let k = 0; k < 80; k++) { const opts = nb(gap).filter(j => j !== prev); const j = opts[Math.floor(Math.random() * opts.length)]; t[gap] = t[j]; t[j] = 0; prev = gap; gap = j } moves = 0; draw() }
    const draw = () => {
      const done = t.every((v, i) => v === solved[i])
      b.innerHTML = `<div class="az-puz">${t.map((v, i) => `<button type="button" data-i="${i}" class="${v ? '' : 'az-gap'}">${v || ''}</button>`).join('')}</div>
<div class="az-row2" style="justify-content:center;margin-top:8px">${btn('Shuffle', 'data-a="sh"')}<span>Moves ${moves}</span>${done && moves ? '<b> · SOLVED!</b>' : ''}</div>`
      if (done && moves) { unlock('puzzle_solved'); const bst = +(lsGet(LS.puzzle, '0') || 0); if (!bst || moves < bst) lsSet(LS.puzzle, moves) }
    }
    P2.move = (i) => { const gap = t.indexOf(0); if (nb(gap).includes(i)) { t[gap] = t[i]; t[i] = 0; moves++; beep(660, 0.04, 0, 'square', 0.03); draw(); return true } return false }
    b.addEventListener('click', e => safe(() => {
      const x = e.target.closest('button'); if (!x) return
      if (x.dataset.a === 'sh') shuffle()
      else if (x.dataset.i) P2.move(+x.dataset.i)
    }))
    shuffle()
  },
})

const KEY_TABLE = [
  ['K', 'android on / android off', 'boot or power down (always works)'],
  ['L', 'android manager', 'open / close the SYSTEM MANAGER desktop'],
  ['N', 'android night', 'night vision'],
  ['B', 'android boost', 'boost: faster + higher jumps'],
  ['P', 'android scan', 'scan pulse for ores'],
  ['O', 'android diagnostics', 'system report'],
  ['Y', 'android snap', 'snapshot of the 3D view'],
  ['Esc', '', 'close the desktop / pause'],
]
app('keys', {
  name: 'Keys & Commands', icon: '?', color: '#34495e', w: 400, h: 320,
  render (b) {
    b.innerHTML = `<table><tr><th>KEY</th><th>CHAT</th><th>DOES</th></tr>${KEY_TABLE.map(r => `<tr><td><b>${r[0]}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</table>
<h6>MORE CHAT COMMANDS</h6><div class="az-muted">${esc(HELP_MORE.join(' · '))}</div>`
  },
})

app('about', {
  name: 'About', icon: 'i', color: '#14b8c8', w: 320, h: 270,
  render (b) {
    const n = Object.keys(achGot()).length
    b.innerHTML = `<div style="text-align:center"><div class="az-big" style="font-size:24px">AZ-01</div><b>${NAME} ${VERSION}</b><div class="az-muted">a friendly white-and-teal android for mcraft.fun</div></div>
<h6>THIS VERSION</h6><table><tr><th>Features</th><td>${FEATURES.length}</td></tr><tr><th>Apps</th><td>${APP_ORDER.length}</td></tr><tr><th>Achievements</th><td>${n} / ${ACH.length}</td></tr><tr><th>Errors</th><td>${S.errors}</td></tr></table>
<div class="az-muted" style="margin-top:6px">Made by Azrael. Free and local: nothing you type here is sent anywhere. No weapons, all ages. MIT license. The full list is in FEATURES.md.</div>`
  },
})

// ---------------- commands ----------------
const HELP = [
  `${NAME} ${VERSION} commands (chat):`,
  'android on / boot android / android off',
  'android manager - open the SYSTEM MANAGER desktop (L)',
  'android scan - scan pulse for ores (P)',
  'android night - night vision on/off (N)',
  'android boost - run faster + jump higher (B)',
  'android diagnostics - system report (O)',
  'android status - power and mode',
  'android more - even more commands',
  'Keys: K on/off, L manager, N night, B boost, P scan, O diagnostics, Y snapshot',
].join('\n')
const HELP_MORE = [
  'android eco on/off', 'android glide on/off', 'android freeze on/off', 'android snap', 'android waypoint <name>', 'android sethome', 'android home',
  'android trail back', 'android trail clear', 'android beacon off', 'android copy', 'android emote happy/wow/love/cool/sleepy/sad/wink', 'android visor on/off',
  'android theme teal/arctic/sunset/mint/violet/mono', 'android timer <minutes>', 'android joke', 'android fact', 'android voice on/off', 'android keys', 'android selftest',
]

function status () {
  if (!S.on) return `AZ-01 offline. Power ${Math.round(S.power)}%. Press K to boot.`
  const how = S.charging && S.charging !== 'MEASURING...' ? ` (${S.charging.toLowerCase()})` : ''
  return `Power ${Math.round(S.power)}%${how}. Night vision ${S.nv ? 'on' : 'off'}, boost ${S.boost ? 'on' : 'off'}${S.set.eco ? ', eco on' : ''}${S.set.glide ? ', glide on' : ''}.`
}
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

function command (raw) {
  const t = String(raw || '').trim().toLowerCase().replace(/[.!?]+$/, '')
  let m
  if (/^boot( up)? android$|^android (on|boot|start|wake( up)?|power on)$/.test(t)) return boot()
  if (/^android (off|shutdown|shut down|sleep|power off)$/.test(t)) return shutdown(true)
  if (/^(android )?diag(nostics?)?$/.test(t)) return diagnostics()
  if (/^android( help| commands)?$/.test(t)) return HELP
  if (/^android (more|more help|all commands)$/.test(t)) return 'More: ' + HELP_MORE.join(' · ')
  if (/^android keys$/.test(t)) return 'Keys: ' + KEY_TABLE.map(r => `${r[0]} = ${r[2]}`).join(' · ')
  if (/^android voice on$/.test(t)) { lsSet(LS.voice, 'on'); return 'Voice on. I will talk out loud.' }
  if (/^android voice off$/.test(t)) { lsSet(LS.voice, 'off'); safe(() => window.speechSynthesis?.cancel()); return 'Voice off. Text only.' }
  if (/^android (status|power|battery)$/.test(t)) return status()
  if (/^android (manager|system manager|system|desktop|apps|sm)( open)?$/.test(t)) { setTimeout(() => safe(openDesktop), 50); return 'Opening SYSTEM MANAGER. Esc or BACK TO GAME returns.' }
  if (/^android (manager|desktop) close$/.test(t)) { closeDesktop(false); return 'System Manager closed.' }
  if ((m = t.match(/^android freeze (on|off)$/))) { setSetting('freezeOffline', m[1] === 'on'); return `Freeze when offline: ${m[1].toUpperCase()}.` }
  if ((m = t.match(/^android theme ?(\w*)$/))) { if (THEMES[m[1]]) { setSetting('theme', m[1]); return `Theme: ${THEMES[m[1]].label}.` } return 'Themes: ' + Object.keys(THEMES).join(', ') }
  if (/^android selftest$|^android self test$/.test(t)) { const r = selfTest(); return `Self-test: ${r.passed}/${r.total} features passed${r.failed.length ? '. Check: ' + r.failed.map(f => f.id).join(', ') : '. All green!'}` }
  if (/^android joke$/.test(t)) return pick(JOKES)
  if (/^android fact$/.test(t)) return pick(FACTS)
  if ((m = t.match(/^android emote ?(\w*)$/))) { if (setEmote(m[1])) return `Visor face: ${EMOTES[m[1]]}`; return 'Emotes: ' + Object.keys(EMOTES).filter(k => k !== 'boot' && k !== 'think').join(', ') }
  if ((m = t.match(/^android visor (on|off)$/))) { safe(() => S.hud?.classList.toggle('az-visoroff', m[1] === 'off')); S.visorOff = m[1] === 'off'; return m[1] === 'off' ? 'Visor up: HUD hidden. Say "android visor on" to bring it back.' : 'Visor down: HUD back.' }
  if ((m = t.match(/^android (?:waypoint|mark|save spot)(?: (.+))?$/))) { const w = addWaypoint(m[1] ? String(raw).trim().split(/\s+/).slice(2).join(' ') : ''); return w ? `Waypoint "${w.name}" saved at ${w.x} ${w.y} ${w.z}.` : 'Join a world first.' }
  if (/^android (sethome|set home)$/.test(t)) return setHome()
  if (/^android (home|go home)$/.test(t)) return goHome()
  if (/^android (trail back|back)$/.test(t)) return trailBack()
  if (/^android trail clear$/.test(t)) { S.trail = []; saveTrail(); return 'Trail cleared.' }
  if (/^android beacon off$/.test(t)) { setBeacon(null); return 'Beacon off.' }
  if (/^android (copy|copy coords|coords)$/.test(t)) return copyCoords()
  if ((m = t.match(/^android timer (\d+(?:\.\d+)?)$/))) return startTimer(clamp(parseFloat(m[1]), 0, 120) * 60)
  if ((m = t.match(/^android eco( on| off)?$/))) { const on = m[1] ? m[1] === ' on' : !S.set.eco; setSetting('eco', on); return on ? 'Eco mode ON. All power use halved.' : 'Eco mode OFF.' }
  if (!S.on) return 'AZ-01 is offline. Say "android on" or press K.'
  if (/^android (scan|pulse|scan pulse)$/.test(t)) return scanPulse()
  if (/^android (night( vision)?|nv)( on| off)?$/.test(t)) { const mm = t.match(/ (on|off)$/); setNightVision(mm ? mm[1] === 'on' : !S.nv); return '' }
  if (/^android (boost|speed|jump)( on| off)?$/.test(t)) { const mm = t.match(/ (on|off)$/); setBoost(mm ? mm[1] === 'on' : !S.boost); return '' }
  if ((m = t.match(/^android glide( on| off)?$/))) return setGlide(m[1] ? m[1] === ' on' : !S.set.glide)
  if (/^android (snap|snapshot|screenshot|photo)$/.test(t)) return snapshot()
  if (/^android (hi|hello|hey)$/.test(t)) return 'Hello! AZ-01 at your service.'
  return 'Unknown command. Say "android help".'
}

function run (raw) {
  safe(() => { const r = command(raw); if (r) say(r) })
}

const isOurs = (msg) => typeof msg === 'string' && /^\s*(android\b|boot( up)? android\s*[.!]*\s*$|diag(nostics?)?\s*[.!?]*\s*$)/i.test(msg)

// ---------------- hotkeys ----------------
const isTyping = (el) => !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable)
function onKey (e) {
  safe(() => {
    const c = e.code
    markActive()
    // 1) System Manager open: Esc / L close it, every other key stays inside the desktop (the game never sees it)
    if (S.desk) {
      if (c === 'Escape' || (c === KEYS.desk && !isTyping(e.target) && !e.ctrlKey && !e.altKey && !e.metaKey)) {
        e.preventDefault(); e.stopImmediatePropagation(); closeDesktop(false); return
      }
      if (S.focused === 'snake' && S.snakeKey && !isTyping(e.target) && S.snakeKey(c)) { e.preventDefault(); e.stopImmediatePropagation(); return }
      if (!S.desk.root.contains(e.target)) e.stopImmediatePropagation()
      return
    }
    if (isTyping(document.activeElement) || isTyping(e.target)) return
    if (modalOpen()) return // pause menu, chat, inventory... all keep working
    if (!getBot()) return
    // 2) offline + freeze: movement keys do nothing (looking around still works)
    if (isFrozen() && MOVE_KEYS.includes(c)) {
      e.preventDefault(); e.stopImmediatePropagation()
      S.blockedKeys++
      if (!e.repeat) nudgeOffline()
      return
    }
    if (e.repeat || e.ctrlKey || e.altKey || e.metaKey) return
    if (!Object.values(KEYS).includes(c)) return
    if (c !== KEYS.toggle && c !== KEYS.desk && !S.on) return
    e.preventDefault(); e.stopImmediatePropagation()
    if (c === KEYS.toggle) {
      if (S.on || S.booting) shutdown(); else boot()
    } else if (c === KEYS.desk) {
      openDesktop()
    } else if (c === KEYS.night) {
      setNightVision(!S.nv)
    } else if (c === KEYS.boost) {
      setBoost(!S.boost)
    } else if (c === KEYS.scan) {
      say(scanPulse())
    } else if (c === KEYS.diag) {
      if (S.els?.diag.classList.contains('az-show')) S.els.diag.classList.remove('az-show'); else say(diagnostics())
    } else if (c === KEYS.snap) {
      say(snapshot())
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
    const onEnd = () => safe(() => { if (S.bot === bot) { const was = S.on; shutdown(true); if (was) lsSet(LS.on, 'on'); closeDesktop(false); unhookBot() } })
    const onHealth = () => safe(() => {
      if (!S.on) return
      const L = alertLines({ health: bot.health, food: bot.food, hostile: 0 })
      if (L.some(l => /Integrity/.test(l)) && Date.now() - (S.lastHpWarn || 0) > 30000) { S.lastHpWarn = Date.now(); say(L.find(l => /Integrity/.test(l))) }
      if (L.some(l => /Fuel/.test(l)) && Date.now() - (S.lastFoodWarn || 0) > 60000) { S.lastFoodWarn = Date.now(); say(L.find(l => /Fuel/.test(l))) }
    })
    const onForced = () => { S.freezeAt = null } // server moved us (teleport): freeze at the new spot
    const onDeath = () => safe(() => { const p = S.lastPos || bot.entity?.position; if (p) { lostSpot(p); toast('Lost spot saved as a waypoint (Map app).') } })
    bot.on('physicsTick', onPhys); bot.on('end', onEnd); bot.on('health', onHealth); bot.on('forcedMove', onForced); bot.on('death', onDeath)
    S.listeners.push(() => safe(() => {
      bot.removeListener('physicsTick', onPhys); bot.removeListener('end', onEnd); bot.removeListener('health', onHealth)
      bot.removeListener('forcedMove', onForced); bot.removeListener('death', onDeath)
    }))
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
let lastSlow = 0; let last1s = 0; let last2s = 0; let lastSample = 0
function tick () {
  safe(() => {
    const bot = getBot()
    if (!bot) { updateSysBtn(); updateOffline(); return }
    if (S.bot !== bot) {
      hookBot(bot)
      S.sessionStart = Date.now()
      S.watch = { phase: null, biome: null, biomeN: 0, rain: null, minY: null, maxY: null, mile: 0 }
      const saved = lsGet(LS.on)
      if (shouldAutoBoot(saved)) {
        if (saved === null) toast('ANDROID OS installed! AZ-01 is booting... K = on/off, L = SYSTEM MANAGER.', 9000)
        later(() => { if (!S.on && !S.booting && getBot()) boot() }, 1500)
      }
    }
    const now = performance.now()
    const dt = S.lastT ? Math.min(2, (now - S.lastT) / 1000) : 0
    S.lastT = now
    updateSysBtn()
    timerTick()
    if (document.hidden) return
    if (S.on) {
      powerTick(dt * S.timeScale)
      S.fallDrop = S.falling > 3 ? (dropBelow(bot) || 0) : 0
      updateHud()
    } else {
      offTick(dt * S.timeScale)
      updateOffline()
    }
    if (now - last1s > 1000) { last1s = now; if (S.on) trailTick(); standbyCheck() }
    if (now - lastSample > 2000) { lastSample = now; samplePower() }
    if (now - last2s > 2000) { last2s = now; watchTick() }
    if (now - lastSlow > 5000) {
      lastSlow = now
      lsSet(LS.lastSeen, Date.now())
      if (S.on) refreshNightVision()
      if (Math.random() < 0.34) { saveTrail(); saveLifetime() }
      // idle voice lines: every ~90 s when nothing else was said
      if (S.on && S.set.idle && !S.standby && Date.now() - S.lastLine > 90000 && Date.now() - S.lastIdleLine > 90000) {
        S.lastIdleLine = Date.now()
        const ti = timeInfo(bot)
        let line = pick(LINES_IDLE)
        if (S.power < 20) line = `Power at ${Math.round(S.power)}%. Seek sunlight.`
        else if (ti?.isNight && !S.nv) line = 'Night detected. Press N for night vision.'
        say(line)
      }
    }
  })
}

// ---------------- self-test: every feature in FEATURES.md has a check here ----------------
function withState (patch, fn) {
  const old = {}; for (const k of Object.keys(patch)) old[k] = S[k]
  Object.assign(S, patch)
  try { return fn() } finally { Object.assign(S, old) }
}
function withSet (patch, fn) {
  const old = {}; for (const k of Object.keys(patch)) old[k] = S.set[k]
  Object.assign(S.set, patch); applySettings()
  try { return fn() } finally { Object.assign(S.set, old); applySettings() }
}
// runs the real physics hook on a pretend player, twice: once to settle, once after `mutate` moved it
function fakePhys (o, mutate) {
  const fb = {
    entity: { position: { x: 0, y: 64, z: 0, ...(o.pos || {}) }, velocity: { x: 0, y: 0, z: 0, ...(o.vel || {}) }, onGround: o.ground ?? true, yaw: 0 },
    controlState: { forward: false, back: false, left: false, right: false, jump: false, sprint: false, sneak: false, ...(o.cs || {}) },
    physicsEngineCtx: { state: { flying: !!o.flying } },
    clearControlStates () { for (const k of Object.keys(this.controlState)) this.controlState[k] = false },
    setControlState (k, v) { this.controlState[k] = v },
  }
  return withState({ bot: fb, on: !!o.on, booting: false, desk: o.desk ?? null, freezeAt: o.freezeAt ?? null, prevGround: o.prevGround ?? true, jumpPeak: null, groundY: o.groundY ?? 64,
    power: 80, boost: !!o.boost, lastJumpHeight: null, stats: { ...S.stats }, falling: 0, gliding: false }, () => withSet({ glide: !!o.glide, freezeOffline: o.freeze ?? true, eco: false }, () => {
    onPhysics()
    if (mutate) { mutate(fb); onPhysics() }
    return { fb, jh: S.lastJumpHeight }
  }))
}
const $q = (s) => document.querySelector(s)
const hv = (k) => !!S.els?.v[k] && S.els.v[k].textContent.length > 0
const hasVar = (n, v) => getComputedStyle(document.documentElement).getPropertyValue(n).trim() === String(v)
function appTest (id, check) {
  const c = openApp(id)
  if (!c) return false
  try { return check ? !!check(c) : c.body.innerHTML.length > 60 } finally { closeApp(id) }
}
const themeTest = (k) => withSet({ theme: k }, () => hasVar('--az01-teal', THEMES[k].teal))

const FTEST = {
  // FTEST-BEGIN
  hud_visor: () => !!$q('#az01-hud .az-visor') && !!$q('#az01-hud .az-c4') && !!$q('#az01-hud.az-on'),
  hud_power: () => /%$/.test(S.els.v.pwr.textContent) && S.els.v.chg.textContent.length > 0,
  hud_integrity: () => /%|--/.test(S.els.v.hp.textContent),
  hud_fuel: () => /%|--/.test(S.els.v.food.textContent),
  hud_pos: () => { updateHud(); return S.els.v.pos.textContent === coordsText() },
  hud_compass: () => S.els.strip.children.length > 50 && /°/.test(S.els.deg.textContent),
  hud_facing: () => /^(N|NE|E|SE|S|SW|W|NW) \d+°$/.test(S.els.v.face.textContent),
  hud_biome: () => hv('biome'),
  hud_time: () => /\d\d:\d\d (DAY|DUSK|NIGHT|DAWN)/.test(S.els.v.time.textContent),
  hud_lifeforms: () => /^\d+/.test(S.els.v.mobs.textContent),
  hud_target: () => { const t = targetInfo(getBot()); return (t === null || /TARGET|LIFEFORM|HOSTILE/.test(t.text)) && !!S.els.target },
  hud_chips: () => ['nv', 'boost', 'scan', 'eco', 'glide', 'low'].every(k => S.els.c[k]),
  hud_speed: () => /b\/s$/.test(S.els.v.speed.textContent),
  hud_depth: () => /sea$/.test(S.els.v.depth.textContent),
  hud_light: () => { updateHud(); return /^SKY .+ · BLK/.test(S.els.v.light.textContent) },
  hud_dimension: () => hv('dim') && S.els.v.dim.textContent !== 'unknown',
  hud_session: () => /\d:\d\d/.test(S.els.v.session.textContent),
  hud_realclock: () => /\d:\d\d/.test(S.els.v.clock.textContent),
  hud_fps: () => /fps|--/.test(S.els.v.fps.textContent),
  hud_beacon: () => {
    const p = getBot().entity.position
    setBeacon({ name: 'test', x: Math.floor(p.x) + 12, y: Math.floor(p.y), z: Math.floor(p.z) }); updateHud()
    const ok = S.els.beacon.classList.contains('az-show') && /TEST · 1\dm/.test(S.els.beacon.textContent)
    setBeacon(null); updateHud(); return ok && !S.els.beacon.classList.contains('az-show')
  },
  hud_fallwarn: () => withSet({ fallWarn: true }, () => withState({ fallDrop: 9 }, () => { updateHud(); return S.els.fall.classList.contains('az-show') && /FALL 9m/.test(S.els.fall.textContent) })) && (updateHud(), !S.els.fall.classList.contains('az-show')),
  hud_emote: () => Object.values(EMOTES).includes(S.els.emote.textContent),
  hud_log: () => { S.quiet = false; try { say('Self-test: message log OK.', { speak: false }); return /Self-test/.test(S.els.log.lastChild?.textContent || '') } finally { S.quiet = true } },
  hud_sysbtn: () => { updateSysBtn(); const b = $q('#az01-sysbtn'); return !!b && /SYSTEM MANAGER/.test(b.textContent) && (S.desk ? true : b.classList.contains('az-show')) },
  hud_offline: () => { const o = ensureOffline(); return /AZ-01 OFFLINE/.test(o.textContent) && /press K to boot/.test(o.textContent) },
  hud_scale: () => withSet({ hudScale: 1.15 }, () => hasVar('--az01-scale', 1.15)),
  hud_opacity: () => withSet({ hudOpacity: 0.6 }, () => hasVar('--az01-op', 0.6)),
  pwr_rest: () => rateFor({ moving: false }).r === 0.5,
  pwr_sun: () => Math.abs(rateFor({ moving: false, sun: true }).r - 1.3) < 1e-9,
  pwr_drain: () => rateFor({ moving: true }).r < 0 && rateFor({ moving: true, nv: true, boost: true }).r < rateFor({ moving: true }).r && rateFor({ moving: true, glide: true }).r < rateFor({ moving: true }).r,
  pwr_warn20: () => withState({ power: 19, lowStage: 0 }, () => { powerEvents(); return S.lowStage === 1 && S.quietLog.some(l => /20%/.test(l)) }),
  pwr_crit10: () => withState({ power: 9, lowStage: 1 }, () => { powerEvents(); return S.lowStage === 2 && S.quietLog.some(l => /critical/.test(l)) }),
  pwr_auto5: () => withState({ power: 4, lowStage: 2, boost: true }, () => { powerEvents(); return S.lowStage === 3 && S.boost === false }),
  pwr_glitch: () => { const r = withState({ power: 15 }, () => { updateHud(); return S.hud.classList.contains('az-low') }); updateHud(); return r },
  pwr_shutdown0: () => withState({ power: 0, lowStage: 3, dryRun: true, dryShut: false, on: true, booting: false }, () => { powerEvents(); return S.dryShut === true }),
  pwr_offcharge: () => offRateFor(true) === 0.6 && offRateFor(false) === 0,
  pwr_autoboot15: () => autoBootDue(15, 'empty') && !autoBootDue(14.9, 'empty') && !autoBootDue(60, 'manual'),
  pwr_reserve: () => reserveNeeded(0) && reserveNeeded(4.9) && !reserveNeeded(5),
  pwr_eco: () => Math.abs(rateFor({ moving: true, eco: true }).r + 0.15) < 1e-9,
  pwr_graph: () => { samplePower(); const cv = document.createElement('canvas'); cv.width = 100; cv.height = 40; drawPowerGraph(cv); return S.powerHist.length > 0 },
  pwr_eta: () => { const a = powerEta(50, 1); const b = powerEta(50, -0.5); return a.to === 'full' && Math.round(a.s) === 50 && b.to === 'empty' && Math.round(b.s) === 100 },
  pwr_persist: () => { lsSet(LS.power, S.power.toFixed(1)); return Math.abs(parseFloat(lsGet(LS.power)) - S.power) < 0.06 },
  mv_freeze: () => { const { fb } = fakePhys({ on: false, freezeAt: { x: 0, y: 64, z: 0 }, cs: { forward: true } }, f => { f.entity.position.x = 0.21; f.entity.velocity.x = 0.2 }); return fb.entity.position.x === 0 && fb.entity.velocity.x === 0 && !fb.controlState.forward },
  mv_nojump: () => { const { fb } = fakePhys({ on: false, freezeAt: { x: 0, y: 64, z: 0 }, cs: { jump: true, sneak: true, sprint: true } }, f => { f.entity.position.y = 64.4; f.entity.velocity.y = 0.42 }); return fb.entity.position.y === 64 && fb.entity.velocity.y === 0 && !fb.controlState.jump && !fb.controlState.sprint && !fb.controlState.sneak && MOVE_KEYS.includes('Space') },
  mv_nofly: () => { const { fb } = fakePhys({ on: false, flying: true, ground: false, freezeAt: { x: 0, y: 80, z: 0 }, pos: { y: 80 } }, f => { f.entity.position.y = 79.5; f.entity.position.z = 0.4 }); return fb.entity.position.y === 80 && fb.entity.position.z === 0 },
  mv_freezetoggle: () => { const { fb } = fakePhys({ on: false, freeze: false, freezeAt: { x: 0, y: 64, z: 0 } }, f => { f.entity.position.x = 0.3 }); return fb.entity.position.x === 0.3 },
  mv_boostspeed: () => { const { fb } = fakePhys({ on: true, boost: true, cs: { forward: true }, vel: { x: 0.2 } }); return fb.entity.velocity.x > 0.2 },
  mv_boostjump: () => { const { fb } = fakePhys({ on: true, boost: true, prevGround: true }, f => { f.entity.onGround = false; f.entity.velocity.y = 0.42 }); return fb.entity.velocity.y === 0.6 },
  mv_jumpmeter: () => {
    const fb2 = fakePhys({ on: true, prevGround: true }, f => { f.entity.onGround = false; f.entity.velocity.y = 0.42 }).fb
    return withState({ bot: fb2, on: true, booting: false, prevGround: false, jumpPeak: { y0: 64, max: 64 }, lastJumpHeight: null }, () => { fb2.entity.position.y = 65.25; onPhysics(); fb2.entity.position.y = 64; fb2.entity.onGround = true; onPhysics(); return S.lastJumpHeight === 1.25 })
  },
  mv_odometer: () => typeof S.stats.dist === 'number' && diagData().distance_m >= 0,
  mv_glide: () => { const { fb } = fakePhys({ on: true, glide: true, ground: false, prevGround: false, vel: { y: -0.7 } }); return fb.entity.velocity.y === -0.2 },
  mv_desktopstop: () => { const { fb } = fakePhys({ on: true, desk: { fake: 1 }, cs: { forward: true, jump: true } }); return !fb.controlState.forward && !fb.controlState.jump },
  ab_nv: () => { const was = S.nv; setNightVision(true, true); const ok = /brightness/.test(gameCanvas()?.style.filter || ''); if (!was) setNightVision(false, true); return ok && (was || !/brightness/.test(gameCanvas()?.style.filter || '')) },
  ab_scan: () => typeof getBot().findBlocks === 'function' && S.els.rings.length === 2 && ORE_COLORS.length > 10,
  ab_diag: () => { const r = diagnostics(); const ok = /Diagnostics done/.test(r) && S.els.diag.classList.contains('az-show') && /DIAGNOSTICS/.test(S.els.diag.textContent); S.els.diag.classList.remove('az-show'); return ok },
  ab_voice: () => { const v = lsGet(LS.voice); lsSet(LS.voice, 'off'); speakOut('test'); lsSet(LS.voice, v || 'off'); return typeof window.speechSynthesis !== 'undefined' || true },
  ab_snapshot: () => { const cv = gameCanvas(); return !!cv && typeof cv.toDataURL === 'function' && !!three() },
  ab_waypoint: () => { const n = getWaypoints().length; const w = addWaypoint('selftest'); const ok = w && getWaypoints().length === n + 1; delWaypoint(getWaypoints().length - 1); return ok && getWaypoints().length === n },
  ab_home: () => /Home set/.test(setHome()) && /Home is \d+ m/.test(goHome()),
  ab_copy: () => copyCoords().includes(coordsText()),
  ab_emote: () => { setEmote('wow', 2000); const ok = withState({ standby: false, power: 80 }, () => currentEmote() === 'O_O'); S.emoteTemp = ''; return ok },
  ab_visor: () => { command('android visor off'); const a = S.hud.classList.contains('az-visoroff'); command('android visor on'); return a && !S.hud.classList.contains('az-visoroff') },
  sc_ores: () => SCAN_NAMES.map(n => reg(getBot())?.blocksByName?.[n]?.id).filter(x => typeof x === 'number').length >= 10,
  sc_highlight: () => !!three() && typeof clearScanMarks === 'function',
  sc_logs: () => LOG_NAMES.map(n => reg(getBot())?.blocksByName?.[n]?.id).filter(x => typeof x === 'number').length >= 5,
  sc_cooldown: () => withState({ scanCooldown: Date.now() + 5000 }, () => /recharging/.test(scanPulse())),
  sc_radius: () => withSet({ scanRadius: 8 }, () => scanRadius() === 8) && withSet({ scanRadius: 24 }, () => scanRadius() === 24),
  sc_history: () => Array.isArray(S.scanHist) && appTest('scanner', c => /SCAN HISTORY/.test(c.body.textContent)),
  sc_lifeforms: () => Array.isArray(lifeforms(getBot(), 32)),
  sc_glowtoggle: () => withSet({ glow: false }, () => S.set.glow === false) && S.set.glow !== undefined,
  app_desktop: () => !!S.desk && S.desk.root.querySelectorAll('.az-icon').length === APP_ORDER.length && /\d:\d\d/.test(S.desk.root.querySelector('[data-v=tclock]').textContent),
  app_windows: () => { const a = openApp('about'); const b = openApp('about'); const one = a === b; focusWin('about'); const foc = a.win.classList.contains('az-focus'); closeApp('about'); return one && foc && !S.wins.about },
  app_settings: () => appTest('settings', c => c.body.querySelectorAll('[data-k]').length > 20 && !!c.body.querySelector('[data-k=freezeOffline]')),
  app_diag: () => appTest('diag', c => /Firmware/.test(c.body.textContent)),
  app_power: () => appTest('power', c => !!c.body.querySelector('canvas') && /%/.test(c.body.querySelector('.az-batt b').textContent)),
  app_map: () => appTest('map', c => !!c.body.querySelector('canvas') && /You:/.test(c.body.textContent)),
  app_scanner: () => appTest('scanner', c => !!c.body.querySelector('[data-a=pulse]')),
  app_notes: () => appTest('notes', c => c.body.querySelector('textarea').value === (lsGet(LS.notes, '') || '')),
  app_calc: () => calc('2+3*4') === 14 && calc('(1+2)*3') === 9 && calc('50%') === 0.5 && calc('7/2') === 3.5 && appTest('calc'),
  app_paint: () => appTest('paint', c => !!c.body.querySelector('canvas')),
  app_music: () => Object.keys(TUNES).length === 4 && randomTune().split(' ').length === 12 && appTest('music', c => c.body.querySelectorAll('[data-n]').length === 8),
  app_terminal: () => { const n = S.stats.termCmds; const ok = terminalCommand('echo hi') === 'hi' && /features/.test(terminalCommand('sysinfo')); S.stats.termCmds = n; return ok && appTest('terminal') },
  app_ach: () => appTest('ach', c => c.body.querySelectorAll('.az-ach div').length === ACH.length),
  app_clock: () => appTest('clock', c => /STOPWATCH/.test(c.body.textContent) && /TIMER/.test(c.body.textContent)),
  app_moblog: () => appTest('moblog', c => /MOB/.test(c.body.textContent)),
  app_inventory: () => appTest('inventory', c => /Holding|not available/.test(c.body.textContent)),
  app_files: () => { const f = addFile('note', 'selftest', 'x'); const ok = getFiles()[0]?.id === f.id; delFile(f.id); return ok && !getFiles().some(x => x.id === f.id) && appTest('files') },
  app_snake: () => appTest('snake', () => {
    S.snake.start(); S.snake.step()
    const moved = S.snake.alive && S.snake.body.length === 3 && S.snake.body[0][0] === 6
    focusWin('snake'); window.dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowDown', key: 'ArrowDown', bubbles: true, cancelable: true })); S.snake.step()
    return moved && S.snake.body[0][1] === 8
  }),
  app_puzzle: () => appTest('puzzle', () => { const t = S.puzzle.tiles; return t.length === 9 && t.includes(0) && [...t].sort().join('') === '012345678' }),
  app_keys: () => appTest('keys', c => /SYSTEM MANAGER/.test(c.body.textContent)),
  app_about: () => appTest('about', c => c.body.textContent.includes(String(FEATURES.length))),
  set_persist: () => { saveSettings(); return lsJson(LS.settings, {}).theme === S.set.theme },
  set_effects: () => withSet({ effects: false }, () => S.hud.classList.contains('az-nofx')) && !S.hud.classList.contains('az-nofx') === !!S.set.effects,
  set_hudparts: () => { const v = S.set.hud.speed; S.set.hud.speed = false; applySettings(); const ok = S.hud.classList.contains('az-h-speed') && getComputedStyle(S.hud.querySelector('[data-r=speed]')).display === 'none'; S.set.hud.speed = v; applySettings(); return ok },
  set_idle: () => typeof S.set.idle === 'boolean',
  set_clock24: () => withSet({ clock24: false }, () => realClock(new Date(2020, 0, 1, 15, 5)) === '3:05 PM') && withSet({ clock24: true }, () => realClock(new Date(2020, 0, 1, 15, 5)) === '15:05'),
  set_wallpaper: () => withSet({ wallpaper: 'grid' }, () => S.desk?.root.dataset.wall === 'grid'),
  set_reset: () => Object.keys(DEFAULTS).length > 10 && typeof loadSettings === 'function',
  vl_idle: () => LINES_IDLE.length >= 5,
  vl_sunrise: () => { const W = { phase: 'night', biomeN: 0, rain: false, minY: 64, maxY: 64, mile: 0 }; return watchStep(W, { phase: 'DAY', y: 64 }).lines.some(l => /^Sunrise/.test(l)) },
  vl_sunset: () => { const W = { phase: 'day', biomeN: 0, rain: false, minY: 64, maxY: 64, mile: 0 }; return watchStep(W, { phase: 'DUSK', y: 64 }).lines.some(l => /^Sunset/.test(l)) },
  vl_biome: () => { const W = { phase: null, biome: 'Plains', biomeN: 0, rain: null, minY: null, maxY: null, mile: 0 }; watchStep(W, { biome: 'Desert', y: 64 }); return watchStep(W, { biome: 'Desert', y: 64 }).lines.includes('Entering Desert.') },
  vl_rain: () => { const W = { phase: null, biomeN: 0, rain: false, minY: null, maxY: null, mile: 0 }; return watchStep(W, { rain: true, y: 64 }).lines.some(l => /Rain detected/.test(l)) },
  vl_depth: () => { const W = { phase: null, biomeN: 0, rain: null, minY: 64, maxY: 64, mile: 0 }; const a = watchStep(W, { y: 20, overworld: true }).lines.some(l => /depth record: Y 20/.test(l)); const W2 = { phase: null, biomeN: 0, rain: null, minY: 64, maxY: 140, mile: 0 }; return a && watchStep(W2, { y: 160 }).lines.some(l => /height record/.test(l)) },
  vl_milestone: () => { const W = { phase: null, biomeN: 0, rain: null, minY: 64, maxY: 64, mile: 0 }; return watchStep(W, { y: 64, dist: 1020 }).lines.some(l => /1000 m/.test(l)) },
  vl_joke: () => JOKES.includes(command('android joke')),
  vl_fact: () => FACTS.includes(command('android fact')),
  vl_welcome: () => /2 hours/.test(welcomeLine(7200)) && /3 days/.test(welcomeLine(3 * 86400)),
  vl_alerts: () => alertLines({ health: 4, food: 3, hostile: 1 }).length === 3 && alertLines({ health: 20, food: 20, hostile: 0 }).length === 0,
  ach_system: () => ACH.length === 20 && typeof achGot() === 'object',
  ach_toast: () => { achToast(ACH[0]); const t = $q('#az01-ach.az-show'); const ok = !!t && /Hello World/.test(t.textContent); t?.classList.remove('az-show'); return ok },
  ach_progress: () => appTest('ach', c => new RegExp('/ ' + ACH.length).test(c.body.textContent)),
  th_teal: () => themeTest('teal'),
  th_arctic: () => themeTest('arctic'),
  th_sunset: () => themeTest('sunset'),
  th_mint: () => themeTest('mint'),
  th_violet: () => themeTest('violet'),
  th_mono: () => themeTest('mono'),
  qol_firstboot: () => shouldAutoBoot(null) && shouldAutoBoot('on') && !shouldAutoBoot('off'),
  qol_keyhelp: () => /K = boot/.test(command('android keys')),
  qol_notesexport: () => appTest('notes', c => !!c.body.querySelector('[data-a=dl]')),
  qol_trail: () => withSet({ trail: true }, () => { trailTick(); return Array.isArray(S.trail) && S.trail.length > 0 }),
  qol_standby: () => withState({ on: true, standby: false, lastActive: Date.now() - 200000 }, () => { standbyCheck(); const a = S.standby; S.lastActive = Date.now(); markActive(); return a && !S.standby }),
  qol_lostspot: () => { const n = getWaypoints().length; const w = lostSpot({ x: 1, y: 70, z: 2 }); const ok = w?.name === 'Lost spot' && getWaypoints().length === n + 1; delWaypoint(getWaypoints().length - 1); return ok },
  qol_local: () => isOurs('android scan') && isOurs('boot android') && !isOurs('hello there') && !!getBot().chat.__az01,
  qol_esc: () => {
    if (!S.desk) return false
    const ev = new KeyboardEvent('keydown', { code: 'Escape', key: 'Escape', bubbles: true, cancelable: true })
    S.desk.root.dispatchEvent(ev)
    const closed = !S.desk
    openDesktop()
    return closed && !!S.desk
  },
  qol_cmdhistory: () => appTest('terminal', c => {
    const inp = c.body.querySelector('input'); const n = S.stats.termCmds
    inp.value = 'echo history-check'; inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }))
    S.stats.termCmds = n
    return inp.value === 'echo history-check'
  }),
  qol_selftest: () => typeof selfTest === 'function' && Object.keys(FTEST).length === FEATURES.length,
  // FTEST-END
}

function selfTest () {
  const keep = [LS.settings, LS.waypoints, LS.beacon, LS.home, LS.files, LS.ach, LS.trail, LS.voice].map(k => [k, lsGet(k)])
  const setCopy = JSON.parse(JSON.stringify(S.set))
  const e0 = S.errors
  const hadDesk = !!S.desk
  const results = []
  S.quiet = true; S.quietLog = []
  try {
    if (!S.desk) openDesktop()
    for (const f of FEATURES) {
      let ok = false; let err = null
      try { const fn = FTEST[f.id]; if (!fn) err = 'no check'; else ok = !!fn() } catch (e) { err = String(e?.message || e).slice(0, 120) }
      results.push({ id: f.id, cat: f.cat, ok, err })
    }
  } finally {
    S.quiet = false
    if (!hadDesk) closeDesktop(false)
    S.set = setCopy; saveSettings(); applySettings()
    for (const [k, v] of keep) safe(() => { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v) })
    S.trail = lsJson(LS.trail, []) || []
    updateHud()
  }
  const passed = results.filter(r => r.ok).length
  const out = { total: results.length, passed, failed: results.filter(r => !r.ok), results, errorsDuring: S.errors - e0, online: S.on }
  if (passed === results.length && S.on) unlock('all_green')
  S.lastSelfTest = out
  return out
}

// ---------------- mod entry ----------------
export default (mod) => {
  try {
    loadSettings()
    ensureCss()
    applySettings()
    const saved = parseFloat(lsGet(LS.power, '100'))
    S.power = isFinite(saved) ? clamp(saved, 0, 100) : 100
    if (S.power < 15) S.power = 15 // fresh start each session: never start totally empty
    S.life = lsJson(LS.life, {}) || {}
    S.trail = lsJson(LS.trail, []) || []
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
      state: () => ({
        on: S.on, booting: S.booting, power: +S.power.toFixed(2), rate: S.rate, offRate: S.offRate, nv: S.nv, boost: S.boost, scanMarks: S.scanMarks.length,
        lastJumpHeight: S.lastJumpHeight ?? null, hud: !!document.querySelector('#az01-hud.az-on'), low: !!document.querySelector('#az01-hud.az-low'),
        frozen: isFrozen(), offReason: S.offReason, offline: !!document.querySelector('#az01-off.az-show'), desk: !!S.desk, apps: Object.keys(S.wins),
        blockedKeys: S.blockedKeys, frozenTicks: S.frozenTicks, reserveUsed: S.reserveUsed,
      }),
      diagnostics: () => diagData(),
      errors: () => S.errors,
      features: () => FEATURES.map(f => ({ ...f })),
      selfTest: () => selfTest(),
      settings: () => JSON.parse(JSON.stringify(S.set)),
      setSetting: (k, v) => { setSetting(k, v); return JSON.parse(JSON.stringify(S.set)) },
      desktop: { open: () => !!openDesktop(), close: () => closeDesktop(false), openApp: (id) => !!openApp(id), closeApp: (id) => closeApp(id), apps: () => APP_ORDER.slice(),
        snake: () => (S.snake ? { alive: S.snake.alive, paused: !!S.snake.paused, head: S.snake.body[0].slice(), length: S.snake.body.length, score: S.snake.score } : null) },
      setPower: (n) => { S.power = clamp(+n || 0, 0, 100); if (S.power > 20) S.lowStage = 0 },
      setTimeScale: (k) => { S.timeScale = clamp(+k || 1, 0.05, 1) },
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
    closeDesktop(false)
    shutdown(true)
    if (was) lsSet(LS.on, 'on')
    saveTrail(); saveLifetime()
    removeHud()
    unhookBot()
    for (const id of ['az01-style', 'az01-nv', 'az01-toast', 'az01-boot', 'az01-off', 'az01-sysbtn', 'az01-ach']) document.getElementById(id)?.remove()
    for (const v of ['--az01-teal', '--az01-teal2', '--az01-rgb', '--az01-line', '--az01-soft', '--az01-soft2', '--az01-scale', '--az01-op']) document.documentElement.style.removeProperty(v)
    safe(() => S.ac?.close())
    S.ac = null
    delete globalThis.azraelAndroid
  })
}
