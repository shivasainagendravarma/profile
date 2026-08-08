import React from "react";
import { Container } from "react-bootstrap";
import Particle from "../Particle";
import "./Achieve.css"; // make sure this file exists and contains the CSS rules

const achievements = [
  {
    id: 1,
    title: "Sports Excellency Award 2022",
    description:
      "Awarded with the Sports Excellence Award in 2022 from KL University presented by Honorable Chancellor Shri. Koneru Satyanarayana Garu and awarded a 100% free seat to study at KLU for my dedication, discipline, and achievements in sports.",
    image: "https://i.ibb.co/R4Y0chkw/surabhi.png",
  },
  {
    id: 2,
    title: "Appreciation from Vice Chancellor",
    description:
      "Recognized for being a Three-time Karate International Champion and for training students who won National & International medals. I was honored with appreciation from the Vice Chancellor of KL University, Shri. Pardhasaradhi Varma Garu, for my dedication and contribution to sports.",
    image: "https://i.ibb.co/Q783pcD9/Whats-App-Image-2025-09-16-at-2-14-47-PM.jpg",
  },
  {
    id: 3,
    title: "Karate Indian Organization (KIO) Judge & Coach",
    description:
      "Certified Karate Indian Organization (KIO) Judge & Coach in 2023, with students I have trained achieving prestigious National and International medals.",
    image:
      "https://i.ibb.co/399mjH3N/Whats-App-Image-2025-09-08-at-2-05-21-PM.jpg",
  },
   {
    id: 4,
    title: "National recognition in Theatre Arts",
    description:
      "Earned National recognition in Theatre Arts (Monoaction & Burrakatha) and Music, showcasing creativity, versatility, and cultural excellence.",
    image:
      "https://i.ibb.co/qF4pd6RN/Whats-App-Image-2025-09-16-at-2-54-27-PM.jpg",
  },
];

function Achieve() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container className="timeline-container">
        <h1 className="project-heading text-center">
          My <strong className="purple">Achievements</strong>
        </h1>

        {achievements.map((ach, index) => {
          // Apply styles dynamically for image
          const imgClass =
            ach.id === 3 || ach.id === 4 ? "fine-arts-img" : "timeline-img";

          const imgStyle =
            ach.id === 4
              ? { width: "350px", height: "450px", objectFit: "contain" } // custom inline style for id 4
              : {};

          return (
            <div
              className={`timeline-item ${
                ach.id === 3 || ach.id === 4 ? "fine-arts-item" : ""
              }`}
              key={ach.id}
            >
              <div className="timeline-img-container">
                <img
                  src={ach.image}
                  alt={ach.title}
                  className={imgClass}
                  style={imgStyle} // only affects id 4
                />
              </div>

              <div
                className={`timeline-content ${
                  ach.id === 3 || ach.id === 4 ? "fine-arts-content" : ""
                }`}
              >
                <h3>{ach.title}</h3>
                <p>{ach.description}</p>
              </div>

              {/* Draw connecting line except after the last item */}
              {index !== achievements.length - 1 && (
                <div className="timeline-line"></div>
              )}
            </div>
          );
        })}
      </Container>
    </Container>
  );
}

export default Achieve;
