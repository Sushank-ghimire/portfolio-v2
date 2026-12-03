import { DesktopAudioProvider } from "@/components/desktop/audio/desktop-audio-provider";
import { DesktopInitializer } from "@/components/desktop/desktop-initializer";
import { PortfolioMode } from "@/components/portfolio/portfolio-mode";
import { StandardPortfolio } from "@/components/portfolio/standard-portfolio";

export default function Home() {
  return (
    <DesktopAudioProvider>
      <DesktopInitializer />
      <PortfolioMode standard={<StandardPortfolio />} />
    </DesktopAudioProvider>
  );
}
