import React from "react";
import product from "../product";
import { Badge } from "react-bootstrap";

const Name = () => {
  return (
    <h2 style={{ color: "#2c3e50", marginBottom: "15px" }}>
      {product.name}
      <Badge bg="success" className="ms-3">
        Nouveau
      </Badge>
    </h2>
  );
};

export default Name;
