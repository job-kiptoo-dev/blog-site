import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { TrendingBar } from "@/components/TrendingBar";
import { LatestArticles } from "@/components/LatestArticle";
import { CategorySection } from "@/components/CategorySection";
import { Newsletter } from "@/components/Newsletter";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <TrendingBar />
        <LatestArticles />
        <CategorySection />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

