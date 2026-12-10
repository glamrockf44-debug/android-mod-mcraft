# AZ-01 ANDROID OS 2.0 for mcraft.fun

Become **AZ-01**, a friendly white-and-teal android, in **mcraft.fun** (the Minecraft you play in the browser).
When AZ-01 is on, your screen turns into an android visor with a HUD (heads-up display).
Press **L** or click **SYSTEM MANAGER** and you get a whole android desktop full of apps.

Free. No sign-ups, no keys, no downloads. Works on a Chromebook.
AZ-01 has **no weapons** and can't hurt anything. It's all about exploring.

**128 features!** See the full numbered list in [FEATURES.md](FEATURES.md).

---

## What's new in 2.0

- **You can't move when AZ-01 is off.** You can still look around, but walking, jumping, sneaking, sprinting and flying are locked.
  The screen says **"AZ-01 OFFLINE - press K to boot"**. Press **K** and you can move again.
- **Power can run out.** At 0% AZ-01 shuts down and you freeze. Sunlight slowly recharges it, and it boots by itself at 15%.
  Don't want to wait? Press **K**: AZ-01 boots on its emergency reserve. **K always works**, so you never get stuck.
- **SYSTEM MANAGER button:** a desktop with 19 apps that open in windows you can drag around.
- Speedometer, depth meter, light level, waypoint beacon, fall warning, a face on your visor, glide mode, eco mode,
  6 color themes, 20 achievements, and lots more.

Don't like freezing? Open **SYSTEM MANAGER > Settings** and turn **Freeze when offline** to **OFF**.

---

## Keys

| Key | Chat command | What it does |
|---|---|---|
| **K** | `android on` / `android off` (or `boot android`) | boot AZ-01, or power down |
| **L** | `android manager` | open / close the SYSTEM MANAGER desktop |
| **N** | `android night` | night vision on / off |
| **B** | `android boost` | boost: run faster + jump higher (uses power) |
| **P** | `android scan` | scan pulse: ores near you glow |
| **O** | `android diagnostics` | system report |
| **Y** | `android snap` | snapshot picture of the 3D view |
| **Esc** | | close the desktop and go back to the game |

Type commands in the game chat (press **T**). **Nothing is sent to other players.**
Keys never work while you are typing in chat. N, B, P, O and Y only work while AZ-01 is on.

More chat commands: `android status`, `android help`, `android more`, `android eco on`, `android glide on`,
`android freeze off`, `android waypoint Diamond cave`, `android sethome`, `android home`, `android trail back`,
`android copy`, `android emote happy` (or wow, love, cool, sleepy, sad, wink), `android visor off`,
`android theme sunset` (or teal, arctic, mint, violet, mono), `android timer 5`, `android joke`, `android fact`,
`android voice on`, `android keys`, `android selftest`.

---

## SYSTEM MANAGER (the android desktop)

Press **L**, or click the **SYSTEM MANAGER** button on the left of your screen.
(While you play, the game holds on to your mouse. Press **Esc** first to get your mouse back, then click the button.)
Your mouse pointer comes back so you can click the apps.
Click an app to open it. Drag windows by their title bar. **Esc** or **BACK TO GAME** takes you back.

| App | What it does |
|---|---|
| Settings | Freeze when offline, voice, chatty mode, eco, glide, themes, wallpapers, HUD size, and a switch for every HUD part |
| Diagnostics | live system report + **Run self-test** (checks all 128 features) |
| Power Manager | battery, a power graph, eco / night vision / boost / glide switches, boot and shut down |
| Map & Waypoints | top-down map with your trail, save waypoints, set home, log your position |
| Scanner | scan button, scan range (8, 16 or 24 blocks), scan history |
| Notes | type notes; they are saved on this computer |
| Calculator | + - × ÷ ( ) % |
| Paint | draw with 10 colors and 3 brush sizes, then save |
| Music Box | play notes and little tunes made just for AZ-01 (beeps made by your browser) |
| Terminal | type commands like `sysinfo`, `calc 5*5`, `scan`, `status` |
| Achievements | 20 to unlock |
| Clock | clock, stopwatch with laps, countdown timer |
| Mob Log | every kind of mob AZ-01 has seen |
| Inventory Peek | what you are holding and carrying |
| File Explorer | saved scans, positions, sketches and snapshots |
| Snake | minigame: arrow keys or WASD |
| Tile Puzzle | minigame: slide the tiles into order |
| Keys & Commands | all keys on one page |
| About | version and credits |

---

## Power tips

| What you are doing | Power |
|---|---|
| standing still | +0.5% every second |
| in the sun (daytime, open sky) | +0.8% every second |
| walking | -0.3% every second |
| night vision / glide | -0.3% / -0.6% every second |
| boost mode | -1% every second, -1.8% while running |
| scan pulse | -4% |
| **eco mode** | all power use cut in half |
| **AZ-01 off, in the sun** | +0.6% every second |

At 5% AZ-01 turns off boost, night vision and glide by itself. At 0% it shuts down.

---

## Install it (pick ONE way)

### Way 1: install it into mcraft.fun (it stays installed)

1. Open <https://mcraft.fun>.
2. Click **Options**, then the **Content** tab.
3. Next to **Client Mods**, click **Manage...**
4. Click the **list button** (Manage repositories) and pick **Add repository**.
5. Paste this and click **Confirm**:

   ```
   https://raw.githubusercontent.com/glamrockf44-debug/android-mod-mcraft/main
   ```

6. Click **Azrael's Android mods**, then **azrael.android**, then **Install**.
   (Already have 1.0? Click **Update** or uninstall and install again.)
7. Go back, click **Singleplayer**, and make or open a world.
8. The first time, AZ-01 **boots by itself**. After that, press **K** to turn it on and off.

### Way 2: the launcher page (no install)

1. Download **`android-launcher.html`** (it is in this folder and in the zip).
2. Open your **Files** app, go to **Downloads**, and double-click `android-launcher.html`.
   It opens Chrome with mcraft.fun inside it.
3. The top bar says **"AZ-01 loaded!"**. Click **Singleplayer** and start a world.

AZ-01 only runs while you play from the launcher page. For every time, use Way 1.

---

## Works with JARVIS

You can have **AZ-01** and the **JARVIS 9001** mod installed at the same time.
They use different keys (AZ-01: K L N B P O Y, JARVIS: J F R G X) and different chat words (`android ...` and `jarvis ...`).

---

## Good to know

- **Slow computer?** In Settings turn off **Visor effects** and **3D ore glow**, and use **Eco mode**. The HUD only updates 4 times a second.
- **Night vision** is a screen filter. It makes the picture brighter (it does not change the game's light levels).
- **Boost and glide** only change how your own player moves on your computer.
- **Snapshots** save the 3D view (without the HUD) as a picture in your Downloads.
- Notes, waypoints, settings and achievements are saved in your browser on this computer only.
- To remove it: Options > Content > Client Mods > Manage... > azrael.android > Uninstall (or disable).

---

## Files

| File | What it is |
|---|---|
| `mcraft-repo.json` | the list mcraft.fun reads when you add the repository |
| `azrael.android/mainUnstable.js` | the mod itself |
| `android-launcher.html` | the launcher page (Way 2), with the mod inside |
| `FEATURES.md` | all 128 features, numbered |
| `src/` | the source (`main.src.js`, `style.css`, `features.json`); `python3 build.py` builds the files above |
| `test/` | the automatic tests and screenshots |

Made by Azrael. MIT license.
