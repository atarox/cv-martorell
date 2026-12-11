/** Traducciones castellanas. Claves no traducidas: fallback explícito a catalán. */
import { ca } from "./ca";
export const es = {
  ...ca,
  components_EquipsSummary: { ...ca.components_EquipsSummary,
    text_1: "Más de 10 equipos compitiendo cada semana", text_2: "Vóley Tierra", text_3: "Únicos en Cataluña", text_4: "Vóley sentado · Mixto · Absoluto" },
  components_Footer: { ...ca.components_Footer, text_3: "Mantente al día", attr_4: "Redes sociales", attr_5: "Navegación secundaria" },
  components_Header: { ...ca.components_Header, attr_1: "Navegación principal", attr_2: "Abrir menú" },
  components_Hero: { ...ca.components_Hero, text_1: "Descubre", attr_2: "Ayuntamiento de Martorell", attr_3: "Federación Catalana de Voleibol" },
  components_PropersPartits: { ...ca.components_PropersPartits, text_1: "No hay partidos programados" },
  components_SponsorGrid: { ...ca.components_SponsorGrid, text_1: "Quienes hacen posible el club", text_2: "Patrocinador oficial" },
} as typeof ca;
export const esExtra: Record<string,string> = {
  "components_Header.nav_home": "Inicio", "components_Header.nav_teams": "Equipos",
  "components_Header.nav_club": "El Club", "components_Header.nav_history": "Historia",
  "components_Header.nav_members": "Socios", "components_Header.nav_contact": "Contacto",
  "pages_index.seo_title": "El voleibol vive en Martorell – CV Martorell",
  "pages_index.seo_description": "Entrenamientos, partidos y momentos del CV Martorell. Descubre nuestro día a día y síguenos en Instagram."
};
