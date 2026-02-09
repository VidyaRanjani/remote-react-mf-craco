const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");
const path = require("path");

module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      // Fix chunk URLs
      webpackConfig.output.publicPath = "auto";

      // Disable React Refresh for MF
      webpackConfig.plugins = webpackConfig.plugins.filter(
        (plugin) => plugin.constructor.name !== "ReactRefreshWebpackPlugin"
      );

      webpackConfig.plugins.push(
        new ModuleFederationPlugin({
          name: "remote",
          filename: "remoteEntry.js",
          exposes: {
            "./Home": path.resolve(__dirname, "src/pages/Home.jsx"),
          },
          shared: {
            react: { singleton: true, eager: false, requiredVersion: require("./package.json").dependencies.react },
            "react-dom": { singleton: true, eager: false, requiredVersion: require("./package.json").dependencies["react-dom"] },
          },
        })
      );

      return webpackConfig;
    },
  },
};


// module.exports = {
//   webpack: {
//     configure: (webpackConfig) => {
//       // Remove ReactRefreshWebpackPlugin
//       webpackConfig.plugins = webpackConfig.plugins.filter(
//         (plugin) => plugin.constructor.name !== "ReactRefreshWebpackPlugin"
//       );

//       // Module Federation setup
//       const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");
//       const path = require("path");

//       webpackConfig.plugins.push(
//         new ModuleFederationPlugin({
//           name: "remote",
//           filename: "remoteEntry.js",
//           exposes: {
//             "./Home": path.resolve(__dirname, "src/pages/Home.jsx"),
//           },
//           // shared: {
//           //   react: { singleton: true, requiredVersion: require("./package.json").dependencies.react, eager: false },
//           //   "react-dom": { singleton: true, requiredVersion: require("./package.json").dependencies["react-dom"], eager: false },
//           // },
//         })
//       );

//       return webpackConfig;
//     },
//   },
// };

