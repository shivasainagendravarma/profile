import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import leaf from "../../Assets/Projects/leaf.png";
import emotion from "../../Assets/Projects/emotion.png";
import editor from "../../Assets/Projects/codeEditor.png";
import suicide from "../../Assets/Projects/suicide.png";
// import bitsOfCode from "../../Assets/Projects/blog.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath="https://i.ibb.co/SwQKD3D7/Screenshot-2025-09-16-170514.png"
              isBlog={false}
              title="Sentimental Analysis"
              description="Instantly know whether a product is liked, disliked, or neutral by the user. Check the demo!."
              ghLink="https://github.com/kanuriharsha/sentimental-analysis"
              demoLink="https://harsha-sentimentalanalysis.vercel.app/"
              imageWidth={350}
              imageHeight={250}
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath="https://i.ibb.co/Vp2Lbhg3/Screenshot-2025-09-16-182737.png"
              isBlog={false}
              title="Game website in phone (freelance)"
              description="Ready to have non stop fun, Only open this in phone and Play the coolest games instantly—right on your phone! Open now and start having fun"
              ghLink="https://github.com/kanuriharsha/freelance"
              demoLink="https://harsha-freelance.vercel.app/"
              imageWidth={250}
              imageHeight={350}
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath="https://github.com/user-attachments/assets/f7121dbd-505b-4fd5-8369-d532ea937ecf"
              isBlog={false}
              title="Video Calling app"
              description="Explore a fully functional real-time video calling app! Check out the code to see how smooth audio/video, multi-user calls, and a sleek, modern interface come together — dive into the project now!"
              ghLink="https://github.com/kanuriharsha/Video_Calling_App"
              // demoLink="https://editor.soumya-jit.tech/"
              imageWidth={250}
              imageHeight={350}
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={leaf}
              isBlog={false}
              title="Plant AI"
              description="Used the plant disease dataset from Kaggle and trained a image classifier model using CNN and Transfer Learning with 38 classes of various plant leaves."
              ghLink="https://github.com/soumyajit4419/Plant_AI"
              demoLink="https://plant49-ai.herokuapp.com/"
              imageWidth={350}
              imageHeight={250}
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={suicide}
              isBlog={false}
              title="Ai For Social Good"
              description="Using Natural Language Processing for the detection of suicide-related posts and user's suicide ideation in cyberspace."
              ghLink="https://github.com/soumyajit4419/AI_For_Social_Good"
              imageWidth={350}
              imageHeight={250}
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={emotion}
              isBlog={false}
              title="Face Recognition and Emotion Detection"
              description="Trained a CNN classifier using FER-2013 dataset with Keras and tensorflow backend to predict various human emotions."
              ghLink="https://github.com/soumyajit4419/Face_And_Emotion_Detection"
              imageWidth={350}
              imageHeight={250}
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
