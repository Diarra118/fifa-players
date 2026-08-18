import React from "react";
import { Container } from "react-bootstrap";
import PlayersList from "./PlayersList";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px 20px",
        background:
          "linear-gradient(135deg, #0f2027, #203a43, #2c5364)"
      }}
    >
      <Container>
        <h1
          style={{
            color: "white",
            textAlign: "center",
            fontWeight: "bold",
            marginBottom: "40px"
          }}
        >
          ⚽ FIFA Players
        </h1>

        <PlayersList />
      </Container>
    </div>
  );
}

export default App;