import { getPublicPortfolio } from "@/lib/portfolio-service";
import { PortfolioView } from "@/components/portfolio/PortfolioView";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const bundle = await getPublicPortfolio();
  return <PortfolioView bundle={bundle} />;
}
