import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi Everyone, I am <span className="purple">Kanuri Harsha Vardhan </span>
            from <span className="purple"> Vijayawada, India.</span>
            <br />
            I am persuing BTech final year in Computer Science and Engineering in KL University.
            <br />
            I have completed 10th (CBSE) and +1  (CBSE) at Sir C R Reddy Public School, Eluru.
            <br />
            <br />
            Apart from coding, some other activities that I love to do!
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Practising Karate
            </li>
            <li className="about-activity">
              <ImPointRight /> Playing Chess
            </li>
            <li className="about-activity">
              <ImPointRight /> Reciting Poems
            </li>
            <li className="about-activity">
              <ImPointRight /> Listening to Old songs
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Strive to build things that make a difference!"{" "}
          </p>
          <footer className="blockquote-footer">Harsha Vardhan</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
