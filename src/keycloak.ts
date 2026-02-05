import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
  url: "http://localhost:8080/",
  // url: window.location.origin,   
  realm: "qr-statement-local",               
  clientId: "QR Public",       
});

export default keycloak;
