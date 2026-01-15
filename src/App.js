import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  Card,
  Button,
  Container,
  Row,
  Col,
  Alert,
  Badge,
} from "react-bootstrap";
import {
  FaShoppingCart,
  FaHeart,
  FaTruck,
  FaShieldAlt,
  FaGift,
} from "react-icons/fa";
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";
import product from "./product";

// Variable pour le prénom
const firstName = "Jean"; // Changez ceci avec votre prénom ou laissez vide ""

function App() {
  return (
    <Container
      className="my-5"
      style={{ fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}
    >
      <Row className="justify-content-center">
        <Col md={10} lg={8}>
          {/* En-tête avec titre créatif */}
          <div className="text-center mb-4">
            <h1 className="display-5 fw-bold text-primary">
              <FaGift className="me-2" />
              Boutique TechPremium
              <Badge bg="warning" className="ms-2 fs-6">
                HOT
              </Badge>
            </h1>
            <p className="text-muted">Découvrez nos produits exclusifs</p>
          </div>

          {/* Carte du produit améliorée */}
          <Card
            className="shadow-lg border-0 animate__animated animate__fadeIn"
            style={{
              borderRadius: "20px",
              overflow: "hidden",
              marginBottom: "30px",
              border: "3px solid #e3f2fd",
            }}
          >
            {/* Badge promotionnel sur l'image */}
            <div style={{ position: "relative" }}>
              <Image />
              <Badge
                bg="danger"
                style={{
                  position: "absolute",
                  top: "15px",
                  right: "15px",
                  fontSize: "1rem",
                  padding: "8px 12px",
                }}
              >
                -15% 🎉
              </Badge>
            </div>

            <Card.Body style={{ padding: "30px" }}>
              <Name />
              <Price />
              <Description />

              <div className="d-grid gap-3 d-md-flex justify-content-md-end mt-4">
                <Button
                  variant="primary"
                  size="lg"
                  className="fw-bold shadow-sm"
                  style={{
                    backgroundColor: "#ff6b6b",
                    borderColor: "#ff6b6b",
                    padding: "12px 35px",
                    borderRadius: "50px",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = "scale(1.05)";
                    e.target.style.backgroundColor = "#ff5252";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "scale(1)";
                    e.target.style.backgroundColor = "#ff6b6b";
                  }}
                >
                  <FaShoppingCart className="me-2" />
                  Ajouter au panier
                </Button>
                <Button
                  variant="outline-secondary"
                  size="lg"
                  className="fw-bold shadow-sm"
                  style={{
                    padding: "12px 35px",
                    borderRadius: "50px",
                    borderWidth: "2px",
                  }}
                >
                  <FaHeart className="me-2 text-danger" />
                  Ajouter aux favoris
                </Button>
              </div>

              {/* Avantages */}
              <div className="mt-4 pt-3 border-top">
                <Row>
                  <Col md={3} className="text-center mb-3">
                    <FaTruck className="text-success fs-3" />
                    <div className="mt-2">
                      <strong>Livraison gratuite</strong>
                      <p className="small text-muted mb-0">Sous 48h</p>
                    </div>
                  </Col>
                  <Col md={3} className="text-center mb-3">
                    <FaShieldAlt className="text-primary fs-3" />
                    <div className="mt-2">
                      <strong>Garantie 2 ans</strong>
                      <p className="small text-muted mb-0">
                        Satisfait ou remboursé
                      </p>
                    </div>
                  </Col>
                  <Col md={3} className="text-center mb-3">
                    <div className="text-warning fs-3">💳</div>
                    <div className="mt-2">
                      <strong>Paiement 4x</strong>
                      <p className="small text-muted mb-0">Sans frais</p>
                    </div>
                  </Col>
                  <Col md={3} className="text-center mb-3">
                    <div className="text-info fs-3">🔄</div>
                    <div className="mt-2">
                      <strong>Retour gratuit</strong>
                      <p className="small text-muted mb-0">30 jours</p>
                    </div>
                  </Col>
                </Row>
              </div>
            </Card.Body>
          </Card>

          {/* Message de salutation avec animation */}
          <Alert
            variant="info"
            className="text-center shadow-sm animate__animated animate__pulse"
            style={{
              borderRadius: "15px",
              backgroundColor:
                "linear-gradient(135deg, #f8f9fa 0%, #e3f2fd 100%)",
              border: "2px dashed #4dabf7",
              fontSize: "1.1rem",
            }}
          >
            <h4 className="fw-bold">
              {firstName
                ? `👋 Bonjour, ${firstName} ! Bienvenue sur notre boutique exclusive !`
                : "👋 Bonjour, cher visiteur ! Bienvenue sur notre site !"}
            </h4>
            <p className="mb-0">
              {firstName
                ? `Merci de nous faire confiance ${firstName} ! Voici une offre spéciale rien que pour vous :`
                : "Connectez-vous pour découvrir des offres personnalisées."}
            </p>
          </Alert>

          {/* IMAGE CONDITIONNELLE - IMPORTANT pour la tâche manquante */}
          {firstName && (
            <div className="text-center mt-4 mb-5 animate__animated animate__fadeInUp">
              <div
                className="position-relative"
                style={{ display: "inline-block" }}
              >
                <img
                  src="https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Cadeau spécial"
                  className="shadow-lg"
                  style={{
                    width: "100%",
                    maxWidth: "450px",
                    height: "auto",
                    borderRadius: "20px",
                    border: "5px solid #ffd700",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: "-15px",
                    right: "-15px",
                    background: "#ff4757",
                    color: "white",
                    borderRadius: "50%",
                    width: "60px",
                    height: "60px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "bold",
                    fontSize: "1.2rem",
                    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
                  }}
                >
                  OFFRE
                </div>
              </div>
              <p className="mt-3 fs-5" style={{ color: "#2d3436" }}>
                🎁 <strong>Offre spéciale réservée à {firstName} !</strong>
                <br />
                <small className="text-muted">
                  Code promo : <code>BIENVENUE{firstName.toUpperCase()}</code>{" "}
                  (-15% supplémentaire)
                </small>
              </p>
            </div>
          )}

          {/* Pied de page créatif */}
          <div
            className="mt-5 p-4 rounded text-center"
            style={{
              background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
              color: "white",
            }}
          >
            <h5 className="mb-3">
              <FaTruck className="me-2" />
              Livraison Express Offerte
            </h5>
            <p className="mb-0">
              🚀 Livraison en 24h • 🔄 Retour gratuit sous 30 jours • 📞
              Assistance 24/7
            </p>
          </div>

          {/* Signature */}
          <div className="text-center mt-4">
            <p className="text-muted small">
              Made with ❤️ using React & Bootstrap • {new Date().getFullYear()}
            </p>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default App;
