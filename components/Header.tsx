"use client"

import { useState } from "react";
// import { Link } from "";
import { Menu, X, Search, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const categories = [
  { name: "Business", href: "#business" },
  { name: "Technology", href: "#technology" },
  { name: "Agriculture", href: "#agriculture" },
  { name: "Climate", href: "#climate" },
  { name: "Trade", href: "#trade" },
  { name: "Culture", href: "#culture" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
      {/* Top bar */}
      <div className="bg-charcoal">
        <div className="container flex items-center justify-between py-2 text-sm">
          <span className="text-primary-foreground/80 font-body">
            Telling Africa's Story to the World
          </span>
          <a
            href="https://africaongo.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80 transition-colors font-medium"
          >
            Visit africaongo.com →
          </a>
        </div>
      </div>

      {/* Main header */}
      <div className="container">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-12 h-12 rounded-full gradient-hero flex items-center justify-center shadow-glow">
                <span className="font-display font-bold text-xl text-primary-foreground">
                  AOG
                </span>
              </div>
            </div>
            <div className="hidden sm:block">
              <h1 className="font-display font-bold text-2xl text-foreground leading-none">
                AOG Online
              </h1>
              <p className="text-xs text-muted-foreground font-body">
                Africa On Go Media
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {categories.map((category) => (
              <a
                key={category.name}
                href={category.href}
                className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors rounded-md hover:bg-muted"
              >
                {category.name}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <Search className="w-5 h-5" />
            </Button>
            <Button variant="default" className="hidden sm:flex font-medium">
              Subscribe
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-1">
              {categories.map((category) => (
                <a
                  key={category.name}
                  href={category.href}
                  className="px-4 py-3 text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {category.name}
                </a>
              ))}
              <div className="flex gap-2 mt-4 px-4">
                <Button variant="outline" className="flex-1">
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
                <Button variant="default" className="flex-1">
                  Subscribe
                </Button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
