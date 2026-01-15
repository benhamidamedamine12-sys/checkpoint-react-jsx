import React from "react";
import product from "../product";
import { Card } from "react-bootstrap";

const Description = () => {
  return (
    <Card.Text
      style={{
        color: "#34495e",
        lineHeight: "1.6",
        fontSize: "1.1rem",
      }}
    >
      {product.description}
      <ul style={{ marginTop: "10px", paddingLeft: "20px" }}>
        <li>Écran 15.6 pouces Full HD 144Hz</li>
        <li>Processeur Intel Core i7-13700H</li>
        <li>Carte graphique NVIDIA RTX 4060 8GB</li>
        <li>16GB RAM DDR5</li>
        <li>1TB SSD NVMe</li>
        <li>Clavier rétroéclairé RGB</li>
      </ul>
    </Card.Text>
  );
};

export default Description;
