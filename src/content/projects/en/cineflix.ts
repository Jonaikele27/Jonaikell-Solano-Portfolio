import cover from "../../../assets/images/projects/CineFlix/image.png";
import inicio from "../../../assets/images/projects/CineFlix/Inicio.png";
import estrenos from "../../../assets/images/projects/CineFlix/Estrenos.png";
import cartelera from "../../../assets/images/projects/CineFlix/Cartelera.png";
import proximamente from "../../../assets/images/projects/CineFlix/Proximamente.png";
import detallesCompra from "../../../assets/images/projects/CineFlix/Detalles y compra.png";
import seleccionBoletos from "../../../assets/images/projects/CineFlix/Seleccion de boletos.png";
import seleccionAsientos from "../../../assets/images/projects/CineFlix/Seleccion de asientos.png";
import manejoConcurrencia from "../../../assets/images/projects/CineFlix/Manejo de concurrencia.png";
import pago from "../../../assets/images/projects/CineFlix/Pago.png";
import paypalSuccess from "../../../assets/images/projects/CineFlix/pypall succes.png";

import type { ProjectContent } from "../../types";

export default {
  title: "CineFlix",
  theme: "dark",
  tags: ["springboot", "sqlserver", "html", "javascript", "css", "bootstrap"],
  videoBorder: true,
  description:
    "CineFlix is a movie-focused web project built with Spring Boot, SQL Server, HTML, JavaScript, CSS, and Bootstrap.<br/><br/>The platform is prepared as a portfolio case study for presenting the application's interface, structure, and core user experience.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: cover,
        alt: "CineFlix overview",
        caption: "Overview",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: inicio,
        alt: "CineFlix home page",
        caption: "Home",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: estrenos,
        alt: "CineFlix premieres section",
        caption: "Premieres",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: cartelera,
        alt: "CineFlix movie showtimes",
        caption: "Showtimes",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: proximamente,
        alt: "CineFlix coming soon section",
        caption: "Coming Soon",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: detallesCompra,
        alt: "Movie details and ticket purchase options",
        caption: "Details & Purchase",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: seleccionBoletos,
        alt: "CineFlix ticket selection",
        caption: "Ticket Selection",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: seleccionAsientos,
        alt: "Interactive seat selection",
        caption: "Seat Selection",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: manejoConcurrencia,
        alt: "Concurrency handling during seat reservation",
        caption: "Concurrency Handling",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: pago,
        alt: "Ticket payment screen",
        caption: "Payment",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: paypalSuccess,
        alt: "Successful PayPal payment confirmation",
        caption: "PayPal Payment Confirmation",
      },
    },
  ],
} as const satisfies ProjectContent;
