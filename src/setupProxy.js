// const { createProxyMiddleware } = require("http-proxy-middleware");

// module.exports = function (app) {
//   app.use(
//     "/realms",
//     createProxyMiddleware({
//       target: "http://localhost:8080", // your Keycloak server
//       changeOrigin: true,
//     })
//   );
//   app.use(
//     "/auth",
//     createProxyMiddleware({
//       target: "http://localhost:8080",
//       changeOrigin: true,
//     })
//   );
// };
