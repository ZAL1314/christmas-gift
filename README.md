# 🎄 lucian-peng-christmas-tree

> 一棵会发光、也会听你话的粒子圣诞树。
> Three.js 着色器粒子 + MediaPipe 手势识别，单文件 HTML，不需要编译、不需要后端。



![预览](preview.png)



***

## ✨ 这棵树有什么



* **粒子树体**：七层雪松枝裙，枝条从树干向外下垂，层沿单独勾亮，层与层之间才有立体感

* **棕色树干**：木纹粒子堆出的树干下粗上细，树根在地面铺开一圈，接上积雪

* **开场生长**：点「开启圣诞树」后，整棵树从树根一层层往上旋着长出来，挂饰跟着对应枝叶出现，树顶金星最后点亮

* **手势互动**：张开手掌整团粒子炸成星云并跟着手走，握拳聚拢放烟花，食指拇指捏合影集放大

* **照片上树**：把照片裱进金色相框挂在松枝上，最多 24 张

* **礼盒惊喜**：树上十几个红金小礼盒，点一下开盖，里面弹出你的照片

* **金色丝带**：一条粒子缎带绕树三圈，和镜头绕行方向相反地缓缓转

* **六套配色**：松林 / 冰晶 / 玫瑰 / 极光 / 鎏金 / 绯红，一键切换，整棵树实时重刷颜色

* **树顶金星**：干净的金色五角星，不加光束、不加光晕，每帧朝向镜头



***

## 🎮 怎么玩



| 操作         | 效果                |
| ---------- | ----------------- |
| 张开手掌（≥4 指） | 粒子散开成星云，照片跟着手掌一起漂 |
| 握紧拳头       | 聚拢并放一轮烟花          |
| 食指拇指捏合     | 居中放大一张照片，再捏一次收起   |
| 左右挥手       | 绕着树转视角            |
| 点礼盒        | 盒盖掀开，弹出金框照片       |
| 点相框        | 居中放大，再点收起         |
| 鼠标拖拽 / 滚轮  | 旋转 / 缩放           |
| 双击 / 空格    | 放烟花 / 散开合拢        |



***

## 🚀 本地运行

> ⚠️ 摄像头只在 
>
> `http://localhost`
>
>  或 
>
> `https://`
>
>  下可用，
>
> **直接双击&#x20;**
>
> `index.html`
>
> **（file://）会失效**
>
> 。

**方式一（推荐）**：双击 `启动.bat`，自动起本地服务并打开浏览器。

**方式二**：命令行进入本目录



```
node serve.js
# 然后浏览器打开 http://localhost:8849/
```

**方式三**：任选静态服务器



```
python -m http.server 8849
# 或
npx serve .
```



***

## 📁 目录结构



```
lucian-peng-christmas-tree/
├── index.html                 # 全部逻辑在这里（着色器、手势、照片、主题、烟花）
├── serve.js                   # 本地静态服务器（端口 8849）
├── 启动.bat                   # 双击启动
├── music.mp3                  # 背景音乐，可换成自己的
├── preview.png                # README 预览图
├── .gitignore
├── README.md
└── lib/
    ├── three.min.js           # Three.js
    ├── EffectComposer2.js     # 后期处理管线
    ├── ShaderPass.js
    ├── RenderPass.js
    ├── MaskPass.js
    ├── CopyShader.js
    ├── LuminosityHighPassShader.js
    ├── UnrealBloomPass.js     # 泛光
    ├── realistic_tree.js
    └── hands/                 # MediaPipe Hands 离线模型
        ├── hands.js
        ├── hands_assets.js    # 模型资源（最大，约 25MB）
        ├── hands.binarypb
        ├── hand_landmark_lite.tflite
        ├── hands_solution_packed_assets.data
        ├── hands_solution_packed_assets_loader.js
        └── hands_solution_{simd_,}wasm_bin.{js,wasm}
```

> 目录结构不能动：
>
> `index.html`
>
>  按相对路径加载 
>
> `lib/`
>
> ，挪位置会白屏。



***

## 🛠 技术栈



