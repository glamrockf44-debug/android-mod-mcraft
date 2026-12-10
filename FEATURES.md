# AZ-01 ANDROID OS 2.0.0: all 128 features

Every feature below is real and has its own automatic check. Type `android selftest` in chat
(or open SYSTEM MANAGER > Diagnostics > Run self-test) and AZ-01 checks all of them.

- [HUD](#hud) (27)
- [Power](#power) (15)
- [Movement](#movement) (10)
- [Abilities](#abilities) (10)
- [Scanner](#scanner) (8)
- [Desktop apps](#desktop-apps) (21)
- [Settings](#settings) (7)
- [Voice lines](#voice-lines) (11)
- [Achievements](#achievements) (3)
- [Cosmetic themes](#cosmetic-themes) (6)
- [Quality of life](#quality-of-life) (10)

## HUD

1. **Visor frame** - Teal visor edges, scan lines and corner brackets around your screen.
2. **Power bar** - Battery % with a live charging or draining rate.
3. **Integrity bar** - Your health, shown android-style.
4. **Fuel bar** - Your hunger, shown android-style.
5. **Position readout** - Your X Y Z coordinates.
6. **Compass strip** - A sliding compass at the top with a needle and degrees.
7. **Facing readout** - Which way you are looking (N, NE, E...).
8. **Biome readout** - The biome you are standing in.
9. **Game clock** - Game time plus DAY / DUSK / NIGHT / DAWN.
10. **Lifeform counter** - How many mobs are near you; turns yellow when one is hostile.
11. **Target readout** - The block or mob under your crosshair and how far away it is.
12. **Status chips** - Little tags for NIGHT VISION, BOOST, SCAN, ECO, GLIDE and LOW POWER.
13. **Speedometer** - How fast you are moving, in blocks per second.
14. **Depth meter** - How far above or below sea level (Y 63) you are.
15. **Light-level readout** - Sky light and block light where you stand (0-15).
16. **Dimension readout** - Overworld, Nether or End.
17. **Session timer** - How long you have been playing this session.
18. **Real-world clock** - The real time on your computer (off at first; turn it on in Settings).
19. **FPS counter** - Frames per second (off at first; turn it on in Settings).
20. **Waypoint beacon** - An arrow and distance to the waypoint you picked.
21. **Fall-height warning** - Flashes "FALL 7m" when you are dropping more than 4 blocks.
22. **Visor emote face** - A little face on your visor, like (^_^) or (-_-) zZ.
23. **Message log** - AZ-01 messages stack up in the corner and fade away.
24. **SYSTEM MANAGER button** - A button on screen that opens the android desktop.
25. **Offline screen** - "AZ-01 OFFLINE - press K to boot" with power and recharge status.
26. **HUD size** - Make the HUD small, normal or large.
27. **HUD see-through level** - Make the HUD more or less see-through.

## Power

28. **Rest charging** - Standing still charges +0.5% a second.
29. **Solar charging** - Daytime under open sky adds +0.8% a second.
30. **Power drain** - Walking, night vision, boost and glide use power.
31. **20% warning** - "Power at 20%. Seek sunlight."
32. **10% critical alert** - "Power critical. Non-essential systems going quiet."
33. **5% auto-saver** - Turns off boost, night vision and glide at 5%.
34. **Low-power glitch** - The HUD shakes and tears below 20%.
35. **Shutdown at 0%** - At 0% AZ-01 shuts down and you freeze.
36. **Offline solar recharge** - While off, sunlight slowly recharges you (+0.6% a second).
37. **Auto-boot at 15%** - After an empty-battery shutdown, AZ-01 wakes up by itself at 15%.
38. **Emergency reserve** - Press K under 5% and AZ-01 boots on its reserve, so you are never stuck.
39. **Eco mode** - Halves all power use.
40. **Power graph** - A live graph of your power in the Power Manager app.
41. **Time to full / empty** - Shows how long until your battery is full or empty.
42. **Power memory** - Your power level is saved between sessions.

## Movement

43. **Frozen when off** - When AZ-01 is off you cannot walk (you can still look around).
44. **No jump, sneak or sprint when off** - Space, Shift and Ctrl are locked too while off.
45. **No flying when off** - Creative flying is held in place while off.
46. **Freeze switch** - "Freeze when offline" ON/OFF in System Manager > Settings.
47. **Boost speed** - About 50% faster running in boost mode.
48. **Boost jump** - About twice as high jumps in boost mode.
49. **Jump meter** - Measures how high your last jump was.
50. **Odometer** - Counts how many meters you have walked.
51. **Glide mode** - Slows your fall so you float down gently.
52. **Hands-off while on desktop** - Your player stops while System Manager is open.

## Abilities

53. **Night vision** - Makes the screen much brighter at night (N).
54. **Scan pulse** - Visor rings and an ore report (P).
55. **Diagnostics panel** - A full system report on the HUD (O).
56. **Voice output** - AZ-01 can talk out loud with your browser voice.
57. **Snapshot hotkey** - Y saves a picture of the 3D view and keeps a thumbnail in Files.
58. **Waypoints** - Save spots with names and find them again.
59. **Home point** - "android sethome" then "android home" points you back.
60. **Copy coordinates** - "android copy" puts your X Y Z on the clipboard.
61. **Emote commands** - "android emote happy / wow / love / cool / sleepy / sad / wink".
62. **Visor up / down** - "android visor off" hides the HUD, "android visor on" brings it back.

## Scanner

63. **Ore finder** - Finds diamond, gold, iron, emerald and more nearby.
64. **3D ore glow** - Found ores glow through walls for 12 seconds.
65. **Wood finder** - If there are few ores, it finds trees instead.
66. **Scanner cooldown** - 3 seconds between pulses so it stays light.
67. **Scan range** - Pick 8, 16 or 24 blocks.
68. **Scan history** - Every scan is saved in the Scanner app and Files.
69. **Lifeform scan** - Lists mobs around you with distances.
70. **3D glow switch** - Turn the 3D glow off for slow computers.

## Desktop apps

71. **Android desktop** - Wallpaper, app icons, taskbar with clock and power, and a start menu.
72. **Draggable windows** - Apps open in windows you can drag, focus, shrink and close.
73. **Settings app** - Switches for HUD parts, freeze, voice, themes and more.
74. **Diagnostics app** - Live system report and a self-test button.
75. **Power Manager app** - Battery, graph, eco mode, boot and shut down.
76. **Map app** - Top-down map with your trail, waypoints and a coordinates log.
77. **Scanner app** - Pulse button, range picker and scan history.
78. **Notes app** - Type notes; they are saved on this computer.
79. **Calculator app** - Add, subtract, multiply, divide, brackets and %.
80. **Paint app** - Draw with colors and brush sizes; save to Files.
81. **Music Box app** - Play notes and made-up tunes with generated beeps.
82. **Terminal app** - Type android commands and terminal commands.
83. **Achievements app** - See which achievements you have unlocked.
84. **Clock app** - Clock, stopwatch with laps, and a countdown timer.
85. **Mob Log app** - Every kind of mob you have seen, how many and how close.
86. **Inventory Peek app** - What you are holding and carrying.
87. **File Explorer app** - Saved scans, coordinates, sketches, snapshots and notes.
88. **Snake minigame** - Eat the dots and grow; Space pauses; best score is saved.
89. **Tile Puzzle minigame** - Slide the tiles back into order 1-8.
90. **Keys app** - Every key and chat command on one page.
91. **About app** - Version, feature count and credits.

## Settings

92. **Saved settings** - Every setting is remembered next time.
93. **Effects switch** - Turn scan lines, sweep and glitch effects off for slow computers.
94. **HUD part switches** - Show or hide each HUD part one by one.
95. **Chatty mode switch** - Turn AZ-01's idle chatter on or off.
96. **12 / 24-hour clock** - Pick how clocks show the time.
97. **Desktop wallpapers** - Four wallpapers: Hex, Waves, Grid, Night.
98. **Reset settings** - Put every setting back to normal.

## Voice lines

99. **Idle chatter** - Little lines now and then, like "All systems nominal."
100. **Sunrise message** - "Sunrise detected. Solar panels warming up."
101. **Sunset message** - Tells you the sun is going down.
102. **Biome announcer** - "Entering Desert."
103. **Rain report** - Tells you when rain starts and stops.
104. **Depth and height records** - New lowest and highest Y records.
105. **Distance milestones** - A line every 500 m you walk.
106. **Jokes** - "android joke" tells an original robot joke.
107. **Fun facts** - "android fact" tells a fun fact.
108. **Welcome back** - Says hello and how long you were away.
109. **Health, hunger and mob alerts** - Warns about low integrity, low fuel and hostile mobs.

## Achievements

110. **Achievement tracker** - 20 achievements, saved on this computer.
111. **Unlock pop-up** - A pop-up and a voice line when you unlock one.
112. **Achievement progress** - Shows how many of the 20 you have.

## Cosmetic themes

113. **Teal theme** - The classic AZ-01 white and teal.
114. **Arctic theme** - Icy pale blue.
115. **Sunset theme** - Warm orange.
116. **Mint theme** - Fresh green.
117. **Violet theme** - Purple glow.
118. **Mono theme** - Black and white.

## Quality of life

119. **First-time auto-boot** - A brand-new install boots by itself so nobody gets stuck.
120. **Key help** - "android keys" lists every key.
121. **Notes download** - Save your notes as a .txt file.
122. **Breadcrumb trail** - Remembers your path; see it on the Map and follow it back.
123. **Standby dimming** - After 2 minutes of doing nothing, the HUD dims until you move.
124. **Lost-spot marker** - When you respawn, the spot you were at is saved as a waypoint.
125. **Local-only commands** - android commands never go to the server or other players.
126. **Esc closes System Manager** - Esc (or BACK TO GAME) takes you straight back to the game.
127. **Command history** - Up and Down arrows in the Terminal repeat old commands.
128. **Self-test** - "android selftest" checks every feature and reports.

## The 20 achievements

- **Hello World**: Boot AZ-01 for the first time.
- **Sun Bather**: Charge to 100% in the sunlight.
- **Explorer**: Walk 1000 m in total.
- **Scanner Pro**: Send 10 scan pulses.
- **Night Owl**: Use night vision at night.
- **Deep Diver**: Go below Y 0.
- **Sky High**: Go above Y 150.
- **Eco Hero**: Turn on eco mode.
- **Artist**: Save a painting.
- **Note Taker**: Write a note.
- **Musician**: Play 20 notes in Music Box.
- **Snake Charmer**: Score 10 in Snake.
- **Puzzle Master**: Solve the tile puzzle.
- **Pathfinder**: Save a waypoint.
- **Comeback**: Boot again after an empty battery.
- **Say Cheese**: Take a snapshot.
- **Terminal Pro**: Run 5 terminal commands.
- **Math Bot**: Use the calculator.
- **New Look**: Pick a new theme.
- **All Green**: Pass the full self-test.
