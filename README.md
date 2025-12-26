# 客诉007网页克隆

这是一个从 http://ks25.ks.whzj1688.com/kesu/ 克隆的网页项目。

## 文件说明

- `index.html` - 主入口HTML文件（推荐使用）
- `新建 文本文档.html` - 原始HTML文件
- `kesu/assets/` - 静态资源目录（CSS、JS、图片等）
- `start-server.bat` - Windows批处理文件，用于启动本地服务器
- `start-server.py` - Python脚本，用于启动本地服务器

## 运行方法

### 方法1：使用Python服务器（推荐）

1. 确保已安装Python 3.x
2. 双击运行 `start-server.bat` 或在命令行执行：
   ```bash
   python start-server.py
   ```
3. 在浏览器中访问：
   - http://localhost:8000/index.html
   - 或完整路径：http://localhost:8000/index.html#/pages/rending/rending?companyid=92440106MAG0BNR6X0

### 方法2：使用Node.js服务器

```bash
npx http-server -p 8000
```

### 方法3：使用其他静态服务器

可以使用任何静态文件服务器，如：
- VS Code的Live Server插件
- PHP内置服务器：`php -S localhost:8000`
- 其他HTTP服务器工具

## 注意事项

⚠️ **重要提示**：

1. **不能直接双击HTML文件打开**：由于路径和CORS限制，必须通过HTTP服务器访问。

2. **API调用可能失败**：原网页需要调用后端API（如 `client/pub.common.getrending`），本地运行可能无法正常获取数据。如果需要完整功能，可能需要：
   - 配置API代理
   - 修改代码使用mock数据
   - 连接到原始服务器（可能有CORS限制）

3. **路径问题**：已将所有资源路径修改为相对路径，确保在本地服务器环境下可以正常加载。

## 项目结构

```
可信企业/
├── index.html                  # 主HTML文件（推荐）
├── 新建 文本文档.html          # 原始HTML文件
├── kesu/
│   └── assets/                # 静态资源
│       ├── index-BIb7pfmt.js  # 主JS文件
│       ├── index-B7fwhxPW.css  # 主CSS文件
│       ├── pages-rending-rending.DHqYb2Ip.js  # 页面JS
│       └── ...                 # 其他资源文件
├── start-server.bat            # Windows启动脚本
├── start-server.py             # Python服务器脚本
└── README.md                   # 说明文档
```

## 技术栈

- Uni-app框架
- Vite构建工具
- Vue.js

## 问题排查

如果页面显示空白：

1. 检查浏览器控制台（F12）是否有错误信息
2. 确认所有资源文件都在 `kesu/assets/` 目录下
3. 确认使用HTTP服务器访问，而不是直接打开文件
4. 检查网络请求是否成功加载了所有资源

