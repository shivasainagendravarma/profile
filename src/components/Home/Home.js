import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import homeLogo from "../../Assets/myimg1.png";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";

function Home() {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Particle />
        <Container className="home-content">
          <Row className="align-items-center">
            {/* Text Section */}
            <Col md={7} className="home-header">
              <h1 style={{ paddingBottom: 15 }} className="heading">
                Hi There!{" "}
                <span className="wave" role="img" aria-labelledby="wave">
                  👋🏻
                </span>
              </h1>

              <h1 className="heading-name">
                I'M
                <strong className="main-name"> KANURI HARSHA VARDHAN</strong>
              </h1>

              <div style={{ padding: 50, textAlign: "left" }}>
                <Type />
              </div>
            </Col>

            {/* Profile Image */}
            <Col
              md={5}
              style={{
                paddingBottom: 20,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {/* Circular container with hover effects */}
              <div
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                style={{
                  width: "420px",
                  height: "420px",
                  borderRadius: "50%",
                  overflow: "hidden",
                  border: "4px solid #c770f0",
                  boxShadow: isHovered
                    ? "0 0 40px 10px rgba(199, 112, 240, 0.7)" // glowing shadow
                    : "0 8px 20px rgba(0,0,0,0.35)", // normal shadow
                  transition: "box-shadow 0.3s ease, transform 0.3s ease",
                  position: "relative",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  cursor: "pointer",
                }}
              >
                <img
                  src={homeLogo}
                  alt="home pic"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                    transform: isHovered
                      ? "translate(20px, 8px) scale(1.05)" // scale + move right/down
                      : "translate(20px, 8px) scale(1)",
                    transition: "transform 0.3s ease",
                  }}
                />
              </div>
            </Col>
          </Row>
        </Container>
      </Container>

      {/* Additional section */}
      <Home2 />
    </section>
  );
}

export default Home;