| 模块                               | 说明                                            |
| -------------------------------- | --------------------------------------------- |
| Three.js                         | 场景、相机、`THREE.Points` 粒子、`THREE.Sprite` 挂饰     |
| 自定义 Shader                       | 顶点着色器负责绕轴自转、呼吸浮动、散开、跟手、从下往上生长；片元着色器负责圆点柔边与呼吸闪 |
| EffectComposer + UnrealBloomPass | 泛光，让粒子和金星有光晕                                  |
| MediaPipe Hands                  | 21 关键点手势识别，本地离线模型，不走网络                        |
| Canvas 程序化贴图                     | 金色相框、礼盒（开 / 合两态）、蝴蝶结、柔光，全部代码画出来，不依赖图片素材       |

**性能取舍**：手机端自动降配（枝条 26 根 / 灯 110 / 彩球 14 / 丝带 1500 粒 / 礼盒 10 个），并关闭部分后期。



***

## 🌐 部署成网页给别人看

整个文件夹就是一个纯静态站点，任选一种：



1. **Netlify**：打开 [https://app.netlify.com/drop](https://app.netlify.com/drop)，把整个文件夹拖进去，几秒得到一个 `xxx.netlify.app`

2. **Cloudflare Pages**：`dash.cloudflare.com` → Workers & Pages → 上传资源，得到 `xxx.pages.dev`

3. **Vercel**：新建项目，导入这个文件夹，得到 `xxx.vercel.app`

4. **自己的服务器**：全部文件丢到网站根目录，入口 `index.html`

线上体验：[https://4mn1fmcwt7qb4.doubao.link/app/app\_17kannbukfj](https://4mn1fmcwt7qb4.doubao.link/app/app_17kannbukfj)



***

## 📤 怎么把这份代码推上 Gitee

**最快：双击&#x20;**`一键推送到Gitee.bat`，脚本会依次完成初始化、提交、关联远程、推送。

前置条件只有一个：电脑上装了 Git（[https://git-scm.com/download/win](https://git-scm.com/download/win)）。没装的话脚本会提示你去装。

手动版命令（想在任意目录里做，就按这个顺序敲）：



```
git config --global user.name  "彭胤桐"
git config --global user.email "17965615+peng-yintong@user.noreply.gitee.com"

git init
git add -A
git commit -m "feat: 粒子圣诞树 v1.0"
git branch -M master
git remote add origin https://gitee.com/peng-yintong/lucian-peng-christmas-tree.git
git push -u origin master
```

几个容易踩的点：



* 先在 Gitee 上建好**空仓库**（名称 `lucian-peng-christmas-tree`，**不要**勾选「初始化 README」），否则推送会因为远端已有提交被拒

* 首次推送弹窗登录时，密码填 **私人令牌**（[gitee.com](https://gitee.com) → 设置 → 私人令牌，勾 `projects`），不是登录密码

* 仓库里有个约 25MB 的 `hands_assets.js`，首次推送会慢一点，属于正常现象

* 推上去之后想要一个能直接打开的网址：仓库页 → 服务 → **Gitee Pages** → 启动，入口就是 `index.html`



***

## ❓ 常见问题

**摄像头没反应？**



1. 确认地址是 `http://localhost:8849/` 或 `https://` 开头，不是 `file://`

2. 确认浏览器地址栏左侧的摄像头权限是「允许」

3. 微信内置浏览器不支持摄像头 API，点右上角「・・・」选择「在浏览器中打开」

4. 如果提示设备被占用，关掉会议软件、录屏软件再试

**网页白屏？**

八成是 `lib/` 没跟着一起上传，或目录层级被压平了。保持 `index.html` 与 `lib/` 同级。

**能换主题吗？**

点「切换主题」按钮，或在网址后加 `?theme=0~5` 指定默认主题（0 松林 / 1 冰晶 / 2 玫瑰 / 3 极光 / 4 鎏金 / 5 绯红）。

**背景音乐能换吗？**

点「上传音乐」选本地 mp3，只对当前会话生效；想永久替换，直接把根目录 `music.mp3` 换掉。

**包里为什么这么大？**

`lib/hands/hands_assets.js` 占了约 25MB，它是离线手势模型。删掉体积能降到 4MB 左右，但隔空手势就没了。



***

## 📄 说明

个人项目，代码可自由参考。背景音乐来自公共素材，商用请自行确认授权。