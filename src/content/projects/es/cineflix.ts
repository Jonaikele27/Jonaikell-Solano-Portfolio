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
    "CineFlix es un proyecto web enfocado en el cine, desarrollado con Spring Boot, SQL Server, HTML, JavaScript, CSS y Bootstrap.<br/><br/>La plataforma está preparada como caso de estudio de portafolio para presentar la interfaz, la estructura y la experiencia de usuario principal de la aplicación.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: cover,
        alt: "Vista general de CineFlix",
        caption: "Vista general",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: inicio,
        alt: "Página de inicio de CineFlix",
        caption: "Inicio",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: estrenos,
        alt: "Sección de estrenos en CineFlix",
        caption: "Estrenos",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: cartelera,
        alt: "Cartelera de películas en CineFlix",
        caption: "Cartelera",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: proximamente,
        alt: "Sección de próximos estrenos en CineFlix",
        caption: "Próximamente",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: detallesCompra,
        alt: "Detalles de película y opciones de compra",
        caption: "Detalles y compra",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: seleccionBoletos,
        alt: "Selección de boletos en CineFlix",
        caption: "Selección de boletos",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: seleccionAsientos,
        alt: "Selección interactiva de asientos",
        caption: "Selección de asientos",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: manejoConcurrencia,
        alt: "Manejo de concurrencia en reserva de asientos",
        caption: "Manejo de concurrencia",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: pago,
        alt: "Pantalla de pago de boletos",
        caption: "Pago",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: paypalSuccess,
        alt: "Confirmación de pago exitoso con PayPal",
        caption: "Confirmación de pago con PayPal",
      },
    },
  ],
} as const satisfies ProjectContent;
