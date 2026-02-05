import React from "react";
import keycloak from "./keycloak";

interface PrivateRouteProps {
  authenticated: boolean;
  children: React.ReactNode;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ authenticated, children }) => {
  if (!authenticated) {
    // Show login button or redirect manually
    return (
      <div style={{ textAlign: "center", marginTop: "5rem" }}>
        🔒 Not logged in.
        <br />
        <button onClick={() => keycloak.login({ redirectUri: window.location.href })}>
          Login
        </button>
      </div>
    );
  }

  return <>{children}</>;
};

export default PrivateRoute;
