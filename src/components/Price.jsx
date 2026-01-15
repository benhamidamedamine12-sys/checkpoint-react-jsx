import React from "react";
import product from "../product";

const Price = () => {
  return (
    <div style={{ margin: "15px 0" }}>
      <h3 style={{ color: "#e74c3c" }}>{product.price.toFixed(2)} €</h3>
      <small className="text-muted">
        TVA incluse • Paiement en 4x sans frais
      </small>
    </div>
  );
};

export default Price;
