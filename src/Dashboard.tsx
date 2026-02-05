import React from "react";
import keycloak from "./keycloak";

const Dashboard = () => {
  const logout = () => {
    localStorage.removeItem("kc_token");
    localStorage.removeItem("kc_refreshToken");
    keycloak.logout({ redirectUri: window.location.origin });
  };

  const refreshToken = () => {
    keycloak.updateToken(30).then((refreshed) => {
      if (refreshed) {
        console.log("Token refreshed:", keycloak.token);
      } else {
        console.log("Token still valid");
      }
    });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "5rem" }}>
      <h1>🔐 Dashboard</h1>
      <p>Welcome, {keycloak.tokenParsed?.preferred_username}</p>

      <button onClick={refreshToken} style={{ marginRight: "10px" }}>
        Refresh Token
      </button>
      <button onClick={logout}>Logout</button>

      <pre
        style={{
          marginTop: "2rem",
          textAlign: "left",
          width: "80%",
          margin: "auto",
        }}
      >
        {JSON.stringify(keycloak.tokenParsed, null, 2)}
      </pre>
    </div>
  );
};

export default Dashboard;
