const path = require('path');

// Static browser bundle for the soundboard. `mode` is supplied by the CLI
// (`--mode production` / `--mode development`) from the package.json scripts.
// The bundle is emitted to js/bundle.js, which index.html loads as ./js/bundle.js.
module.exports = {
  entry: './src/main.ts',
  devtool: 'source-map',
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
    ],
  },
  resolve: {
    // `src` on the module path lets sources import siblings bare (e.g. "utils"),
    // matching tsconfig's baseUrl.
    modules: [path.resolve(__dirname, 'src'), 'node_modules'],
    extensions: ['.ts', '.js'],
  },
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'js'),
    publicPath: '/js/',
  },
  // Dev server serves the repo root (index.html, css, img, sounds) and the
  // in-memory bundle from output.publicPath.
  devServer: {
    static: { directory: __dirname },
    open: true,
  },
};
