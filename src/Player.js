import React from "react";
import { Card, Badge } from "react-bootstrap";

function Player({
  name = "Unknown Player",
  team = "Unknown Team",
  nationality = "Unknown",
  jerseyNumber = 0,
  age = 0,
  image = "https://via.placeholder.com/300x350"
}) {
  return (
    <Card
      className="shadow-lg"
      style={{
        width: "280px",
        borderRadius: "20px",
        overflow: "hidden",
        border: "none"
      }}
    >
      <Card.Img
        variant="top"
        src={image}
        alt={name}
        style={{
          height: "300px",
          objectFit: "cover"
        }}
      />

      <Card.Body
        style={{
          textAlign: "center",
          background: "#f8f9fa"
        }}
      >
        <Card.Title style={{ fontWeight: "bold", fontSize: "24px" }}>
          {name}
        </Card.Title>

        <Badge bg="dark" className="mb-3">
          #{jerseyNumber}
        </Badge>

        <Card.Text>
          <strong>Équipe :</strong> {team}
          <br />

          <strong>Nationalité :</strong> {nationality}
          <br />

          <strong>Âge :</strong> {age} ans
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default Player;