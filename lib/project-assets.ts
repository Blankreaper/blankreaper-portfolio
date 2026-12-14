import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

export type ProjectAssets = { cover: string | null; previews: (string | null)[] };
function loadProjectAssets(ids: Record<string, string>): Record<string, ProjectAssets> {
  return Object.fromEntries(Object.entries(ids).map(([id, folder]) => {
    const asset = (name: string) => existsSync(join(process.cwd(), "public", "projects", folder, name)) ? `/projects/${folder}/${name}` : null;
    return [id, { cover: asset("cover.webp"), previews: [1, 2, 3].map(n => asset(`preview-0${n}.webp`)) }];
  }));
}
export function graphicsAssets(): Record<string, ProjectAssets> {
  return loadProjectAssets({ kicscore: "kicscore", "fastgo-travel": "fastgo-travel", landguru: "landguru" });
}
export function uiuxAssets(): Record<string, ProjectAssets> {
  return loadProjectAssets({ "project-01": "transcend", "project-02": "kirk", "project-03": "tootsy" });
}
export function caseStudyAssets(id: string): string[] {
  const folder = join(process.cwd(), "public", "case-studies", id);
  return existsSync(folder) ? readdirSync(folder).filter(name => /\.(png|webp|jpe?g)$/i.test(name)).sort((a,b) => a.localeCompare(b, undefined, { numeric: true })).map(name => `/case-studies/${id}/${encodeURIComponent(name)}`) : [];
}
