# AZ-01 ANDROID OS for mcraft.fun

Become **AZ-01**, a friendly white-and-teal android, in **mcraft.fun** (the Minecraft you play in the browser).
When AZ-01 boots up, your screen turns into an android visor with a HUD (heads-up display).

Free. No sign-ups, no keys, no downloads. Works on a Chromebook.
AZ-01 has **no weapons** and can't hurt anything. It's all about exploring.

---

## What you get

- **Boot-up screen:** "AZ-01 BOOTING..." with system checks, then "SYSTEMS ONLINE".
- **Power battery:** goes down slowly while you walk, and faster when you use boost or night vision.
  It **charges** when you stand still and when you are out in the **sunlight** during the day.
  Below 20% the HUD starts to **glitch** and AZ-01 says "Power at 20%. Seek sunlight."
- **Integrity and Fuel:** your health and hunger, shown android-style.
- **Navigation:** your X Y Z position, which way you face (compass at the top), the biome, and the time of day.
- **Target readout:** under the crosshair it tells you the block or mob you are looking at and how far away it is.
- **Lifeforms:** how many mobs are near you, and how many are hostile.
- **Scan pulse:** finds ores near you (16 blocks) and makes them glow for 12 seconds.
- **Night vision:** makes the screen much brighter at night.
- **Boost mode:** run faster and jump higher. It uses extra power.
- **Diagnostics:** a full system report.
- AZ-01 says little messages now and then, like "All systems nominal."

---

## Commands and keys

Type commands in the game chat (press **T**). They stay on your screen. **Nothing is sent to other players.**

| Key | Chat command | What it does |
|---|---|---|
| **K** | `android on` or `boot android` | boot AZ-01 (press K again to power down) |
| **K** | `android off` | power down |
| **P** | `android scan` | scan pulse: ores near you glow |
| **N** | `android night` | night vision on / off |
| **B** | `android boost` | boost mode on / off (faster + higher jumps, uses power) |
| **O** | `android diagnostics` (or just `diagnostics`) | system report |
| | `android status` | power and what is turned on |
| | `android help` | list of commands |
| | `android voice on` / `android voice off` | AZ-01 talks out loud with your browser's voice (off at the start) |

The keys N, B, P and O only work while AZ-01 is on. Keys never work while you are typing in chat.

**Power tips**

| What you are doing | Power |
|---|---|
| standing still | +0.5% every second |
| in the sun (daytime, open sky) | +0.8% every second |
| walking | -0.3% every second |
| night vision on | -0.3% every second |
| boost mode on | -1% every second, -1.8% while running |
| boosted jump | -1.5% |
| scan pulse | -4% |

At 5% power AZ-01 turns off boost and night vision by itself to save energy.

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
7. Go back, click **Singleplayer**, and make or open a world.
8. Press **K** (or type `android on` in chat). AZ-01 boots up!

### Way 2: the launcher page (no install)

1. Download **`android-launcher.html`** (it is in this folder and in the zip).
2. Open your **Files** app, go to **Downloads**, and double-click `android-launcher.html`.
   It opens Chrome with mcraft.fun inside it.
3. The top bar says **"AZ-01 loaded!"**. Click **Singleplayer** and start a world.
4. Press **K**.

AZ-01 only runs while you play from the launcher page. For every time, use Way 1.

---

## Works with JARVIS

You can have **AZ-01** and the **JARVIS 9001** mod installed at the same time.
They use different keys (AZ-01: K N B P O, JARVIS: J F R G X) and different chat words (`android ...` and `jarvis ...`).

---

## Good to know

- **Night vision** is a screen filter. It makes the picture brighter (it does not change the game's light levels).
- **Boost** only changes how fast your own player moves on your computer. It does not change the world for anyone else.
- Built to be light: the HUD updates 4 times a second and the scan only looks 16 blocks around you, so 4 GB Chromebooks stay smooth.
  If the game ever feels slow, turn night vision off (it is the heaviest part).
- To remove it: Options > Content > Client Mods > Manage... > azrael.android > Uninstall (or disable).

---

## Files

| File | What it is |
|---|---|
| `mcraft-repo.json` | the list mcraft.fun reads when you add the repository |
| `azrael.android/mainUnstable.js` | the mod itself |
| `android-launcher.html` | the launcher page (Way 2), with the mod inside |
| `src/` | the source (`main.src.js` + `style.css`); `python3 build.py` builds the two files above |
| `test/` | the automatic tests and screenshots |

Made by Azrael. MIT license.
