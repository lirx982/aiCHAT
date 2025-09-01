const path = require('path')
// user-agent 把浏览器的userAgent变成一个对象
// webpack-dev-server webpack的开发服务器
const HtmlWebpackPlugin = require('html-webpack-plugin'); //生成出html文件
const { escape } = require('querystring');
module.exports = {
    entry: './src/index.js', // 入口文件
    context: process.cwd(), // 上下文目录
    mode: 'development', // 开发模式
    output: { // 输出目录
        path: path.resolve(__dirname, 'dist'), // 输出路径
        filename: 'monitoring.js' // 文件名
    },
    devServer: { // 开发模式配置
        // contentBase: path.resolve(__dirname, 'dist'), // 静态文件目录
        static: path.resolve(__dirname, 'dist'), // 静态文件目录
        port: 9000, // 端口
        compress: true, // 启用压缩
        setupMiddlewares: (middlewares, devServer) => {
            if (!devServer) {
                throw new Error('webpack-dev-server is not defined');
            }
            devServer.app.use((req, res, next) => {
                if (req.path === '/success') {
                    res.json({ id: 1 });
                } else if (req.path === '/error') {
                    res.sendStatus(500);
                } else {
                    // 继续处理其他请求
                    next();
                }
            });

            return middlewares;
        }
    },
    plugins: [ // 插件
        new HtmlWebpackPlugin({ // 自动打包出html文件
            template: './src/index.html',
            inject: 'head' // 注入的地方
        })
    ]
};