import inicio from "../../assets/images/projects/CineFlix/Inicio.png";
import estrenos from "../../assets/images/projects/CineFlix/Estrenos.png";
import cartelera from "../../assets/images/projects/CineFlix/Cartelera.png";
import proximamente from "../../assets/images/projects/CineFlix/Proximamente.png";
import detallesCompra from "../../assets/images/projects/CineFlix/Detalles y compra.png";
import seleccionBoletos from "../../assets/images/projects/CineFlix/Seleccion de boletos.png";
import seleccionAsientos from "../../assets/images/projects/CineFlix/Seleccion de asientos.png";
import manejoConcurrencia from "../../assets/images/projects/CineFlix/Manejo de concurrencia.png";
import pago from "../../assets/images/projects/CineFlix/Pago.png";
import paypalSuccess from "../../assets/images/projects/CineFlix/pypall succes.png";

import type { ProjectContent } from "../types";

export interface CineflixMediaCopy {
  inicio: { alt: string; caption: string };
  estrenos: { alt: string; caption: string };
  cartelera: { alt: string; caption: string };
  proximamente: { alt: string; caption: string };
  detallesCompra: { alt: string; caption: string };
  seleccionBoletos: { alt: string; caption: string };
  seleccionAsientos: { alt: string; caption: string };
  manejoConcurrencia: { alt: string; caption: string };
  pago: { alt: string; caption: string };
  paypalSuccess: { alt: string; caption: string };
}

const CINEFLIX_MEDIA = [
  { key: "inicio", src: inicio },
  { key: "estrenos", src: estrenos },
  { key: "cartelera", src: cartelera },
  { key: "proximamente", src: proximamente },
  { key: "detallesCompra", src: detallesCompra },
  { key: "seleccionBoletos", src: seleccionBoletos },
  { key: "seleccionAsientos", src: seleccionAsientos },
  { key: "manejoConcurrencia", src: manejoConcurrencia },
  { key: "pago", src: pago },
  { key: "paypalSuccess", src: paypalSuccess },
] as const;

export function createCineflixProject(
  description: string,
  mediaCopy: CineflixMediaCopy,
): ProjectContent {
  return {
    title: "CineFlix",
    theme: "dark",
    tags: ["springboot", "sqlserver", "html", "javascript", "css", "bootstrap"],
    videoBorder: true,
    description,
    components: CINEFLIX_MEDIA.map(({ key, src }) => ({
      type: "media",
      props: {
        type: "image",
        src,
        alt: mediaCopy[key].alt,
        caption: mediaCopy[key].caption,
      },
    })),
  };
}
