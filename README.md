# Egcho

定位附近最近的**公共厕所**和**酒吧**，并写出每一处已经能核实的特别的点。

Egcho 不会编造店名、评分或照片。地点来自 [OpenStreetMap](https://www.openstreetmap.org/copyright)。

**0.2.0 起，面向中国大陆用户做了联网调整**：查找附近和地名解析会优先走国内通常能访问、且不需要再注册密钥的公开接口，不必为了查厕所和酒吧去开 VPN。DeepSeek 等国内可用的 API 填在「设置」里即可。这台构建环境不在大陆，无法代替真实手机做一次完整验通；若你那边仍有接口连不上，请告诉我。

<p align="center">
  <img src="docs/screen-home.png" alt="Egcho 首页" width="360" />
  <img src="docs/screen-settings.png" alt="Egcho 设置" width="360" />
</p>

## 下载安装（不用会写代码也可以）

打开最新发布页：

**https://github.com/xiezhihao891-arch/Egcho/releases/latest**

往下拉到 **Assets**，下载 `Egcho-0.2.0.apk`（请用 0.2.0，不要再装 0.1.0）。

1. 用 Android 8.0 或更新的手机打开这个文件。
2. 如果系统提示「禁止安装未知来源的应用」，按提示允许「从此来源安装」，再回到文件重新点一次。
3. 安装完成后，桌面上会出现 Egcho 图标（橙红底、浅色地点针和回声圆环）。
4. 第一次打开会申请**定位权限**。请选择允许，否则 App 无法用 GPS 查找附近。若你拒绝了，可以再到系统设置里打开，或在 App 里改用手输位置（这只是备用方式）。
5. 打开右上角 **设置**，填入你自己的 AI 接口：
   - **API 地址**：一般填到 `/v1`，例如 `https://api.deepseek.com` 或 `https://api.openai.com/v1`。
   - **API key**：把密钥粘贴进去。保存后不会再完整显示，只保存在这台手机上。
   - **模型**：例如 DeepSeek 的 `deepseek-flash`，或你的服务商提供的模型名。
6. 保存后，App 会自动读取定位，联网查找附近的公共厕所和酒吧，并按距离由近到远排列。

目前提供 Android 安装包。这次没有同步做 Windows 版，以免推迟手机版发布。

## 它做什么

- **定位**：使用系统定位权限读取当前位置。权限被拒绝或拿不到定位时，会清楚说明，并允许手输地名作为备用。定位只在这台设备上完成，不依赖 VPN。
- **真实地点**：向 OpenStreetMap 查询 `amenity=toilets`、`amenity=bar` 和 `amenity=pub`，按直线距离排序。优先使用 [VK Maps Overpass](https://maps.mail.ru/osm/tools/overpass/api/interpreter)（俄罗斯节点，有国内开发者在 2025 年 5 月实测无需代理可访问），失败时再尝试 `overpass-api.de` 等国际备用接口。
- **地名**：手输位置和把坐标显示成地名时，优先使用国内托管、文档写明无需密钥的 [镜像地球 Nominatim 兼容接口](https://open.mirror-earth.com/docs/get-started/authentication)（数据同样来自 OSM，遵循 ODbL）。官方 `nominatim.openstreetmap.org` 据 GreatFire 在大陆会被拦截，只作为备用。
- **特别的点**：把地图里已经有的标签交给你填写的模型来写成短句。未知的就写未知，不编造。DeepSeek 等接口在国内一般可直连。
- **图片**：只有找到该地点的公开实拍链接时才显示照片，并附来源与许可。目前实拍主要来自维基媒体，在大陆常常打不开；打不开时会标明「没有实拍照片」，不会用生成图或随机图库冒充。没有实拍时，会尽量用 `tile.openstreetmap.de` 的位置示意图（GreatFire 在 2026 年 5 月曾测大陆可访问，之后未再测，不能保证现在一定通）；瓦片也失败时，只保留文字说明和坐标。
- **怎么走**：请用「怎么走」打开手机里的地图 App。旁边的「在地图打开」指向 openstreetmap.org，在大陆可能打不开。

## 隐私

定位和 API key 只留在这台设备上。附近地点查询会发到上面列出的 OpenStreetMap 接口（优先 VK Maps Overpass）；地名解析会发到镜像地球，必要时再尝试官方 Nominatim。特别的点由你配置的模型来写。Egcho 项目本身不运行用于收集密钥的服务器。

## 仍可能需要国际网络的部分

- 维基媒体的实拍照片、Wikidata / Wikipedia 解析。
- 国际 Overpass、官方 Nominatim，以及 openstreetmap.org 的网页地图——仅在优先接口失败时才会用到，或只用于「在地图打开」。
- `tile.openstreetmap.de` 的位置示意图：以往有可达记录，但不能保证。

中国范围内的 OSM 标注往往比商业地图少，偏门地点可能查不到，这不是网络问题。

## 开发

```bash
npm install
npm test
npm run dev
npm run build:apk
```

打包密钥存放在本机 `/home/box/.egcho/`（或你自己的 keystore），`android/keystore.properties` 和 `*.jks` / `*.keystore` 不会提交到 Git。仓库里只保留 `android/keystore.properties.example`。

许可为 MIT。地图数据 © OpenStreetMap contributors。
