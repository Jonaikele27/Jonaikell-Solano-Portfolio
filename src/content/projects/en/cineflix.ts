import { createCineflixProject } from "../cineflix.shared";

export default createCineflixProject(
  "CineFlix is a movie-focused web project built with Spring Boot, SQL Server, HTML, JavaScript, CSS, and Bootstrap.<br/><br/>The platform is prepared as a portfolio case study for presenting the application's interface, structure, and core user experience.",
  {
    inicio: {
      alt: "CineFlix home page",
      caption: "Home",
    },
    estrenos: {
      alt: "CineFlix premieres section",
      caption: "Premieres",
    },
    cartelera: {
      alt: "CineFlix movie showtimes",
      caption: "Showtimes",
    },
    proximamente: {
      alt: "CineFlix coming soon section",
      caption: "Coming Soon",
    },
    detallesCompra: {
      alt: "Movie details and ticket purchase options",
      caption: "Details & Purchase",
    },
    seleccionBoletos: {
      alt: "CineFlix ticket selection",
      caption: "Ticket Selection",
    },
    seleccionAsientos: {
      alt: "Interactive seat selection",
      caption: "Seat Selection",
    },
    manejoConcurrencia: {
      alt: "Concurrency handling during seat reservation",
      caption: "Concurrency Handling",
    },
    pago: {
      alt: "Ticket payment screen",
      caption: "Payment",
    },
    paypalSuccess: {
      alt: "Successful PayPal payment confirmation",
      caption: "PayPal Payment Confirmation",
    },
  },
);
