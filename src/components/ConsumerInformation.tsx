import type { Branch } from "../data/branches";
import { legalMetadata, legalPaths, type LegalRoute } from "../data/legalRoutes";
import { getClaimsBookUrl } from "../lib/claims";

const routes: LegalRoute[] = ["privacy", "terms", "cookies", "arco", "claims"];

export function ConsumerInformation({
  branch,
  currentRoute,
}: {
  branch?: Branch | null;
  currentRoute?: LegalRoute;
}) {
  const chorrillos = getClaimsBookUrl("chorrillos");
  const surco = getClaimsBookUrl("surco");
  const claimsUrl = branch
    ? getClaimsBookUrl(branch.id)
    : chorrillos === surco ? chorrillos : undefined;

  return (
    <nav className="footer-policies" aria-label="Información al consumidor">
      <ul>
        {routes.map((route) => (
          <li key={route}>
            <a
              href={route === "claims" && !currentRoute && claimsUrl ? claimsUrl : legalPaths[route]}
              aria-current={currentRoute === route ? "page" : undefined}
              className={route === "claims" ? "footer-claims" : undefined}
            >
              {legalMetadata[route].title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
