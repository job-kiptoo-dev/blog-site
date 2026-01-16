
import { TrendingUp } from "lucide-react";

const trendingTopics = [
  "AfCFTA Trade Deal",
  "Kenya Elections",
  "Tech Startups",
  "Climate Action",
  "Mobile Banking",
];

export function TrendingBar() {
  return (
    <section className="py-4 bg-muted border-b border-border">
      <div className="container">
        <div className="flex items-center gap-4 overflow-x-auto scrollbar-hide">
          <div className="flex items-center gap-2 flex-shrink-0">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-foreground">
              Trending:
            </span>
          </div>
          <div className="flex items-center gap-3">
            {trendingTopics.map((topic, index) => (
              <a
                key={topic}
                href="#"
                className="flex-shrink-0 text-sm text-muted-foreground hover:text-primary transition-colors font-body"
              >
                <span className="text-primary/60 mr-1">{index + 1}.</span>
                {topic}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
