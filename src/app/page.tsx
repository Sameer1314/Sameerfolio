import fs from "node:fs";
import path from "node:path";
import dynamic from "next/dynamic";
import MangaBookHero from "@/components/sections/MangaBookHero";
import PersonaSection from "@/components/sections/PersonaSection";
import ArsenalSection from "@/components/sections/ArsenalSection";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

const MangaGridWorks = dynamic(
  () => import("@/components/sections/MangaGridWorks")
);
const CleanFooter = dynamic(
  () => import("@/components/sections/CleanFooter")
);

function collectAvailablePublicAssets(): Record<string, boolean> {
  const publicDir = path.join(process.cwd(), "public");
  const candidatePaths = [
    PORTFOLIO_DATA.bookCover.coverArtwork,
    PORTFOLIO_DATA.bookCover.stageBackground,
    PORTFOLIO_DATA.bookCover.stageBackgroundPoster,
    ...PORTFOLIO_DATA.openSpread.leftPanels.map((p) => p.image),
    ...PORTFOLIO_DATA.openSpread.rightPanels.map((p) => p.image),
    ...PORTFOLIO_DATA.persona.staggeredCards
      .map((c) => c.image)
      .filter((img): img is string => Boolean(img)),
    ...PORTFOLIO_DATA.works.map((w) => w.artworkImage),
    PORTFOLIO_DATA.persona.resumeUrl,
  ];

  const map: Record<string, boolean> = {};
  for (const assetPath of candidatePaths) {
    if (!assetPath.startsWith("/")) continue;
    map[assetPath] = fs.existsSync(path.join(publicDir, assetPath.slice(1)));
  }
  return map;
}

export default function HomePage() {
  const availableAssets = collectAvailablePublicAssets();

  return (
    <main className="relative w-full overflow-x-clip bg-[#FAF9F6]">
      <MangaBookHero availableAssets={availableAssets} />
      <PersonaSection availableAssets={availableAssets} />
      <MangaGridWorks availableAssets={availableAssets} />
      <ArsenalSection />
      <CleanFooter />
    </main>
  );
}
