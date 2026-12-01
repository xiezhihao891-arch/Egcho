# Egcho

定位附近最近的**公共厕所**和**酒吧**，并写出每一处已经能核实的特别的点。

Egcho 不会编造店名、评分或照片。地点来自 [OpenStreetMap](https://www.openstreetmap.org/copyright)，照片只在该地点本身带有维基百科 / Wikimedia / OSM 公开图片时才会显示。

<p align="center">
  <img src="docs/screen-home.png" alt="Egcho 首页" width="360" />
  <img src="docs/screen-settings.png" alt="Egcho 设置" width="360" />
</p>


## 下载安装（不用会写代码也可以）

打开最新发布页：

**https://github.com/xiezhihao891-arch/Egcho/releases/latest**

往下拉到 **Assets**，下载 `Egcho-0.1.0.apk`。

1. 用 Android 8.0 或更新的手机打开这个文件。
2. 如果系统提示「禁止安装未知来源的应用」，按提示允许「从此来源安装」，再回到文件重新点一次。
3. 安装完成后，桌面上会出现 Egcho 图标（橙红底、浅色地点针和回声圆环）。
4. 第一次打开会申请**定位权限**。请选择允许，否则 App 无法用 GPS 查找附近。若你拒绝了，可以再到系统设置里打开，或在 App 里改用手输位置（这只是备用方式）。
5. 打开右上角 **设置**，填入你自己的 AI 接口：
   - **API 地址**：一般填到 `/v1`，例如 `https://api.openai.com/v1`，或其他兼容 OpenAI 的地址。
   - **API key**：把密钥粘贴进去。保存后不会再完整显示，只保存在这台手机上。
   - **模型**：例如 `gpt-4o-mini`，或你的服务商提供的模型名。
6. 保存后，App 会自动读取定位，联网查找附近的公共厕所和酒吧，并按距离由近到远排列。

目前提供 Android 安装包。这次没有同步做 Windows 版，以免推迟手机版发布。

## 它做什么

- **定位**：使用系统定位权限读取当前位置。权限被拒绝或拿不到定位时，会清楚说明，并允许手输地名作为备用。
- **真实地点**：向 OpenStreetMap 的 Overpass 接口查询 `amenity=toilets`、`amenity=bar` 和 `amenity=pub`，按直线距离排序。
- **特别的点**：把地图里已经有的标签（开放时间、是否收费、无障碍、尿布台、运营方、户外座位等）交给你填写的模型来写成短句。未知的就写未知，不编造。
- **图片**：只有找到该地点的公开实拍链接时才显示照片，并附来源与许可。没有实拍时会标明「没有实拍照片」，最多用一张带版权说明的 OpenStreetMap 位置示意图，不会用生成图或随机图库冒充该地点。
- **怎么走**：可调用手机里的地图 App，或在 OpenStreetMap 中打开坐标。

## 隐私

定位和 API key 只留在这台设备上。附近地点查询会发到 OpenStreetMap；特别的点由你配置的模型来写。Egcho 项目本身不运行用于收集密钥的服务器。

## 开发

```bash
npm install
npm test
npm run dev
npm run build:apk
```

打包密钥存放在本机 `/home/box/.egcho/`（或你自己的 keystore），`android/keystore.properties` 和 `*.jks` / `*.keystore` 不会提交到 Git。仓库里只保留 `android/keystore.properties.example`。

许可为 MIT。地图数据 © OpenStreetMap contributors。
