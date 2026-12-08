import { createCineflixProject } from "../cineflix.shared";

export default createCineflixProject(
  "CineFlix es un proyecto web enfocado en el cine, desarrollado con Spring Boot, SQL Server, HTML, JavaScript, CSS y Bootstrap.<br/><br/>La plataforma está preparada como caso de estudio de portafolio para presentar la interfaz, la estructura y la experiencia de usuario principal de la aplicación.",
  {
    inicio: {
      alt: "Página de inicio de CineFlix",
      caption: "Inicio",
    },
    estrenos: {
      alt: "Sección de estrenos en CineFlix",
      caption: "Estrenos",
    },
    cartelera: {
      alt: "Cartelera de películas en CineFlix",
      caption: "Cartelera",
    },
    proximamente: {
      alt: "Sección de próximos estrenos en CineFlix",
      caption: "Próximamente",
    },
    detallesCompra: {
      alt: "Detalles de película y opciones de compra",
      caption: "Detalles y compra",
    },
    seleccionBoletos: {
      alt: "Selección de boletos en CineFlix",
      caption: "Selección de boletos",
    },
    seleccionAsientos: {
      alt: "Selección interactiva de asientos",
      caption: "Selección de asientos",
    },
    manejoConcurrencia: {
      alt: "Manejo de concurrencia en reserva de asientos",
      caption: "Manejo de concurrencia",
    },
    pago: {
      alt: "Pantalla de pago de boletos",
      caption: "Pago",
    },
    paypalSuccess: {
      alt: "Confirmación de pago exitoso con PayPal",
      caption: "Confirmación de pago con PayPal",
    },
  },
);
