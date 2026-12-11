/** Una sola font de dades: frontmatter Markdown administrat amb Decap CMS. */
export type Equip = {
  id: string; nom: string; categoria: string; genere: string; icon: string;
  edats: string; color: string; accent: string; equip: string;
  foto: string; entrenador: string; divisio: string; slug?: string;
  actiu: boolean; ordre: number;
  patrocinador?: { nom: string; logo: string; url: string };
};
type EquipFile = { frontmatter: Partial<Equip> };
const files = import.meta.glob<EquipFile>("../content/equips/*.md", { eager: true });
export const equips: Equip[] = Object.values(files)
  .map(({ frontmatter: d }) => ({
    id: String(d.id ?? ""), nom: String(d.nom ?? ""),
    categoria: String(d.categoria ?? ""), genere: String(d.genere ?? ""),
    icon: String(d.icon ?? "🏐"), edats: String(d.edats ?? ""),
    color: String(d.color ?? "from-sky-900/80 to-brand-dark/90"),
    accent: String(d.accent ?? "#76AFC2"), equip: String(d.equip ?? ""),
    foto: String(d.foto || (d.genere === "Masculí" ? "/images/equips/dummy_m.webp" : "/images/equips/dummy_f.webp")), entrenador: String(d.entrenador ?? ""),
    divisio: String(d.divisio ?? ""), slug: d.slug || undefined,
    actiu: d.actiu !== false, ordre: Number(d.ordre ?? 999),
    patrocinador: d.patrocinador?.nom ? d.patrocinador : undefined,
  }))
  .filter(e => e.actiu && e.id && e.nom && e.categoria)
  .sort((a,b) => a.ordre-b.ordre || a.nom.localeCompare(b.nom,"ca"));
