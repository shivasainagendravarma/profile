import React, { useState } from "react";
import { Container, Row, Col, Card, Button, Modal } from "react-bootstrap";
import Particle from "../Particle";

const courseVideo = require("../../Assets/vdo.mp4");

function Courses() {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <Container fluid className="course-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          Featured <strong className="purple">Courses</strong>
        </h1>
        <p style={{ color: "white" }}>
          Learn by building practical full-stack projects with a hands-on MERN
          workflow.
        </p>

        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={6} lg={4} className="project-card">
            <Card className="course-card-view">
              <div
                className="course-thumbnail"
                role="button"
                tabIndex={0}
                onClick={() => setShowVideo(true)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setShowVideo(true);
                  }
                }}
              >
                <Card.Img
                  variant="top"
                  src="https://cdn.shopaccino.com/igmguru/products/mern-stack-course-online-5429997552944542m-81529324517026_l.webp?v=548"
                  alt="MERN Stack Course Thumbnail"
                  className="course-image"
                />
                <div className="course-play-overlay">
                  <span className="course-play-icon">▶</span>
                </div>
              </div>

              <Card.Body>
                <Card.Title>MERN Stack Course Online</Card.Title>
                <Card.Text style={{ textAlign: "justify" }}>
                  Build a complete To-Do app while learning MongoDB, Express,
                  React, and Node.js in a polished full-stack workflow.
                </Card.Text>
                <Button variant="primary" onClick={() => setShowVideo(true)}>
                  Watch Preview
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <Modal
        show={showVideo}
        onHide={() => setShowVideo(false)}
        centered
        size="lg"
        className="course-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title>MERN Stack Course Preview</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <video
            className="course-video"
            src={courseVideo}
            controls
            autoPlay
            playsInline
          />
        </Modal.Body>
      </Modal>
    </Container>
  );
}

export default Courses;
