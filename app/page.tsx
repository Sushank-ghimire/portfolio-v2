import { DesktopAudioProvider } from "@/components/desktop/audio/desktop-audio-provider";
import { DesktopInitializer } from "@/components/desktop/desktop-initializer";
import { PortfolioMode } from "@/components/portfolio/portfolio-mode";
import { StandardPortfolio } from "@/components/portfolio/standard-portfolio";
import { getAllPosts } from "@/lib/blog/posts";

export default function Home() {
  const blogs = getAllPosts();
  return (
    <DesktopAudioProvider>
      <DesktopInitializer />
      <PortfolioMode standard={<StandardPortfolio />} initialBlogs={blogs} />
    </DesktopAudioProvider>
  );
}
