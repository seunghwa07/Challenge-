// 탱크 번역: id: [영어 이름, 영어 설명, 일본어 이름, 일본어 설명]
window.I18N_TANKS = {
"basic": [
"Basic Shell",
"Balanced · 6 direct hits destroy",
"通常弾",
"バランス型 · 直撃6発で撃破"
],
"incendiary": [
"Incendiary",
"Burns 3s where it lands · 2 damage per 0.5s",
"焼夷弾",
"着弾点が3秒燃える · 0.5秒ごとに2ダメージ"
],
"cluster": [
"Cluster",
"8 small shells at once that scatter",
"クラスター弾",
"小型弾8発が散らばって飛ぶ"
],
"homing": [
"Homing",
"Tracks nearby foes · 25% misfire · low damage",
"誘導弾",
"近くの敵を追尾 · 25%不発 · 低威力"
],
"heavy": [
"Frenzy Shell",
"Big and slow · 70% range · 38 damage · 6× blast area",
"狂爆弾",
"重くて遅い · 射程70% · 約38ダメージ · 爆発面積6倍"
],
"pierce": [
"Piercer",
"Drills straight on after hitting ground (up to ~900) · 17 damage, then 2 more ×3 · wide hit area",
"貫通弾",
"着弾後そのまま直進して掘る（最大約900）· 17ダメージ＋2を3回 · 当たり判定が広い"
],
"laser": [
"Laser",
"Straight beam, bounces 4 times · ignores power · 15 damage, +4 per bounce (max 31) · drag to look around",
"レーザー",
"直進し4回反射 · パワー無関係 · 15ダメージ、反射ごとに+4（最大31）· ドラッグで索敵"
],
"carpet": [
"Carpet Bomb",
"Toss a flare; 3 missiles then drop from above · 20 direct, 13 graze each",
"絨毯爆撃",
"信号弾を投げると上からミサイル3発 · 直撃20、かすり13"
],
"bumper": [
"Bumper",
"Bounces twice, splitting in two · 20 direct, 12 after one bounce, 8 smallest",
"バンパー",
"2回跳ねて分裂 · 直撃20、1回後12、最小弾8"
],
"sniper": [
"Sniper",
"Small, fast, nearly no gravity · hard to aim · 50 damage",
"スナイパー",
"小さく速い · 重力ほぼなし · 狙いにくい · 50ダメージ"
],
"rail": [
"Railgun",
"Charge 1–3 turns (more range, size, damage) · pierces walls · 8/13/21/32 · no camera drag while aiming",
"レールガン",
"1～3回チャージ（射程・範囲・威力UP）· 壁を貫通 · 8/13/21/32 · 照準中は視点移動不可"
],
"gravity": [
"Gravity Shell",
"Makes a black hole that pulls tanks in · 16 damage",
"重力弾",
"ブラックホールで戦車を引き寄せる · 16ダメージ"
],
"electro": [
"Electro",
"14 shock damage in a small area, then 8 chains to the nearest other tank (in 1v1, lightning adds 8)",
"エレクトロ",
"狭い範囲に感電14、近くの別の戦車に8連鎖（1対1では落雷で+8）"
],
"grinder": [
"Grinder",
"A gear rolls along the ground for 3s · 3 damage per 0.1s (max 6 per tank) · climbs walls",
"グラインダー",
"歯車が3秒間地面を進む · 0.1秒ごとに3（戦車ごと最大6回）· 壁も登る"
],
"frost": [
"Frost Shell",
"Freezes ground for 3 turns · tanks on ice can't move next turn · ice slows and doubles fuel use · 18 damage",
"冷却弾",
"地面が3ターン凍る · 氷上の戦車は次の番に移動不可 · 氷上は遅く燃料2倍 · 18ダメージ"
],
"vampire": [
"Vampire Shell",
"17 damage · heal half of damage dealt",
"吸血弾",
"17ダメージ · 与ダメの半分を回復"
],
"water": [
"Water Bomb",
"Leaves a water dome (radius 180) for 3 turns · 30% misfire inside · 26 damage",
"水爆弾",
"半円の水域（半径180）が3ターン残る · 中では30%不発 · 26ダメージ"
],
"shadow": [
"Shadow",
"Dark zone for 4 turns · inside you see only yourself; outside, only outlines · 24 damage",
"シャドウ",
"闇の領域が4ターン残る · 中では自分しか見えず、外からは輪郭のみ · 24ダメージ"
],
"explosive": [
"HE Shell",
"Can't move · range covers the whole map · 40 damage · bigger blast",
"榴弾",
"移動不可 · 射程はマップ全体 · 40ダメージ · 爆発が大きい"
],
"intercept": [
"Interceptor",
"Normal shell · every 2 turns places a turret with 35% chance to shoot down enemy shells",
"迎撃弾",
"弾は通常弾 · 2ターンごとに砲台を設置し35%で敵弾を撃墜"
],
"plasma": [
"Plasma",
"15° cone to the map edge · ignores power · 34 near to 4 far · hits all in range, not behind terrain",
"プラズマ",
"15°の扇状 · パワー無関係 · 近距離34～遠距離4 · 範囲内の全員に当たる · 地形の陰は無効"
],
"echo": [
"Echo",
"30° sound cone · shorter range (~2520) · 28 near to 6 far · passes through walls",
"エコー",
"30°の音波 · 射程は短め（約2520）· 近距離28～端6 · 壁を通り抜ける"
],
"mortar": [
"Howitzer",
"Stronger the farther it flies · 6 up close, up to 46 at ~3000 · wide blast",
"曲射砲",
"遠いほど強い · 近距離6、約3000で最大46 · 爆発範囲が広い"
],
"element": [
"Element",
"Cycle 🔥 (30 + shards) → 💧 (16 + push) → 🪨 (18 + mound) → 🌪️ (22, ignores wind, lifts tanks)",
"エレメント",
"切替：🔥（30＋火の破片）→💧（16＋押し出し）→🪨（18＋土の山）→🌪️（22・風無視・戦車が浮く）"
],
"splitter": [
"Splitter",
"Press E to switch · 💥 splits after 3s (16 + six of 8) · 🎇 big burst after 2.5s (20 + ten of 6) · bounces until then, explodes on tanks",
"分裂弾",
"Eで切替 · 💥3秒後に分裂（16＋8×6）· 🎇2.5秒後に大爆発（20＋6×10）· それまで跳ね、戦車に触れると爆発"
],
"phoenix": [
"Phoenix",
"Revives once with 40 HP and then fires flame shells (burn 3s, ×1.5)",
"フェニックス",
"一度だけHP40で復活し、火炎弾を撃つ（3秒燃焼・×1.5）"
],
"cactus": [
"Cactus",
"14 damage · thorns deal 5 for 3 turns (never lethal) · new hit resets",
"サボテン",
"14ダメージ · トゲで3ターン5ダメージ（とどめにならない）· 再命中で更新"
],
"swap": [
"Swap",
"Trade places with the tank you hit · 18 damage",
"スワップ",
"当てた戦車と位置を交換 · 18ダメージ"
],
"random": [
"Random",
"Your tank is picked at random when the game starts",
"ランダム",
"開始時に戦車がランダムで決まる"
]
};
