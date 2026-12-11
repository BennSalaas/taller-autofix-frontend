const webpack = require('webpack');

module.exports = function (config) {
    config.set({
        frameworks: ['jasmine', 'webpack'],
        files: [{ pattern: 'src/test/index.cjs', watched: false }],
        preprocessors: { 'src/test/index.cjs': ['webpack'] },
        webpack: {
            mode: 'development',
            devtool: 'inline-source-map',
            resolve: { extensions: ['.js', '.jsx'] },
            module: {
                rules: [
                    { test: /\.jsx?$/, exclude: /node_modules/, use: 'babel-loader', resolve: { fullySpecified: false } },
                    {
                        test: /\.jsx?$/,
                        exclude: /node_modules|\.spec\.jsx?$|src[\\/]test/,
                        enforce: 'post',
                        use: { loader: '@jsdevtools/coverage-istanbul-loader', options: { esModules: true } },
                    },
                    { test: /\.css$/, use: ['style-loader', 'css-loader'] },
                ],
            },
            plugins: [
                new webpack.DefinePlugin({
                    'import.meta.env': JSON.stringify({ VITE_API_URL: 'http://localhost:8080' }),
                }),
            ],
        },
        reporters: ['progress', 'coverage'],
        coverageReporter: {
            dir: 'coverage',
            reporters: [{ type: 'text-summary' }, { type: 'text' }, { type: 'html', subdir: 'html' }],
        },
        browsers: ['ChromeHeadlessSinSandbox'],
        customLaunchers: {
            ChromeHeadlessSinSandbox: {
                base: 'ChromeHeadless',
                flags: ['--no-sandbox', '--disable-gpu'],
            },
        },
        singleRun: true,
    });
};