# Egcho

出国时定位附近最近的**公共厕所**和**酒吧**，并写出每一处已经能核实的特别的点。

Egcho 不会编造店名、评分或照片。地点只来自 [OpenStreetMap](https://www.openstreetmap.org/copyright) 上已经标注的真实结果。查找附近**不需要**高德、腾讯或其他地图开发者 Key。

这一版面向已经出国的人使用，不再为了在中国大陆直连去做特殊适配。OpenStreetMap 在各地的标注完整程度不一样，查询接口（Overpass）有时会比较慢或暂时不可用。使用前需要允许定位权限。

<p align="center">
  <img src="docs/screen-home.png" alt="Egcho 首页" width="360" />
  <img src="docs/screen-settings.png" alt="Egcho 设置" width="360" />
</p>

## 下载安装（不用会写代码也可以）

打开最新发布页：

**https://github.com/xiezhihao891-arch/Egcho/releases/latest**

往下拉到 **Assets**，下载 `Egcho-0.4.0.apk`（请用 0.4.0，会覆盖 0.3.0 及更早版本）。

1. 用 Android 8.0 或更新的手机打开这个文件。
2. 如果系统提示「禁止安装未知来源的应用」，按提示允许「从此来源安装」，再回到文件重新点一次。
3. 安装完成后，桌面上会出现 Egcho 图标（橙红底、浅色地点针和回声圆环）。
4. 第一次打开会申请**定位权限**。请选择允许，否则 App 无法用 GPS 查找附近。若你拒绝了，可以再到系统设置里打开，或在 App 里改用手输位置（这只是备用方式）。
5. 打开后会按定位查找附近的公共厕所和酒吧。若还想让应用写出「特别的点」，再到右上角 **设置** 填写你自己的 AI 接口：
   - **API 地址**：一般填到 `/v1`，例如 `https://api.openai.com/v1`。
   - **API key**：把密钥粘贴进去。保存后不会再完整显示，只保存在这台手机上。
   - **模型**：例如 `gpt-4o-mini`，或你的服务商提供的模型名。
6. 密钥不要发到聊天里。

目前提供 Android 安装包。这次没有同步做 Windows 版，以免推迟手机版发布。

## 它做什么

- **定位**：使用系统定位权限读取当前位置。权限被拒绝或拿不到定位时，会清楚说明，并允许手输地名作为备用。坐标使用手机 GPS（WGS-84）。
- **真实地点**：向 OpenStreetMap 查询 `amenity=toilets`、`amenity=bar`、`amenity=pub` 和 `amenity=biergarten`，按直线距离排序。不需要地图 Key。
- **特别的点**：把地图里已经有的标签交给你填写的模型来写成短句。未知的就写未知，不编造。不填 API 也能查看附近地点。
- **图片**：只有找到该地点的公开实拍链接（例如维基媒体或 OSM 上允许的图片地址）时才显示照片，并附来源。没有就标明「没有实拍照片」，再用 OpenStreetMap 位置示意图作为背景，不会用生成图或随机图库冒充。
- **怎么走**：打开 Google 地图的步行路线。「在地图打开」指向 OpenStreetMap。

## 隐私

定位和 AI 密钥只留在这台设备上。附近地点查询会发到 OpenStreetMap 的 Overpass 接口；地名解析发到官方 Nominatim。特别的点由你配置的模型来写。Egcho 项目本身不运行用于收集密钥的服务器。

## 使用时可能遇到的情况

- 需要先允许定位权限。
- 各地 OpenStreetMap 标注完整程度不同，附近没有结果不一定是故障。
- Overpass 公共接口有时会比较慢，或暂时不可用，可以稍后再试。
- 该地点可能没有公开实拍照片。

## 开发

```bash
npm install
npm test
npm run dev
npm run build:apk
```

打包密钥存放在本机 `/home/box/.egcho/`（或你自己的 keystore），`android/keystore.properties` 和 `*.jks` / `*.keystore` 不会提交到 Git。仓库里只保留 `android/keystore.properties.example`。

许可为 MIT。地图数据 © OpenStreetMap contributors。
