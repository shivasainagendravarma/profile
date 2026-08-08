import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import "./blog.css"; // create this file

const blogPosts = [
  {
    id: 1,
    title: "ETV Bharat NEWS Channel",
    excerpt: "Kanuri Harshavardhan and Damini Sudha have won 800+ awards in karate, chess, drama, poetry, and Bhagavad Gita recitations—proving talent, dedication, and excellence from a young age.",
    image: "https://i.ibb.co/XkFJFNZR/Screenshot-2025-09-16-155813.png",
    link: "https://www.etvbharat.com/en/!offbeat/andhra-pradesh-siblings-from-eluru-talent-in-competitions-enn25053103474",
    imageWidth: 500,
    imageHeight: 300,
    buttonText: "View Article",
    date: "Sep 2023"
  },
  {
    id: 2,
    title: "ABN News Channel",
    excerpt: "A Coverage of ABN News Channel on the achievements in Karate and extracurricular and co curricular activities made by Kanuri Harsha Vardhan",
    image: "https://i.ibb.co/8L2nGBMd/zs6fh7-Mi-P8-M-HD-1.jpg",
    link: "https://www.youtube.com/watch?v=zs6fh7MiP8M",
    imageWidth: 500,
    imageHeight: 300,
    buttonText: "Watch Video",
    date: "Aug 2023"
  },
  {
    id: 3,
    title: "ETV Andhra Pradesh Channel",
    excerpt: "ETV Andhra Pradesh News Channel Coverage Highlighting Kanuri Harsha Vardhan Outstanding Achievements in Karate, Extracurricular, and Co-Curricular Activities.",
    image: "https://i.ibb.co/RGnQBxTC/cx-F6-H-Vwo-OI-SD.jpg",
    link: "https://www.youtube.com/watch?v=cxF6H_VwoOI",
    imageWidth: 500,
    imageHeight: 350,
    buttonText: "Watch Video",
    date: "Jul 2025"
  },
  {
    id: 4,
    title: "ETV Andhra Pradesh Channel in 2014",
    excerpt: "ETV Andhra Pradesh News Coverage (2014) Showcasing Kanuri Harsha Vardhan’s Exceptional Achievements in Karate, Extracurricular, and Co-Curricular Activities",
    image: "https://i.ibb.co/J0QZnfm/88a8-R6-Th6z-Y-HQ.jpg",
    link: "https://www.youtube.com/watch?v=88a8R6Th6zY",
    imageWidth: 500,
    imageHeight: 350,
    buttonText: "Watch Video",
    date: "Jun 2014"
  },
  // ... other posts
];

function Blog() {
  return (
    <Container fluid className="blog-page py-5">
      <Container>
        <h1 className="section-heading text-center mb-4">
          Blogs <span className="purple"> & Insights</span>
        </h1>

        <Row className="g-4">
          {blogPosts.map((post) => (
            <Col key={post.id} xs={12} sm={6} md={4}>
              <Card className="blog-card h-100">
                <div className="card-img-wrap">
                  <Card.Img
                    variant="top"
                    src={post.image}
                    alt={post.title}
                    style={{
                      width: `${post.imageWidth}px`,
                      height: `${post.imageHeight}px`,
                      objectFit: "contain",
                    }}
                  />
                </div>

                <Card.Body className="d-flex flex-column">
                  <Card.Title className="mb-2">{post.title}</Card.Title>
                  <Card.Text className="text-muted mb-3">
                    {post.excerpt}
                  </Card.Text>

                  <div className="mt-auto d-flex justify-content-between align-items-center">
                    <Button
                      variant="primary"
                      size="sm"
                      href={post.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {post.buttonText || 'Read More'}
                    </Button>
                    <small className="text-muted">{post.date}</small>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default Blog;
