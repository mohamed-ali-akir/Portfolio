// Récupère au build quelques informations publiques d'un dépôt (langages, dernier push).
// En cas d'erreur (réseau, limite de requêtes), on renvoie null : la page s'affiche sans ces données.
const cache = new Map<string, Promise<InfosDepot | null>>();

export interface InfosDepot {
  dernierPush: Date;
  langages: string[];
}

async function appel(chemin: string): Promise<unknown> {
  const entetes: Record<string, string> = { Accept: "application/vnd.github+json", "User-Agent": "portfolio-build" };
  // Dans GitHub Actions, le jeton évite la limite de 60 requêtes par heure.
  if (process.env["GITHUB_TOKEN"]) entetes["Authorization"] = `Bearer ${process.env["GITHUB_TOKEN"]}`;
  const reponse = await fetch(`https://api.github.com/repos/mohamed-ali-akir/${chemin}`, {
    headers: entetes,
    signal: AbortSignal.timeout(5000),
  });
  if (!reponse.ok) throw new Error(`GitHub ${reponse.status}`);
  return reponse.json();
}

export function infosDepot(depot: string): Promise<InfosDepot | null> {
  if (!cache.has(depot)) {
    cache.set(
      depot,
      (async () => {
        try {
          const [infos, langages] = await Promise.all([appel(depot), appel(`${depot}/languages`)]);
          const pushedAt = (infos as { pushed_at?: string }).pushed_at;
          if (!pushedAt) return null;
          return {
            dernierPush: new Date(pushedAt),
            langages: Object.keys(langages as Record<string, number>).slice(0, 4),
          };
        } catch {
          return null;
        }
      })(),
    );
  }
  return cache.get(depot)!;
}
