// 증강 번역: id|영어 이름|영어 설명|일본어 이름|일본어 설명
(() => {
let lang = 'ko';
try { lang = localStorage.getItem('lang') || navigator.language.slice(0, 2); } catch (e) {}
if (lang === 'ko' || !window.FAUG) return;
const D = `armor|Steel Armor|Max HP +10|鋼鉄装甲|最大HP+10
fuel|Spare Fuel|Movement ×1.5|補助燃料|移動力×1.5
powder|Strong Powder|Damage ×1.15|強化火薬|与ダメージ×1.15
reactive|Reactive Armor|Damage taken ×0.88|反応装甲|被ダメージ×0.88
plate|Heavy Armor|Max HP +15 · Movement ×0.8|重装甲|最大HP+15 · 移動力×0.8
medkit|Field Repair|Heal 20 HP now (up to max)|応急修理|HPを即時20回復（最大まで）
glass|Glass Cannon|Damage ×1.3 · Damage taken ×1.25|ガラスの大砲|与ダメ×1.3 · 被ダメ×1.25
bulwark|Bulwark|Damage taken ×0.8 · Movement ×0.85|防壁|被ダメ×0.8 · 移動力×0.85
runner|Sprint|Movement ×2 · Damage taken ×1.1|疾走|移動力×2 · 被ダメ×1.1
blast|Wider Blast|All blast radius ×1.2|拡張爆薬|全爆発範囲×1.2
overdrive|Overload Circuit|Damage ×1.1 · Movement ×1.2|過負荷回路|与ダメ×1.1 · 移動力×1.2
balance|Balanced Kit|HP +5 · Damage ×1.05 · Taken ×0.95|均衡装備|HP+5 · 与ダメ×1.05 · 被ダメ×0.95
ceramic|Ceramic Armor|HP +6 · Damage taken ×0.93|セラミック装甲|HP+6 · 被ダメ×0.93
lucky|Lucky Hit|15% critical chance (damage ×1.7)|幸運の一撃|15%で会心（ダメージ×1.7）
keeneye|Eagle Eye|Crit chance +25% · Crit damage ×2.2|必中の眼|会心率+25% · 会心ダメージ×2.2
execute|Executioner|Damage ×1.35 to foes at 30% HP or less|処刑人|HP30%以下の敵にダメージ×1.35
firstblood|First Strike|Damage ×1.3 to foes at full HP|先制攻撃|HP満タンの敵にダメージ×1.3
rage|Rage|Damage +5% per 10% HP lost|憤怒|失ったHP10%ごとに与ダメ+5%
longshot|Long-range Fire|More damage the farther the foe (max +30%)|長距離砲撃|敵が遠いほどダメージ増（最大+30%）
brawler|Close-range Fire|More damage the closer the foe (max +35%)|近接砲撃|敵が近いほどダメージ増（最大+35%）
siphon|Life Drain|Heal 12% of damage dealt|生命吸収|与えたダメージの12%を回復
spikes|Spiked Armor|Reflect 20% of damage taken to the shooter|トゲ装甲|被ダメの20%を撃った敵に返す
evade|Evasion|10% chance to avoid all damage|回避機動|10%でダメージを完全回避
barrier|Energy Shield|Each of your turns: shield blocking 12 (no stacking)|エネルギー盾|自分の番ごとに12を防ぐ盾（重複なし）
keel|Gyro Stabilizer|Wind effect ×0.6|ジャイロ安定器|風の影響×0.6
tyrant|Battle Tyrant|Damage +6% per 10% HP lost · Heal 10% of damage|戦場の暴君|失ったHP10%ごとに与ダメ+6% · 与ダメの10%回復
hp_regen|Regenerator|Max HP +10 · +3 HP each turn (light green bar)|再生体質|最大HP+10 · 自分の番ごとにHP+3（黄緑のバー）
hp_guard|Guardian|Max HP +10 · Shield blocking 10 each turn (blue bar tip)|守護体質|最大HP+10 · 毎番10を防ぐ盾（バー先端が青）
hp_vamp|Bloodthirst|Max HP +10 · Heal 8% of damage (red bar)|血気体質|最大HP+10 · 与ダメの8%回復（赤いバー）
hp_last|Last Stand|Max HP +10 · Damage +4% per 10% HP lost (purple bar)|背水体質|最大HP+10 · 失ったHP10%ごとに与ダメ+4%（紫のバー）
bastion|Fortress|Max HP +20 · Damage taken ×0.93|鉄壁の城|最大HP+20 · 被ダメ×0.93
warlord|Warlord|Damage ×1.25 · Max HP +5|戦争君主|与ダメ×1.25 · 最大HP+5
titan|Immortal Titan|Max HP +25 · Damage taken ×0.9|不滅の巨神|最大HP+25 · 被ダメ×0.9
kingstrike|King's Strike|Damage ×1.5 · All blast radius ×1.2|王の一撃|与ダメ×1.5 · 全爆発範囲×1.2
phoenix|Phoenix Blessing|Heal 60 HP now · Max HP +3|不死鳥の祝福|HPを即時60回復 · 最大HP+3
perfect|Perfect Form|HP +12 · Damage ×1.2 · Taken ×0.9 · Movement ×1.2|完全体|HP+12 · 与ダメ×1.2 · 被ダメ×0.9 · 移動力×1.2
nimble|Lightweight|Movement ×1.3 · Damage ×1.05|軽量化|移動力×1.3 · 与ダメ×1.05
sharpshot|Precision Shot|Damage ×1.15 · Blast radius ×0.9|精密射撃|与ダメ×1.15 · 爆発範囲×0.9
demolition|Demolition Expert|Blast radius ×1.3 · Damage ×0.95|爆破の専門家|爆発範囲×1.3 · 与ダメ×0.95
berserker|Berserker|Damage ×1.35 · Damage taken ×1.15|狂戦士|与ダメ×1.35 · 被ダメ×1.15
scavenger|Scavenger|Heal 10 HP now · Damage ×1.08|スクラップ回収者|HPを即時10回復 · 与ダメ×1.08
steelskin|Hardened Shell|Max HP +8|強化外殻|最大HP+8
tailwind|Tailwind|Movement ×1.25|追い風|移動力×1.25
ablative|Ablative Armor|Damage taken ×0.87 · Max HP +4|アブレーション装甲|被ダメ×0.87 · 最大HP+4
ironwill|Iron Will|Max HP +12 · Damage taken ×0.95|鋼の意志|最大HP+12 · 被ダメ×0.95
lethal|Critical Blow|Damage ×1.18 · Movement ×0.95|致命打|与ダメ×1.18 · 移動力×0.95
turbine|Turbine|Movement ×1.6 · Damage ×1.05|タービン|移動力×1.6 · 与ダメ×1.05
fieldrepair|Battlefield Repair|Heal 30 HP now|野戦修理|HPを即時30回復
fortitude|Fortitude|Max HP +15 · Damage taken ×0.9|不屈|最大HP+15 · 被ダメ×0.9
wargod|War God|Damage ×1.2 · Blast ×1.15 · Movement ×1.1|戦神|与ダメ×1.2 · 爆発範囲×1.15 · 移動力×1.1
guardian|Guardian Angel|Heal 40 now · Max HP +6 · Taken ×0.95|守護天使|HP即時40回復 · 最大HP+6 · 被ダメ×0.95
overkill|Overkill|Damage ×1.35 · Blast ×1.15 · Max HP +6|オーバーキル|与ダメ×1.35 · 爆発範囲×1.15 · 最大HP+6
inviolable|Inviolable|Taken ×0.8 · Max HP +15 · Movement ×1.1|不可侵|被ダメ×0.8 · 最大HP+15 · 移動力×1.1
w_scout|Scout|Movement ×1.3 · Damage taken -2% per living foe|斥候|移動力×1.3 · 生存する敵1人につき被ダメ-2%
w_shrapnel|Shrapnel Storm|Blast ×1.25 · Damage +3% per living foe|破片の嵐|爆発範囲×1.25 · 生存する敵1人につき与ダメ+3%
w_medic|Combat Medic|Heal 8 on kill · Max HP +6|戦闘衛生兵|撃破時HP8回復 · 最大HP+6
w_ironwall|Iron Position|Taken -6% per living foe · Max HP +9|鉄壁の陣地|生存する敵1人につき被ダメ-6% · 最大HP+9
w_warcry|War Cry|Damage +10% per living foe · Heal 25 on kill · Damage ×1.1|鬨の声|生存する敵1人につき与ダメ+10% · 撃破時HP25回復 · 与ダメ×1.1
ult_charge|Quick Charge|Ultimate gauge gain ×1.5|急速充填|必殺技ゲージ増加量×1.5
ult_power|Rain of Ruin|Ultimate shell damage ×1.25|破壊の雨|必殺弾のダメージ×1.25
ult_barrage|Saturation Fire|Your ultimate drops 1 extra shell|飽和射撃|必殺弾がもう1発降る
ult_keep|Afterheat|Keep 40% gauge after using your ultimate|余熱|必殺技の使用後もゲージが40%残る
ult_heal|Healing Rain|Using your ultimate heals 15 HP|再生の雨|必殺技を使うとHP15回復
ult_start|Preheater|Gain +50 ultimate gauge when picked|予熱装置|選ぶとすぐ必殺技ゲージ+50
ut_grove|Vine Blessing|Thorn damage ×1.25 · Thorns last +1 turn|つるの祝福|トゲのダメージ×1.25 · 持続+1ターン
ut_sand|Sandstorm|Howitzer damage ×1.2 · Heats up faster|砂嵐|曲射砲ダメージ×1.2 · より早く加熱
ut_glacier|Ice Age|Ice radius ×1.3 · Ice floor lasts +1 turn|氷河期|氷の範囲×1.3 · 氷の床+1ターン
ut_flame|Fire Lord|Fire radius ×1.25 · Duration ×1.3 · Incendiary damage ×1.2|炎の君主|炎の半径×1.25 · 持続×1.3 · 焼夷弾ダメージ×1.2
ut_storm|Eye of the Storm|Shock radius ×1.25 · Electro damage ×1.3|嵐の目|感電範囲×1.25 · エレクトロダメージ×1.3
ut_steel|Heart of Steel|Frenzy shell damage ×1.25 · Blast ×1.15|鋼の心臓|狂爆弾ダメージ×1.25 · 爆発範囲×1.15
ut_abyss|Call of the Abyss|Gravity shell damage ×1.3 · Pull range ×1.2|深淵の呼び声|重力弾ダメージ×1.3 · 引力範囲×1.2
ut_serpent|Viper's Chase|Homing damage ×1.25 · Misfire chance halved|毒蛇の追跡|誘導弾ダメージ×1.25 · 不発率半減
ut_witch|Witch's Thirst|Vampire shell damage ×1.2 · Healing rate +20%p|魔女の渇き|吸血弾ダメージ×1.2 · 回復率+20%p
ut_neon|Neon Prism|Laser damage ×1.25 · Bounce +1 · Width ×1.15|ネオンプリズム|レーザーダメージ×1.25 · 反射+1 · 太さ×1.15
ut_kraken|Deep Sea Wave|Water bomb damage ×1.25 · Water lasts +1 turn|深海の波|水爆弾ダメージ×1.25 · 水域+1ターン
ut_sakura|Sakura Blade|Sniper shell damage ×1.25 · Hit area ×1.15|桜の刃|狙撃弾ダメージ×1.25 · 当たり範囲×1.15
ut_grave|Spirit Fire|Shadow damage ×1.25 · Dark zone radius ×1.2|鬼火|シャドウダメージ×1.25 · 闇の半径×1.2
ut_ruins|Fragment Storm|Bomblets ×1.5 · Cluster damage ×1.15|破片嵐|子弾数×1.5 · クラスター弾ダメージ×1.15
ut_sky|Fair Wind|Howitzer damage ×1.2 · Wind effect ×0.8|順風|曲射砲ダメージ×1.2 · 風の影響×0.8
ut_reaper|Soul Harvest|Shadow damage ×1.3 · Dark zone lasts +1 turn|魂の収穫|シャドウダメージ×1.3 · 闇の領域+1ターン
ut_blast|Big Bang|HE damage ×1.25 · Blast ×1.15|大爆発|榴弾ダメージ×1.25 · 爆発範囲×1.15
ut_burst|Chain Burst|Burst shell damage ×1.25 · Blast ×1.1|連鎖破裂|破裂弾ダメージ×1.25 · 爆発範囲×1.1
ut_star|Meteor Blessing|Starlight damage ×1.3 · Blast ×1.1|流星の祝福|星光弾ダメージ×1.3 · 爆発範囲×1.1
ut_barrage|All-out Bombing|Carpet bombing damage ×1.25 · Blast ×1.1|全面爆撃|絨毯爆撃ダメージ×1.25 · 爆発範囲×1.1
r_grove|Nature Element|Boss nature power · Thorns in shells · +4 HP each turn|自然属性|ボスの自然の力 · 弾にトゲ · 毎番HP+4
r_sand|Sand Element|Boss sand power · Shells grow stronger with distance · Damage ×1.1|砂属性|ボスの砂の力 · 遠くへ飛ぶほど強化 · 与ダメ×1.1
r_glacier|Ice Element|Boss ice power · Shells freeze where they hit · Taken ×0.9|氷属性|ボスの氷の力 · 着弾点を凍らせる · 被ダメ×0.9
r_flame|Fire Element|Boss fire power · Shells leave flames · Blast ×1.1|炎属性|ボスの炎の力 · 弾が炎を残す · 爆発範囲×1.1
r_storm|Electric Element|Boss electric power · Shells lay electric fields · Wind ×0.5|電気属性|ボスの電気の力 · 弾が電場を張る · 風の影響×0.5
r_steel|Steel Element|Boss steel power · Heavier shells · Max HP +20|鋼属性|ボスの鋼の力 · 重い弾 · 最大HP+20
r_abyss|Gravity Element|Boss gravity power · Shells make black holes · Damage to boss ×1.15|重力属性|ボスの重力の力 · 弾がブラックホールを作る · ボスへの与ダメ×1.15
r_serpent|Homing Element|Boss homing power · Shells chase foes · Damage ×1.08 · Movement ×1.3|追尾属性|ボスの追尾の力 · 弾が敵を追う · 与ダメ×1.08 · 移動力×1.3
r_witch|Vampire Element|Boss vampire power · Shells drain life · Taken ×0.92|吸血属性|ボスの吸血の力 · 弾が生命を吸う · 被ダメ×0.92
r_neon|Laser Element|Boss laser power · Lasers strike foes near the blast · Damage ×1.12|レーザー属性|ボスのレーザーの力 · 爆心近くの敵にレーザー · 与ダメ×1.12
r_kraken|Water Element|Boss water power · Shells leave puddles · Max HP +12 · +2 HP each turn|水属性|ボスの水の力 · 水たまりを残す · 最大HP+12 · 毎番HP+2
r_sakura|Blade Element|Boss blade power · Straight, sharp shells · Damage ×1.06 · Movement ×1.2|刃属性|ボスの刃の力 · 直線的で鋭い弾 · 与ダメ×1.06 · 移動力×1.2
r_grave|Darkness Element|Boss darkness power · Darkness in shells · Taken ×0.92 · +10 HP on kill|闇属性|ボスの闇の力 · 弾に闇が宿る · 被ダメ×0.92 · 撃破でHP+10
r_ruins|Shrapnel Element|Boss shrapnel power · Shells split into bomblets · Blast ×1.1 · Max HP +10|破片属性|ボスの破片の力 · 小型爆弾に分裂 · 爆発範囲×1.1 · 最大HP+10
r_sky|Wind Element|Boss wind power · Shells fly far · Wind ×0.6 · Damage ×1.06|風属性|ボスの風の力 · 遠くまで飛ぶ · 風の影響×0.6 · 与ダメ×1.06
r_reaper|Soul Element|Boss soul power · Darkness in shells · +12 HP on kill|魂属性|ボスの魂の力 · 弾に闇が宿る · 撃破でHP+12
r_blast|Explosion Element|Boss explosion power · Big explosions · Damage ×1.05|爆発属性|ボスの爆発の力 · 大爆発する弾 · 与ダメ×1.05
r_burst|Rupture Element|Boss rupture power · Shells burst wide · Max HP +10|破裂属性|ボスの破裂の力 · 広く破裂する弾 · 最大HP+10
r_star|Starlight Element|Boss starlight power · Precise hits · Taken ×0.95|星光属性|ボスの星光の力 · 正確に刺さる弾 · 被ダメ×0.95
r_barrage|Bombing Element|Boss bombing power · Carpet-style barrage · Movement ×1.1|爆撃属性|ボスの爆撃の力 · 絨毯のように降る · 移動力×1.1
l_giant|Giant Slayer|More damage to the boss|巨人狩り|ボスへの与ダメージ増加
l_nano|Nano Repair|Recover HP at the start of each of your turns|ナノ修理|自分の番が始まるたびHP回復
l_attr|Attrition Doctrine|Each shot stacks damage for this stage (up to 10)|持久戦教義|撃つたびこのステージの与ダメが蓄積（最大10回）
l_last|Last Resistance|Once per stage, big heal when HP drops below 30%|最後の抵抗|HP30%未満でステージに一度大回復
l_bulwark|Deploy Bulwark|Less damage from boss · More max HP|防壁展開|ボスからの被ダメ減 · 最大HP増
l_fortress|Immortal Fortress|+6 HP each turn · Boss damage taken ×0.75, dealt ×1.2|不滅の要塞|毎番HP+6 · ボスから被ダメ×0.75 · ボスへ与ダメ×1.2
w_sweep|Area Sweep|Blast ×1.35 · Movement ×1.1 (hit several at once)|広域掃討|爆発範囲×1.35 · 移動力×1.1（複数狙い）
w_prey|Pack Hunter|Damage +6% per living foe|群れの狩人|生存する敵1人につき与ダメ+6%
w_bounty|Bounty Hunt|Heal 12 HP per kill|賞金稼ぎ|敵を倒すたびHP12回復
w_phalanx|Breakout|Taken -4% per living foe (max -60%)|包囲突破|生存する敵1人につき被ダメ-4%（最大-60%）
w_frenzy|Chain of Carnage|Heal 18 per kill · Damage +4% per living foe|殺戮の連鎖|撃破ごとにHP18回復 · 敵1人につき与ダメ+4%
w_overlord|Battlefield Ruler|Per living foe: damage +8%, taken -5% · Heal 20 on kill|戦場の支配者|敵1人につき与ダメ+8%・被ダメ-5% · 撃破でHP20回復
d_shelter|Disaster Shelter|All disaster damage ×0.8|災害避難所|全災害ダメージ×0.8
d_parachute|Parachute|Tornado fall damage ×0.65|パラシュート|竜巻の落下ダメージ×0.65
d_seismic|Quake-proofing|Quake damage ×0.6 · Tsunami ×0.85|耐震設計|地震ダメージ×0.6 · 津波×0.85
d_heatshield|Heat Coating|Volcano (lava, lava shells) damage ×0.6|耐熱コーティング|火山（溶岩・溶岩弾）ダメージ×0.6
d_waterproof|Waterproof Armor|Tsunami ×0.6 · Misfire chance in pools ×0.5|防水装甲|津波ダメージ×0.6 · 水中の不発率×0.5
d_radar|Meteor Warning|Meteor ×0.6 · All disaster damage ×0.9|隕石警報|隕石ダメージ×0.6 · 全災害×0.9
d_barrier|Disaster Barrier|All disaster damage ×0.7|防災障壁|全災害ダメージ×0.7
d_amphibious|Amphibious|Misfire chance in pools ×0.4 · Tsunami ×0.8|水陸両用|水中の不発率×0.4 · 津波×0.8
d_stabilizer|Crust Stabilizer|Quake ×0.6 · Volcano ×0.75 · All ×0.85|地殻安定化|地震×0.6 · 火山×0.75 · 全災害×0.85
d_immune|Disaster Immunity|All disasters ×0.6 · Tornado fall ×0.65|災害免疫|全災害×0.6 · 竜巻落下×0.65
c_highangle|Forced High Angle|Firing angle locked to 70°–110°|強制高角|発射角が70°~110°に固定
c_giant|Gigantify|Tank size and hitbox ×1.5|巨大化|戦車の大きさ・当たり判定×1.5
c_glass|Glass Body|Damage taken ×1.3|ガラスの体|被ダメ×1.3
c_damp|Damp Powder|Damage ×0.75|湿った火薬|与ダメ×0.75
c_leak|Oil Leak|Movement ×0.3|燃料漏れ|移動力×0.3
c_windy|Wind-riding Shells|Wind on your shells ×2|風乗り弾|自分の弾への風の影響×2
c_shaky|Shaky Hands|Power varies randomly by ±12% each shot|震える手|撃つたびパワーが±12%ぶれる
c_lead|Lead Shells|Shell speed ×0.85 (about 70% range)|鉛の弾|弾速×0.85（射程約70%）
c_reverse|Reversed Controls|Movement direction is reversed|逆さ操作|移動方向が逆になる
c_frail|Frail|Max HP -20|虚弱体質|最大HP-20
precision|Precise Aim|Basic damage ×1.3|精密照準|通常弾ダメ×1.3
overcharge|Overcharge|Frenzy damage ×1.25|過充填装薬|狂爆弾ダメ×1.25
scatter|Buckshot|Bomblets ×2 (8→16)|散弾|子弾数×2（8→16）
blaze|Blazing Zone|Fire radius ×1.5|燃える領域|炎の範囲×1.5
multidrill|Multi Drill|+2 small drills (50% damage each)|多重ドリル|小ドリル+2（各50%ダメ）
dual|Dual|2 homing shells at 70% each · +1 per upgrade (Dual→Hexa) · up to 4 with Hunter (6 in Adventure)|デュアル|誘導弾2発、各70% · 強化ごとに+1（デュアル→ヘキサ）· ハンター併用で最大4（アドベンチャー6）
crater|Large Warhead|Basic blast ×1.25|大口径弾頭|通常弾の爆発×1.25
tungsten|Tungsten Core|Basic damage ×1.15 · Blast ×1.1|タングステン弾芯|通常弾ダメ×1.15 · 爆発×1.1
shockwave|Shockwave|Frenzy blast ×1.25|衝撃波|狂爆弾の爆発×1.25
demolish|Crushing Charge|Frenzy damage ×1.15 · Blast ×1.1|粉砕装薬|狂爆弾ダメ×1.15 · 爆発×1.1
warhead|Spread Warhead|Bomblet damage ×1.5|拡散弾頭|子弾ダメ×1.5
bomblet|Big Bomblets|Bomblet blast ×1.4|大型子弾|子弾の爆発×1.4
seeker|Precision Seeker|Homing never misfires|精密シーカー|誘導弾の不発なし
hwarhead|Heavy Warhead|Homing damage ×1.4|強化弾頭|誘導弾ダメ×1.4
drillpower|Power Drill|Piercer damage ×1.3 (drills too)|高出力ドリル|貫通弾ダメ×1.3（ドリル含む）
widebore|Wide Bore|Piercer blast ×1.4|広幅掘削|貫通弾の爆発×1.4
napalm|Napalm|Incendiary damage (and burn) ×1.5|ナパーム|焼夷弾ダメ（火傷含む）×1.5
longburn|Long Burn|Fire lasts ×1.7|持続燃焼|炎の持続×1.7
doomsday|Doomsday Shot|Frenzy damage ×1.4 · Blast ×1.2|終末の砲撃|狂爆弾ダメ×1.4 · 爆発×1.2
deadeye|God's Eye|Basic damage ×1.6 · Blast ×1.2|神の目|通常弾ダメ×1.6 · 爆発×1.2
veteran|Veteran|Basic damage ×1.35 · Blast ×1.15|歴戦の勇士|通常弾ダメ×1.35 · 爆発×1.15
inferno|Inferno|Fire radius ×1.4 · Duration ×1.4 · Damage ×1.2|地獄の火|炎の半径×1.4 · 持続×1.4 · ダメ×1.2
hellfire|Hellfire|Damage ×1.6 · Fire radius ×1.5 · Duration ×1.5|業火|ダメ×1.6 · 炎の半径×1.5 · 持続×1.5
shrapnel|Shrapnel Boost|Cluster damage ×1.2 · Blast ×1.15|破片強化|クラスター弾ダメ×1.2 · 爆発×1.15
clusterstorm|Bomb Storm|Bomblets ×2 · Cluster damage ×1.3|爆弾の嵐|子弾数×2 · クラスター弾ダメ×1.3
thruster|Booster|Homing damage ×1.15 · Half misfire|補助推進器|誘導弾ダメ×1.15 · 不発半減
absolute|Absolute Tracking|If terrain blocks it, follows the ground to a sure hit · no misfire, even in water · damage ×1.15|絶対追尾|地形に阻まれても地面沿いに必中 · 水中でも不発なし · ダメ×1.15
hunterkiller|Hunter|Dual shot (stacks with Dual, max 4 · 6 in Adventure) · no misfire · homing damage ×1.3|ハンター|2発発射（デュアルと加算、最大4・アドベンチャー6）· 不発なし · 誘導弾ダメ×1.3
titanshell|Titan Shell|Frenzy damage ×1.5 · Blast ×1.3|巨神の砲弾|狂爆弾ダメ×1.5 · 爆発×1.3
tunnelrat|Tunnel Expert|Piercer damage ×1.15 · Blast ×1.2|坑道の専門家|貫通弾ダメ×1.15 · 爆発×1.2
drillmaster|Drill Master|+2 small drills · Piercer damage ×1.4|ドリルマスター|小ドリル+2 · 貫通弾ダメ×1.4
sharpen|Honed Warhead|Basic damage ×1.2 · Blast ×1.15|研ぎ澄ました弾頭|通常弾ダメ×1.2 · 爆発×1.15
lightpowder|Light Powder|Basic damage ×1.1 · Movement ×1.2|軽量火薬|通常弾ダメ×1.1 · 移動力×1.2
doctrine|Artillery Manual|Basic damage ×1.25 · Taken ×0.92|砲兵教範|通常弾ダメ×1.25 · 被ダメ×0.92
ironfist|Iron Hammer|Frenzy damage ×1.2|鉄槌弾|狂爆弾ダメ×1.2
shatter|Shatter Shell|Frenzy blast ×1.35 · Damage ×1.1|破砕弾|狂爆弾の爆発×1.35 · ダメ×1.1
siegegun|Siege Cannon|Frenzy damage ×1.3 · Blast ×1.15 · Taken ×0.93|攻城砲|狂爆弾ダメ×1.3 · 爆発×1.15 · 被ダメ×0.93
rainfall|Shell Rain|Bomblets ×1.5 (8→12)|弾の雨|子弾数×1.5（8→12）
bombrack|Bomb Rack|Bomblet damage ×1.3 · Blast ×1.1|爆弾ラック|子弾ダメ×1.3 · 爆発×1.1
saturate|Saturation|Bomblets ×1.5 · Cluster damage ×1.25|飽和射撃|子弾数×1.5 · クラスター弾ダメ×1.25
gyro|Gyro|Homing misfire halved · Blast ×1.1|ジャイロ|誘導弾の不発半減 · 爆発×1.1
seekwar|Seeker Warhead|Homing damage ×1.25 · Half misfire|追尾弾頭|誘導弾ダメ×1.25 · 不発半減
lockon|Lock-on|Homing damage ×1.35 · Blast ×1.2 · No misfire|ロックオン|誘導弾ダメ×1.35 · 爆発×1.2 · 不発なし
bore|Drill Blade|Piercer damage ×1.2 (drills too)|掘削刃|貫通弾ダメ×1.2（ドリル含む）
tunneling|Tunneling|Piercer blast ×1.5 · Damage ×1.1|トンネリング|貫通弾の爆発×1.5 · ダメ×1.1
diamondtip|Diamond Tip|Piercer damage ×1.35 · Blast ×1.2|ダイヤチップ|貫通弾ダメ×1.35 · 爆発×1.2
kerosene|Kerosene|Incendiary damage (and burn) ×1.25|灯油|焼夷弾ダメ（火傷含む）×1.25
wildfire|Wildfire|Fire radius ×1.3 · Duration ×1.3|野火|炎の半径×1.3 · 持続×1.3
pyre|Pyre|Damage ×1.3 · Fire radius ×1.25 · Duration ×1.25|火葬場|ダメ×1.3 · 炎の半径×1.25 · 持続×1.25
el_pick|Element Imprint|Choose fire, water, ice, electric or vampire for your basic shell|元素の刻印|火・水・氷・電気・吸血から1つを通常弾に宿す
el_fire|Imprint: Fire|Basic shells leave flames · Blast ×1.08|刻印・火|通常弾が炎を残す · 爆発×1.08
el_water|Imprint: Water|Basic shells leave slippery puddles · +2 HP each turn|刻印・水|滑る水たまりを残す · 毎番HP+2
el_frost|Imprint: Ice|Basic shells freeze the spot · Taken ×0.94|刻印・氷|着弾点を凍らせる · 被ダメ×0.94
el_volt|Imprint: Electric|Basic shells lay electric fields · Wind ×0.8|刻印・電気|電場を張る · 風の影響×0.8
el_blood|Imprint: Vampire|Basic shells absorb some damage as HP|刻印・吸血|与ダメの一部をHPとして吸収
ld_incendiary|Load: Incendiary|Lets you fire the incendiary|焼夷弾装填|焼夷弾を撃てるようになる
ld_cluster|Load: Cluster shell|Lets you fire the cluster shell|クラスター弾装填|クラスター弾を撃てるようになる
ld_homing|Load: Homing shell|Lets you fire the homing shell|誘導弾装填|誘導弾を撃てるようになる
ld_pierce|Load: Piercer|Lets you fire the piercer|貫通弾装填|貫通弾を撃てるようになる
ld_bumper|Load: Bumper shell|Lets you fire the bumper shell|バンパー弾装填|バンパー弾を撃てるようになる
ld_frost|Load: Frost shell|Lets you fire the frost shell|冷却弾装填|冷却弾を撃てるようになる
ld_heavy|Load: Frenzy shell|Lets you fire the frenzy shell|狂爆弾装填|狂爆弾を撃てるようになる
ld_carpet|Load: Carpet bomb|Lets you fire the carpet bomb|絨毯爆撃装填|絨毯爆撃を撃てるようになる
ld_sniper|Load: Sniper shell|Lets you fire the sniper shell|狙撃弾装填|狙撃弾を撃てるようになる
ld_gravity|Load: Gravity shell|Lets you fire the gravity shell|重力弾装填|重力弾を撃てるようになる
reflect|Angle of Incidence|Laser bounces +2|入射角と反射角|レーザー反射+2
amplify|Amplify|Laser width and hit area ×1.5|増幅|レーザーの太さ・判定×1.5
signal|Flare|Missiles +2 (3→5) · 20 center / 15 sides / 10 ends|信号弾|ミサイル+2（3→5）· 中央20／両脇15／端10
emergency|Emergency Signal|Missile damage ×1.5|非常信号|ミサイルダメ×1.5
fission|Fission|Splits into 4 instead of 2|分裂|跳ねた時の分裂が2→4個
jumbo|Jumbo|One big shell bounces 3 times · no split|ジャンボ|大きな弾1つが3回跳ねる · 分裂なし
overload|Overload|Laser damage ×1.3|過負荷|レーザーダメ×1.3
prism|Prism|Bounce +1 · Width ×1.25|プリズム|反射+1 · 太さ×1.25
wide|Wide Bombing|Missile spacing ×1.4|広域爆撃|ミサイル間隔×1.4
bigbomb|Big Missiles|Missile blast ×1.3|大型ミサイル|ミサイルの爆発×1.3
lightslug|Light Warhead|Sniper gravity ×0.6 · flies straighter|軽量弾頭|狙撃弾の重力×0.6 · より直進
hollow|Penetrator Core|Sniper damage ×1.2 (50→60)|高貫通弾芯|狙撃弾ダメ×1.2（50→60）
zeroing|Zeroing|Sniper hit area ×1.5|ゼロイン調整|狙撃弾の当たり範囲×1.5
scope|High-power Scope|Aim line twice as long|高倍率スコープ|照準の点線が2倍
highvolt|High Voltage|Shock damage ×1.5 (14→21, 8→12)|高電圧|感電・放電ダメ×1.5（14→21・8→12）
longarc|Wide Discharge|Shock radius ×1.4 (110→154px)|広域放電|感電範囲×1.4（110→154px）
rubber|Rubber Bounce|Bumper damage ×1.3|ゴムの弾力|バンパー弾ダメ×1.3
heavyball|Heavy Ball|Bumper blast ×1.25|重いボール|バンパー弾の爆発×1.25
eventh|Event Horizon|Black hole pull and crater ×1.15|事象の地平線|引力範囲・崩壊クレーター×1.15
collapse|Collapse Catalyst|Collapse damage ×1.25 (16→20)|崩壊触媒|崩壊ダメ×1.25（16→20）
capacitor|High-capacity Capacitor|Railgun damage ×1.15|大容量コンデンサ|レールガンダメ×1.15
magnet|Magnetic Focus|Rail beam width ×1.4|磁気収束|レールビームの太さ×1.4
preheat|Preheat Coil|Starts at charge 1 after firing (can fire right away)|予熱コイル|発射後チャージ1から開始（すぐ再発射可）
lightspeed|Lightspeed Bounce|Laser damage ×1.3 · Bounce +2 · Width ×1.25|光速反射|レーザーダメ×1.3 · 反射+2 · 太さ×1.25
headshot|Headshot|Sniper damage ×1.5 (50→75) · Hit area ×1.3|ヘッドショット|狙撃弾ダメ×1.5（50→75）· 範囲×1.3
zeropoint|Zero-point Energy|Railgun damage ×1.25 · starts at charge 1|零点エネルギー|レールガンダメ×1.25 · チャージ1から開始
darkmatter|Dark Matter|Gravity damage ×1.15 · Pull ×1.1|暗黒物質|重力弾ダメ×1.15 · 引力×1.1
singularity|Singularity|Gravity damage ×1.4 · Pull ×1.2|特異点|重力弾ダメ×1.4 · 引力×1.2
blackstar|Black Star|Gravity damage ×1.6 · Pull ×1.35|黒い星|重力弾ダメ×1.6 · 引力×1.35
capacitor2|High-capacity Battery|Electro damage ×1.2|大容量バッテリー|エレクトロダメ×1.2
stormcell|Thundercloud|Electro damage ×1.35 · Shock radius ×1.3|雷雲|エレクトロダメ×1.35 · 感電範囲×1.3
thunder|Thor's Hammer|Electro damage ×1.6 · Shock radius ×1.5|雷神の槌|エレクトロダメ×1.6 · 感電範囲×1.5
photon|Photon Storm|Laser damage ×1.5 · Bounce +3 · Width ×1.3|光子の嵐|レーザーダメ×1.5 · 反射+3 · 太さ×1.3
airraid|Air Raid|Missiles +3 · Carpet damage ×1.3|大空襲|ミサイル+3 · 絨毯爆撃ダメ×1.3
superball|Superball|Bumper damage ×1.15 · Blast ×1.1|スーパーボール|バンパー弾ダメ×1.15 · 爆発×1.1
chainreact|Chain Reaction|Splits into 4 · Bumper damage ×1.3|連鎖反応|4分裂 · バンパー弾ダメ×1.3
marksman|Marksman|Sniper damage ×1.3 · Gravity ×0.7 · Aim line ×1.5|名射手|狙撃弾ダメ×1.3 · 重力×0.7 · 照準線×1.5
coilgun|Coilgun|Railgun damage ×1.08|コイルガン|レールガンダメ×1.08
overcap|Overcharged|Railgun damage ×1.15 · Beam width ×1.3|過充電|レールガンダメ×1.15 · ビーム太さ×1.3
mirrorcoat|Mirror Coating|Laser bounce +1|鏡面コーティング|レーザー反射+1
focusbeam|Focused Light|Laser damage ×1.25 · Width ×1.15|集光|レーザーダメ×1.25 · 太さ×1.15
hallmirror|Hall of Mirrors|Laser bounce +3 · Damage ×1.15|鏡の間|レーザー反射+3 · ダメ×1.15
extramag|Extra Magazine|Missiles +1|予備弾倉|ミサイル+1
barrage|Focused Barrage|Missile damage ×1.25 · Blast ×1.15|集中砲火|ミサイルダメ×1.25 · 爆発×1.15
squadron|Bomber Squadron|Missiles +2 · Spacing ×1.2|爆撃編隊|ミサイル+2 · 間隔×1.2
elastic|Elastic Rubber|Bumper damage ×1.2|弾性ゴム|バンパー弾ダメ×1.2
pinball|Pinball|Bumper damage ×1.2 · Blast ×1.2|ピンボール|バンパー弾ダメ×1.2 · 爆発×1.2
multiply|Multiply|Splits into 4 · Bumper damage ×1.15|増殖|4分裂 · バンパー弾ダメ×1.15
longbarrel|Long Barrel|Sniper gravity ×0.75 · Aim line ×1.5|長銃身|狙撃弾の重力×0.75 · 照準線×1.5
armorpierce|AP Sniper|Sniper damage ×1.25 · Hit area ×1.15|徹甲狙撃|狙撃弾ダメ×1.25 · 範囲×1.15
deadshot|One-shot Kill|Sniper damage ×1.4 · Hit area ×1.1|一撃必殺|狙撃弾ダメ×1.4 · 範囲×1.1
railpolish|Polished Rail|Railgun damage ×1.1|研磨レール|レールガンダメ×1.1
wideray|Wide Beam|Rail beam width ×1.3 · Damage ×1.05|広幅ビーム|レールビーム太さ×1.3 · ダメ×1.05
overclock|Overclock|Starts at charge 1 · Railgun damage ×1.1|オーバークロック|チャージ1から開始 · レールガンダメ×1.1
massive|Added Mass|Gravity damage ×1.2|質量増加|重力弾ダメ×1.2
gravwell|Gravity Well|Pull range ×1.3 · Damage ×1.1|重力井戸|引力範囲×1.3 · ダメ×1.1
neutronstar|Neutron Star|Gravity damage ×1.35 · Pull ×1.2|中性子星|重力弾ダメ×1.35 · 引力×1.2
tesla|Tesla Coil|Electro damage ×1.2|テスラコイル|エレクトロダメ×1.2
residual|Residual Charge|Electric field duration ×1.5 · Shock radius ×1.15|残留電荷|電場の持続×1.5 · 感電範囲×1.15
superconductor|Superconductor|Electro damage ×1.3 · Shock radius ×1.3|超伝導|エレクトロダメ×1.3 · 感電範囲×1.3`;
const done = new Map();
for (const line of D.split('\n')) {
  const [id, en, enD, ja, jaD] = line.split('|'), a = FAUG.byId[id];
  if (!a) continue;
  a.name = lang === 'ja' ? ja : en;
  a.desc = lang === 'ja' ? jaD : enD;
  done.set(id, a.desc);
}
const R = [   // [자동 생성 문장, English, 日本語] · # 은 숫자 자리
['필살기 게이지 충전량 ×#','Ultimate gauge gain ×$1','必殺技ゲージ増加量×$1'],
['궁극기 포탄 피해 ×#','Ultimate shell damage ×$1','必殺弾ダメージ×$1'],
['궁극기 포탄 +#발','Ultimate shells +$1','必殺弾+$1発'],
['궁극기를 쓴 뒤 게이지 #% 유지','Keep $1% gauge after ultimate','必殺技後もゲージ$1%維持'],
['궁극기를 쓰면 체력 +#','+$1 HP on ultimate','必殺技使用でHP+$1'],
['고르는 즉시 필살기 게이지 +#','+$1 ultimate gauge now','即時に必殺技ゲージ+$1'],
['내 차례마다 체력 +#','+$1 HP each turn','毎番HP+$1'],
['보스에게 주는 피해 ×#','Damage to boss ×$1','ボスへの与ダメ×$1'],
['보스에게 받는 피해 ×#','Damage from boss ×$1','ボスからの被ダメ×$1'],
['쏠 때마다 피해 \\+#% \\(최대 \\+#%\\)','Damage +$1% per shot (max +$2%)','撃つたびダメージ+$1%（最大+$2%）'],
['위기 때 한 번 체력 +#','+$1 HP once in a crisis','ピンチ時に一度HP+$1'],
['최대 체력 ([+-]?#)','Max HP $1','最大HP$1'],
['치명타 확률 +#%( \\(피해 ×1\\.7\\))?','Crit chance +$1%','会心率+$1%'],
['치명타 피해 ×#','Crit damage ×$1','会心ダメージ×$1'],
['체력 30% 이하인 적에게 피해 ×#','Damage ×$1 to foes at 30% HP or less','HP30%以下の敵にダメージ×$1'],
['체력이 가득 찬 적에게 피해 ×#','Damage ×$1 to foes at full HP','HP満タンの敵にダメージ×$1'],
['잃은 체력 10%마다 주는 피해 +#%','Damage +$1% per 10% HP lost','失ったHP10%ごとに与ダメ+$1%'],
['멀리 있는 적일수록 피해 증가 \\(최대 \\+#%\\)','More damage at long range (max +$1%)','遠いほどダメージ増（最大+$1%）'],
['가까이 있는 적일수록 피해 증가 \\(최대 \\+#%\\)','More damage up close (max +$1%)','近いほどダメージ増（最大+$1%）'],
['준 피해의 #%만큼 체력 회복','Heal $1% of damage dealt','与ダメの$1%を回復'],
['받은 피해의 #%를 쏜 적에게 반사','Reflect $1% of damage taken','被ダメの$1%を反射'],
['#% 확률로 피해 회피','$1% chance to evade','$1%で回避'],
['내 차례마다 피해 # 막는 보호막','Shield blocking $1 each turn','毎番$1を防ぐ盾'],
['바람 영향 ×#','Wind effect ×$1','風の影響×$1'],
['체력 즉시 완전 회복','Full heal now','HPを即時全回復'],
['체력 즉시 \\+# 회복','Heal $1 HP now','HPを即時$1回復'],
['주는 피해 ×#','Damage ×$1','与ダメ×$1'],
['받는 피해 ×#','Damage taken ×$1','被ダメ×$1'],
['이동력 ×#','Movement ×$1','移動力×$1'],
['모든 폭발 범위 ×#','All blast radius ×$1','全爆発範囲×$1'],
['폭발 범위 ×#','Blast radius ×$1','爆発範囲×$1'],
['살아있는 적 1명당 주는 피해 +#%','Damage +$1% per living foe','生存する敵1人につき与ダメ+$1%'],
['살아있는 적 1명당 받는 피해 -#%','Damage taken -$1% per living foe','生存する敵1人につき被ダメ-$1%'],
['적을 쓰러뜨릴 때마다 체력 \\+# 회복','Heal $1 HP per kill','敵を倒すたびHP$1回復'],
['모든 자연재해 피해 ×#','All disaster damage ×$1','全災害ダメージ×$1'],
['해일 웅덩이 속 불발 없음','No misfires in tsunami pools','津波の水中で不発なし'],
['해일 웅덩이 속 불발 확률 ×#','Misfire chance in pools ×$1','水中の不発率×$1'],
['캑터스 피해 ×#','Cactus damage ×$1','サボテンダメージ×$1'],
['박격포 피해 ×#','Howitzer damage ×$1','曲射砲ダメージ×$1'],
['곡사포 피해 ×#','Howitzer damage ×$1','曲射砲ダメージ×$1'],
['소이탄 피해 ×#','Incendiary damage ×$1','焼夷弾ダメージ×$1'],
['일렉트로 피해 ×#','Electro damage ×$1','エレクトロダメージ×$1'],
['광폭탄 피해 ×#','Frenzy shell damage ×$1','狂爆弾ダメージ×$1'],
['중력탄 피해 ×#','Gravity shell damage ×$1','重力弾ダメージ×$1'],
['유도탄 피해 ×#','Homing damage ×$1','誘導弾ダメージ×$1'],
['흡혈탄 피해 ×#','Vampire shell damage ×$1','吸血弾ダメージ×$1'],
['레이저 피해 ×#','Laser damage ×$1','レーザーダメージ×$1'],
['물폭탄 피해 ×#','Water bomb damage ×$1','水爆弾ダメージ×$1'],
['저격탄 피해 ×#','Sniper shell damage ×$1','狙撃弾ダメージ×$1'],
['섀도우 피해 ×#','Shadow damage ×$1','シャドウダメージ×$1'],
['집속탄 피해 ×#','Cluster damage ×$1','クラスター弾ダメージ×$1'],
['고폭탄 피해 ×#','HE damage ×$1','榴弾ダメージ×$1'],
['파열탄 피해 ×#','Burst shell damage ×$1','破裂弾ダメージ×$1'],
['별빛탄 피해 ×#','Starlight damage ×$1','星光弾ダメージ×$1'],
['융단 폭격 피해 ×#','Carpet bombing damage ×$1','絨毯爆撃ダメージ×$1'],
['지진 피해 ×#','Quake damage ×$1','地震ダメージ×$1'],
['화산 피해 ×#','Volcano damage ×$1','火山ダメージ×$1'],
['해일 피해 ×#','Tsunami damage ×$1','津波ダメージ×$1'],
['운석 피해 ×#','Meteor damage ×$1','隕石ダメージ×$1'],
['토네이도 피해 ×#','Tornado damage ×$1','竜巻ダメージ×$1'],
['효과가 남는 차례 +#','Effect lasts +$1 turns','効果持続+$1ターン'],
['효과 범위 ×#','Effect radius ×$1','効果範囲×$1'],
['지속 시간 ×#','Duration ×$1','持続時間×$1'],
['최대 피해 거리 # → #px','Max damage distance $1 → $2px','最大ダメージ距離$1→$2px'],
['불발 없음','No misfires','不発なし'],
['불발 확률 ×#','Misfire chance ×$1','不発率×$1'],
['흡혈 회복 비율 +#%p','Vampire healing +$1%p','吸血回復率+$1%p'],
['반사 +#','Bounces +$1','反射+$1'],
['굵기·판정 범위 ×#','Width and hit area ×$1','太さ・判定×$1'],
['저격탄 피격 범위 ×#','Sniper hit area ×$1','狙撃弾の当たり範囲×$1'],
['탄 수 ×#','Shell count ×$1','弾数×$1'],
['기본탄 피해 ×#','Basic shell damage ×$1','通常弾ダメージ×$1'],
['포탄에 다른 탄의 특성이 깃들어요','Shells gain another shell trait','弾に別の弾の特性が宿る'],
['토네이도 낙하 피해 ×#','Tornado fall damage ×$1','竜巻の落下ダメージ×$1'],
['화산\\(용암\\) 피해 ×#','Volcano (lava) damage ×$1','火山（溶岩）ダメージ×$1'],
['지진·화산\\(용암\\) 피해 ×#','Quake and lava damage ×$1','地震・溶岩ダメージ×$1'],
['운석·화산\\(용암\\) 피해 ×#','Meteor and lava damage ×$1','隕石・溶岩ダメージ×$1'],
];
const rx = R.map(([ko, en, ja]) => [new RegExp('^' + ko.replace(/(?<!\\)\+(?![?)])/g, '\\+').replace(/#/g, '(\\d+(?:\\.\\d+)?)') + '$'), lang === 'ja' ? ja : en]);
const part = s => {
  const [, head, body] = s.match(/^(✨ (?:(?:MAX|3단계) 보너스: )?)?([\s\S]*)$/);
  const h = (head || '').replace('MAX 보너스: ', lang === 'ja' ? 'MAXボーナス: ' : 'MAX bonus: ').replace('3단계 보너스: ', lang === 'ja' ? '3段階ボーナス: ' : 'Level 3 bonus: ');
  const r = rx.find(([re]) => re.test(body));
  return h + (r ? body.replace(r[0], r[1]) : body);
};
const orig = FAUG.describe;   // 1단계 설명은 번역문을 그대로 보여 줘요
FAUG.describe = (id, L, A = 1) => {
  const key = typeof id === 'string' ? id : id && id.id;
  return (L || 1) <= 1 && A === 1 && done.has(key) ? done.get(key) : orig(id, L, A).split(' · ').map(part).join(' · ');
};
})();
