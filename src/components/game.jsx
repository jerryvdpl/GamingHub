import React, { useState, useEffect } from "react";
import {
  Navbar,
  Nav,
  Container,
  Button,
  Row,
  Col,
  Card,
  Spinner,
  Carousel,
} from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../App.css";

const Game = () => {
  const [staticGames, setStaticGames] = useState([]);
  const [staticGamesLoading, setStaticGamesLoading] = useState(true);

  const [tournaments, setTournaments] = useState([]);
  const [tournamentsLoading, setTournamentsLoading] = useState(true);

  const [apiGames, setApiGames] = useState([]);
  const [apiLoading, setApiLoading] = useState(true);

  useEffect(() => {
    const fetchStaticGames = () => {
      const data = [
        { title: "Call of Duty", img: "./1.jpeg", desc: "Fast-paced action FPS." },
        { title: "Fortnite", img: "./2.jpeg", desc: "Battle Royale shooter." },
        { title: "Minecraft", img: "./4.jpeg", desc: "Creative sandbox game." },
        { title: "GTA V", img: "./5.jpeg", desc: "Open world action-adventure." },
      ];
      setTimeout(() => {
        setStaticGames(data);
        setStaticGamesLoading(false);
      }, 1000);
    };

    const fetchTournaments = () => {
      const data = [
        { name: "Call of Duty Championship", date: "Sep 20, 2025", prize: "$10,000", img: "./t1.jpeg" },
        { name: "Fortnite Royale Cup", date: "Sep 25, 2025", prize: "$8,000", img: "./t2.jpeg" },
        { name: "Minecraft Build-Off", date: "Oct 1, 2025", prize: "$5,000", img: "./t3.jpeg" },
        { name: "GTA V Speed Run", date: "Oct 5, 2025", prize: "$7,000", img: "./t4.jpeg" },
      ];
      setTimeout(() => {
        setTournaments(data);
        setTournamentsLoading(false);
      }, 1500);
    };

   const fetchApiGames = async () => {
  const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(
    "https://www.freetogame.com/api/games"
  )}`;
  const response = await fetch(proxyUrl);
  const result = await response.json();
  const data = JSON.parse(result.contents).slice(10,42);
  setApiGames(data);
  setApiLoading(false);
};


    fetchStaticGames();
    fetchTournaments();
    fetchApiGames();
  }, []);

  const carouselItems = [
    { img: "call-of-duty-black-3840x2160-23762.jpg", title: "Call of Duty" },
    { img: "overwatch-2-season-3840x2160-23840.jpg", title: "Overwatch" },
    { img: "assassins-creed-valhalla-eivor-viking-raider-vikings-pc-3840x2160-555.jpg", title: "Assassin's Creed" },
    { img: "c4.jpeg", title: "Soul Ring" },
  ];

  return (
    <>
      <Navbar expand="lg" bg="dark" variant="dark" sticky="top">
        <Container>
          <Navbar.Brand href="/"><i className="bi bi-controller"></i> Gaming Hub</Navbar.Brand>
          <Navbar.Toggle aria-controls="navMenu" />
          <Navbar.Collapse id="navMenu" className="justify-content-center">
            <Nav>
              <Nav.Link href="/">Home</Nav.Link>
              <Nav.Link href="#games">Games</Nav.Link>
              <Nav.Link href="#tournaments">Tournaments</Nav.Link>
              <Nav.Link href="#freetoplay">Free-to-Play</Nav.Link>
            </Nav>
          </Navbar.Collapse>
          <Button variant="outline-info" className="text-white">Join Community</Button>
        </Container>
      </Navbar>

      <section className="hero d-flex align-items-center justify-content-center text-center text-white">
        <div className="hero-content">
          <h1>Welcome to the Darkest Part of <br /> World of Gaming Hub</h1>
          <p className="lead">Discover the best PC & Console games</p>
          <Button size="lg" className="btn1">Explore Now</Button>
        </div>
      </section>

      <Container className="my-5" id="games">
        <h2 className="mb-4 text-center">Popular Games</h2>
        {staticGamesLoading ? (
          <div className="text-center">
            <Spinner animation="border" variant="info" />
            <p>Loading games...</p>
          </div>
        ) : (
          <Row className="g-4">
            {staticGames.map((game, idx) => (
              <Col md={3} sm={6} xs={12} key={idx}>
                <Card className="h-100 bg-dark text-white simple-card">
                  <Card.Img variant="top" src={game.img} alt={game.title} />
                  <Card.Body>
                    <Card.Title>{game.title}</Card.Title>
                    <Card.Text>{game.desc}</Card.Text>
                    <Button variant="outline-light" size="sm">Play Now</Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>

      <section className="hero2 d-flex align-items-center justify-content-center text-center text-white">
        <div className="hero2-content">
          <h1>Welcome to the Darkest Part of <br /> World of Gaming Hub</h1>
          <p className="lead">Discover the best PC & Console games</p>
          <Button size="lg" className="btn2">Explore Now</Button>
        </div>
      </section>

      <Container className="my-5" id="tournaments">
        <h2 className="mb-4 text-center">Upcoming Tournaments</h2>
        {tournamentsLoading ? (
          <div className="text-center">
            <Spinner animation="border" variant="info" />
            <p>Loading tournaments...</p>
          </div>
        ) : (
          <Row className="g-4">
            {tournaments.map((t) => (
              <Col md={3} sm={6} xs={12} key={t.name}>
                <Card className="h-100 bg-dark text-white simple-card">
                  <Card.Img variant="top" src={t.img} alt={t.name} />
                  <Card.Body>
                    <Card.Title>{t.name}</Card.Title>
                    <Card.Text>
                      <strong>Date:</strong> {t.date} <br />
                      <strong>Prize:</strong> {t.prize}
                    </Card.Text>
                    <Button variant="outline-light" size="sm">Join Now</Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>

      <Container className="my-5">
        <h2 className="text-center mb-4">Featured Games</h2>
        <Carousel>
          {carouselItems.map((item, idx) => (
            <Carousel.Item key={idx}>
              <img
                className="d-block w-100"
                src={item.img}
                alt={item.title}
                style={{ height: "400px", objectFit: "cover" }}
              />
            </Carousel.Item>
          ))}
        </Carousel>
      </Container>

      <Container className="my-5" id="freetoplay">
        <h2 className="mb-4 text-center">Free-to-Play Games</h2>
        {apiLoading ? (
          <div className="text-center my-5">
            <Spinner animation="border" variant="info" />
            <p>Loading games...</p>
          </div>
        ) : (
          <Row className="g-4">
            {apiGames.map((game) => (
              <Col md={3} sm={6} xs={12} key={game.id}>
                <Card className="h-100 bg-dark text-white game-card">
                  <Card.Img
                    variant="top"
                    src={game.thumbnail || "https://via.placeholder.com/640x360"}
                    alt={game.title}
                  />
                  <Card.Body className="d-flex flex-column">
                    <Card.Title>{game.title}</Card.Title>
                    <Card.Text className="flex-grow-1">{game.short_description}</Card.Text>
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">{game.platform}</small>
                      <Button
                        variant="outline-light"
                        size="sm"
                        href={game.game_url}
                        target="_blank"
                      >
                        Play Now
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>

<footer className="bg-dark text-light pt-5 pb-3 mt-5">
  <div className="container">
    <div className="row">
      <div className="col-md-4 mb-4">
        <h3 className="fw-bold text-warning">
          <i className="bi bi-controller"></i> Gaming Hub
        </h3>
        <p className="small text-secondary">
          Your one-stop destination for free games, reviews, and the latest updates 
          from the gaming universe. Play, explore, and level up with us!
        </p>
      </div>

      <div className="col-md-4 mb-4">
        <h5 className="fw-bold">Quick Links</h5>
        <ul className="list-unstyled">
          <li><a href="#home" className="text-decoration-none text-secondary">🏠 Home</a></li>
          <li><a href="#games" className="text-decoration-none text-secondary">🎮 Games</a></li>
          <li><a href="#news" className="text-decoration-none text-secondary">📰 News</a></li>
          <li><a href="#contact" className="text-decoration-none text-secondary">📩 Contact</a></li>
        </ul>
      </div>

      <div className="col-md-2 mb-1">
        <h5 className="fw-bold">Connect with Us</h5>
        <div className="d-flex gap-3 fs-4 ms-4 ">
          <a href="#" className="text-light"><i className="bi bi-discord"></i></a>
          <a href="#" className="text-light"><i className="bi bi-twitch"></i></a>
          <a href="#" className="text-light"><i className="bi bi-youtube"></i></a>
          <a href="#" className="text-light"><i className="bi bi-twitter-x"></i></a>
        </div>
      </div>
    </div>

  
    <hr className="border-secondary" />


    <div className="text-center">
      <p className="mb-0 small text-secondary">
        &copy; {new Date().getFullYear()} <span className="text-warning fw-bold">Gaming Hub</span> | All Rights Reserved
      </p>
    </div>
  </div>
</footer>

    </>
  );
};

export default Game;
