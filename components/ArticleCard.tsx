
interface ArticleCardProps {
  image: string;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  size?: "default" | "large" | "compact";
}

export function ArticleCard({
  image,
  category,
  title,
  excerpt,
  author,
  date,
  readTime,
  size = "default",
}: ArticleCardProps) {
  if (size === "large") {
    return (
      <article className="group cursor-pointer">
        <div className="relative overflow-hidden rounded-xl mb-4">
          <img
            src={image}
            alt={title}
            className="w-full aspect-[16/10] object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 gradient-card opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <div>
          <span className="inline-block text-xs font-semibold text-primary uppercase tracking-wider mb-3">
            {category}
          </span>
          <h3 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors leading-tight text-balance">
            {title}
          </h3>
          <p className="text-muted-foreground mb-4 line-clamp-3 font-body leading-relaxed">
            {excerpt}
          </p>
          <div className="flex items-center gap-3 text-sm text-muted-foreground font-body">
            <span className="font-medium text-foreground">{author}</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
            <span>{date}</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
            <span>{readTime}</span>
          </div>
        </div>
      </article>
    );
  }

  if (size === "compact") {
    return (
      <article className="group cursor-pointer flex gap-4">
        <div className="relative overflow-hidden rounded-lg flex-shrink-0">
          <img
            src={image}
            alt={title}
            className="w-24 h-24 object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-col justify-center">
          <span className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">
            {category}
          </span>
          <h4 className="font-display text-base font-bold text-foreground group-hover:text-primary transition-colors leading-snug line-clamp-2">
            {title}
          </h4>
          <span className="text-xs text-muted-foreground mt-1 font-body">
            {date}
          </span>
        </div>
      </article>
    );
  }

  return (
    <article className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-xl mb-4">
        <img
          src={image}
          alt={title}
          className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 gradient-card opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div>
        <span className="inline-block text-xs font-semibold text-primary uppercase tracking-wider mb-2">
          {category}
        </span>
        <h3 className="font-display text-lg lg:text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors leading-snug line-clamp-2">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2 font-body">
          {excerpt}
        </p>
        <div className="flex items-center gap-2 text-xs text-muted-foreground font-body">
          <span className="font-medium text-foreground">{author}</span>
          <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
          <span>{readTime}</span>
        </div>
      </div>
    </article>
  );
}
