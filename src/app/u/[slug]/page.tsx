import { getPublicPortfolio } from "@/lib/portfolio-service";
import { PortfolioView } from "@/components/portfolio/PortfolioView";

export const dynamic = "force-dynamic";

export default async function CreatorPortfolioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const bundle = await getPublicPortfolio(slug);
  return <PortfolioView bundle={bundle} />;
}
