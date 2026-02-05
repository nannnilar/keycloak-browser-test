import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import keycloak from "./keycloak";

keycloak.init({ onLoad: "login-required" })
  .then((authenticated) => {
    if (authenticated) {
      console.log("✅ Authenticated");
      console.log("🔐 Token:", keycloak.token);
      console.log("👤 User:", keycloak.tokenParsed);

      ReactDOM.createRoot(document.getElementById("root")!).render(
        <React.StrictMode>
          <App authenticated={true} />  
        </React.StrictMode>
      );
    } else {
      keycloak.login();
    }
  })
  .catch((err) => {
    console.error("Keycloak init failed:", err);
  });

  
