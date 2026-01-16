
import { ArticleCard } from "./ArticleCard";
import businessImage from "@/assets/business-africa.jpg";
import climateImage from "@/assets/climate-tech.jpg";
import agricultureImage from "@/assets/agriculture.jpg";
import techImage from "@/assets/tech-innovation.jpg";
import tradeImage from "@/assets/trade-culture.jpg";

const articles = [
  {
    id: "2",
    image: businessImage,
    category: "Business",
    title: "Kenya's Fintech Revolution: How Mobile Money is Transforming Rural Economies",
    excerpt: "The mobile payment ecosystem has reached unprecedented levels, with over 40 million active users processing billions in transactions monthly.",
    author: "Sarah Wanjiku",
    date: "Jan 14, 2026",
    readTime: "6 min read",
  },
  {
    id: "3",
    image: techImage,
    category: "Technology",
    title: "African Tech Hubs Attract Record $2.5B in Venture Capital Investment",
    excerpt: "Nairobi, Lagos, and Cape Town lead the continent's startup ecosystem as global investors bet big on African innovation.",
    author: "Daniel Omondi",
    date: "Jan 14, 2026",
    readTime: "5 min read",
  },
  {
    id: "4",
    image: climateImage,
    category: "Climate",
    title: "Green Energy Boom: East Africa Becomes Global Leader in Geothermal Power",
    excerpt: "The Rift Valley's volcanic activity powers millions of homes as the region targets 100% renewable energy by 2030.",
    author: "Grace Achieng",
    date: "Jan 13, 2026",
    readTime: "7 min read",
  },
  {
    id: "5",
    image: agricultureImage,
    category: "Agriculture",
    title: "Drone Technology Revolutionizes Crop Monitoring Across the Continent",
    excerpt: "Smart farming solutions help smallholder farmers increase yields by 40% while reducing water usage.",
    author: "James Mwangi",
    date: "Jan 13, 2026",
    readTime: "4 min read",
  },
  {
    id: "6",
    image: tradeImage,
    category: "Trade",
    title: "AfCFTA Milestones: Intra-African Trade Reaches Historic $100B Mark",
    excerpt: "The African Continental Free Trade Area accelerates economic integration as borders open to goods and services.",
    author: "Fatima Ahmed",
    date: "Jan 12, 2026",
    readTime: "6 min read",
  },
];

export function LatestArticles() {
  const [featuredArticle, ...restArticles] = articles;

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-2">
              Latest Stories
            </h2>
            <p className="text-muted-foreground font-body">
              Insights from across the continent
            </p>
          </div>
          <a
            href="#"
            className="hidden sm:block text-primary hover:text-primary/80 font-medium transition-colors"
          >
            View all articles →
          </a>
        </div>

        {/* Articles Grid */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Featured Article */}
          <div className="lg:col-span-2">
            <ArticleCard {...featuredArticle} size="large" />
          </div>

          {/* Side Articles */}
          <div className="flex flex-col gap-6">
            {restArticles.slice(0, 4).map((article) => (
              <ArticleCard key={article.id} {...article} size="compact" />
            ))}
          </div>
        </div>

        {/* More Articles Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12 pt-12 border-t border-border">
          {restArticles.map((article) => (
            <ArticleCard key={article.id} {...article} />
          ))}
        </div>

        {/* Mobile View All */}
        <div className="mt-10 text-center sm:hidden">
          <a
            href="#"
            className="text-primary hover:text-primary/80 font-medium transition-colors"
          >
            View all articles →
          </a>
        </div>
      </div>
    </section>
  );
}
