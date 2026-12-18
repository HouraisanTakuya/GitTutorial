# 给 Codex 桌面端的完整重绘任务指令

请将以下 `---` 之间的内容整段复制到打开了 `c:\course\git-course\GitTutorial` 项目的 Codex 桌面端中运行：

---

请使用当前可用的图像生成工具，为本项目 `c:\course\git-course\GitTutorial` 重绘以下 6 位《Melty Blood》角色的立绘，并直接覆盖保存到 `assets/` 对应路径（JPG 格式，3:4 竖幅构图，无文字、无水印）。

### 统一画风基准（必须严格对齐）
所有 6 张立绘必须与以下 3 张已定稿立绘保持完全一致的**现代武内崇（TYPE-MOON）日系赛璐璐平涂画风、线条粗细、柔和光影与 3:4 大半身（膝上/大腿以上）构图**：
- `assets/char-arcueid.jpg`（红月星空氛围基准）
- `assets/char-akiha.jpg`（暗夜远野宅邸庭院氛围基准）
- `assets/char-vlov.jpg`（原作还原度与红月都市融合基准）

---

### 需重绘的 6 张立绘与参考图清单

#### 1. 翡翠 & 琥珀 -> 覆盖 `assets/char-hisui-kohaku.jpg`
- **原作外形参考图**：`_refs/hisui.png`、`_refs/kohaku.png`
- **画风参考图**：`assets/char-akiha.jpg`、`assets/char-arcueid.jpg`
- **绘制要求**：3:4 竖幅大半身双人立绘。左侧为翡翠（严格还原 `_refs/hisui.png` 的短发、冷峻温顺神情与黑白女仆装），右侧为琥珀（严格还原 `_refs/kohaku.png` 的笑容、丝带发饰、红粉色和服配白色割烹着围裙与竹扫帚）。背景为月光照耀下的传统日式远野宅邸廊下与庭院（与 `assets/char-akiha.jpg` 夜景光影一致）。

#### 2. 猫姬 -> 覆盖 `assets/char-neco-arc.jpg`
- **原作外形参考图**：`_refs/neco_arc.png`
- **画风参考图**：`assets/char-arcueid.jpg`
- **绘制要求**：3:4 竖幅立绘。严格还原 `_refs/neco_arc.png` 中《Melty Blood: Type Lumina》猫姬的 Q 版比例、猫耳、红眼、得意猫嘴、白色高领毛衣与紫蓝百褶裙，摆出充满戏谑感的动态姿势；背景为深蓝星空、巨大猩红满月与白色月光环绕特效（与 `assets/char-arcueid.jpg` 背景色调统一）。

#### 3. 瓦拉契亚之夜 -> 覆盖 `assets/char-wallachia.jpg`
- **原作外形参考图**：`_refs/wallachia.png`、`_refs/wara_m.png`
- **画风参考图**：`assets/char-vlov.jpg`、`assets/char-arcueid.jpg`
- **绘制要求**：3:4 竖幅大半身立绘。严格还原 `_refs/wallachia.png` 的金色中分齐肩发、瘦削贵族面容、猩红衬里的黑紫色高领宽大歌剧披风、镶金边深紫礼服与白色荷叶袖口；露出狂气而充满戏剧感的神情，单手微抬召唤猩红雾气，背景为巨大猩红满月与暗夜都市剪影。

#### 4. 希耶尔 -> 覆盖 `assets/char-ciel.jpg`
- **原作外形参考图**：`_refs/ciel.png`
- **画风参考图**：`assets/char-arcueid.jpg`、`assets/char-akiha.jpg`
- **绘制要求**：3:4 竖幅大半身立绘。严格还原 `_refs/ciel.png` 中《Melty Blood: Type Lumina》希耶尔的深蓝短发与标志性呆毛、蓝色眼眸、现代化深蓝白配色圣堂教会代行者外套，指间夹着数柄泛着淡蓝微光的金属黑键，背景为暗蓝月夜与哥特教堂屋顶剪影。

#### 5. 紫苑·艾尔特纳姆·阿特拉斯亚 -> 覆盖 `assets/char-sion.jpg`
- **原作外形参考图**：`_refs/sion_full.png`、`_refs/sion_m.png`
- **画风参考图**：`assets/char-arcueid.jpg`、`assets/char-akiha.jpg`
- **绘制要求**：3:4 竖幅大半身立绘。严格还原 `_refs/sion_full.png` 中原版《Melty Blood》紫苑的紫发长辫、紫色眼眸、深紫梅红色阿特拉斯院制服（白领、金黄领巾、肩章徽记），手持手枪，纤细发光的银蓝色以太细丝（Etherlite）在身周优雅盘旋，背景为暗夜星空与微弱红月光晕。

#### 6. 远野志贵 -> 覆盖 `assets/char-shiki.jpg`
- **原作外形参考图**：`_refs/shiki.png`
- **画风参考图**：`assets/char-arcueid.jpg`、`assets/char-akiha.jpg`
- **绘制要求**：3:4 竖幅大半身立绘。严格还原 `_refs/shiki.png` 中《Melty Blood: Type Lumina》远野志贵的蓬松黑色短发、黑色矩形眼镜、深蓝色立领学生服（金色纽扣与白色衬衫内领）以及反手握持短刀“七津夜”的姿势；镜片后的双眸透出淡淡的冰蓝色直死之魔眼微光，暗夜都市背景中漂浮着纤细发光的猩红与冰蓝“死之线”。

---

完成后请确认 6 个文件均已覆盖至 `assets/` 目录且网页 `characters.html` 中引用正常。
