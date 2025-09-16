const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

const modoDev = process.env.NODE_ENV !== 'production';

module.exports = {
    mode: modoDev ? 'development' : 'production',
    entry: './src/index.js',
    devServer: {
        static: {
            directory: path.resolve(__dirname, 'build'),
        },
        port: 9000,
        open: true,
    },
    optimization: {
        minimize: !modoDev,
        minimizer: [new TerserPlugin()],
    },
    output: {
        filename: 'app.js',
        path: path.resolve(__dirname, 'build'),
        clean: true, // limpa a pasta build antes de gerar arquivos
    },
    plugins: [
        new MiniCssExtractPlugin({ filename: 'estilo.css' }),
        new CopyWebpackPlugin({
            patterns: [
                { context: 'src/', from: '**/*.html' },
                { context: 'src/', from: 'imgs/**/*' },
            ],
        }),
    ],
    module: {
        rules: [
            {
                test: /\.scss$/,
                use: [
                    MiniCssExtractPlugin.loader,
                    'style-loader',
                    'css-loader',
                    'sass-loader',
                ],
            },
            {
                test: /\.(png|svg|jpg|gif)$/,
                type: 'asset/resource',
            },
            {
                test: /\.(ttf|otf|eot|woff(2)?)$/,
                type: 'asset/resource',
            },
        ],
    },
};
