
import { ArrowRight } from "lucide-react";

interface Category {
  name: string;
  description: string;
  articleCount: number;
  color: string;
}

const categories: Category[] = [
  {
    name: "Business",
    description: "Enterprise, markets & entrepreneurship",
    articleCount: 156,
    color: "bg-primary",
  },
  {
    name: "Technology",
    description: "Innovation, startups & digital transformation",
    articleCount: 124,
    color: "bg-accent",
  },
  {
    name: "Agriculture",
    description: "Farming, food security & agritech",
    articleCount: 89,
    color: "bg-forest",
  },
  {
    name: "Climate",
    description: "Sustainability & environmental solutions",
    articleCount: 67,
    color: "bg-accent",
  },
  {
    name: "Trade",
    description: "Commerce, imports & exports",
    articleCount: 112,
    color: "bg-terracotta",
  },
  {
    name: "Culture",
    description: "Heritage, arts & lifestyle",
    articleCount: 98,
    color: "bg-earth",
  },
];

export function CategorySection() {
  return (
    <section className="py-16 lg:py-24 bg-muted">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Explore Topics
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-body">
            Dive deep into the stories that matter. From business and technology to
            culture and climate, we cover Africa's most important narratives.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <a
              key={category.name}
              href={`#${category.name.toLowerCase()}`}
              className="group bg-card rounded-xl p-6 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-3 h-3 rounded-full ${category.color}`}
                  aria-hidden="true"
                />
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {category.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-4 font-body">
                {category.description}
              </p>
              <span className="text-xs text-muted-foreground font-body">
                {category.articleCount} articles
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
