import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Tv, Download, Users, Baby, ChevronDown, ChevronRight, Play } from "lucide-react";
import { LandingNavbar } from "@/components/LandingNavbar";
import { trendingShows, popularMovies } from "@/data/content";
import { MovieCard } from "@/components/MovieCard";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const FAQ_ITEMS = [
  { q: "What is Netflux?", a: "Netflux is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices." },
  { q: "How much does Netflux cost?", a: "Watch Netflux on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from $6.99 to $22.99 a month." },
  { q: "Where can I watch?", a: "Watch anywhere, anytime. Sign in with your Netflux account to watch instantly on the web or on any internet-connected device including smart TVs, smartphones, tablets, streaming media players, and game consoles." },
  { q: "How do I cancel?", a: "Netflux is flexible. There are no pesky contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime." },
  { q: "What can I watch on Netflux?", a: "Netflux has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflux originals, and more. Watch as much as you want, anytime you want." },
  { q: "Is Netflux good for kids?", a: "The Netflux Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and movies in their own space. Kids profiles come with PIN-protected parental controls." },
];

const FEATURES = [
  { icon: Tv, title: "Watch on any device", description: "Stream on your phone, tablet, laptop, and TV without paying more." },
  { icon: Download, title: "Download your shows", description: "Save your favourites easily and always have something to watch." },
  { icon: Users, title: "Create profiles for kids", description: "Send kids on adventures with their favourite characters in a space made just for them." },
  { icon: Baby, title: "Universal Kids", description: "A dedicated kids' experience with parental controls and age-appropriate content." },
];

export default function Index() {
  const [heroEmail, setHeroEmail] = useState("");
  const navigate = useNavigate();

  const handleHeroCTA = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/signup${heroEmail ? `?email=${encodeURIComponent(heroEmail)}` : ""}`);
  };

  return (
    <div className="min-h-screen bg-netflix-dark text-foreground overflow-x-hidden">
      <LandingNavbar transparent />

      {/* ===== HERO SECTION ===== */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <img
          src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1920&h=1080&fit=crop"
          alt="Hero background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 landing-hero-overlay" />

        {/* Hero content */}
        <div className="relative z-10 text-center px-6 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-extrabold text-foreground leading-tight mb-4">
            Unlimited movies, TV shows, and more
          </h1>
          <p className="text-foreground/90 text-lg md:text-2xl mb-2">
            Watch anywhere. Cancel anytime.
          </p>
          <p className="text-foreground/75 text-base md:text-lg mb-8">
            Ready to watch? Enter your email to create or restart your membership.
          </p>

          {/* Email + CTA form */}
          <form onSubmit={handleHeroCTA} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
            <input
              type="email"
              value={heroEmail}
              onChange={(e) => setHeroEmail(e.target.value)}
              placeholder="Email address"
              className="netflix-input flex-1 text-sm sm:text-base"
              aria-label="Email address"
            />
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-primary text-primary-foreground font-bold px-8 py-4 rounded text-base md:text-lg hover:bg-primary/90 transition-colors whitespace-nowrap"
            >
              Get Started
              <ChevronRight className="w-5 h-5" />
            </button>
          </form>
        </div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="border-t-8 border-border py-16 md:py-20 bg-background">
        <div className="max-w-5xl mx-auto px-6 space-y-16">
          {FEATURES.map((f, i) => (
            <div
              key={i}
              className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${
                i % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Text */}
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-3xl md:text-5xl font-extrabold text-foreground leading-tight mb-4">
                  {f.title}
                </h2>
                <p className="text-foreground/75 text-lg md:text-2xl">{f.description}</p>
              </div>
              {/* Icon illustration */}
              <div className="flex-1 flex items-center justify-center">
                <div className="w-40 h-40 md:w-56 md:h-56 rounded-2xl bg-netflix-surface flex items-center justify-center border border-border">
                  <f.icon className="w-20 h-20 md:w-28 md:h-28 text-primary" strokeWidth={1.2} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== TRENDING SHOWS ===== */}
      <section className="border-t-8 border-border py-10 bg-background">
        <div className="mb-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-foreground px-6 md:px-12 mb-1">
            🔥 Trending Now
          </h2>
          <p className="text-muted-foreground text-sm px-6 md:px-12 mb-4">
            What everyone's watching this week
          </p>
          <div className="flex gap-2 overflow-x-auto content-row-scroll px-6 md:px-12 pb-4">
            {trendingShows.map((item) => (
              <MovieCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== POPULAR MOVIES ===== */}
      <section className="border-t-8 border-border py-10 bg-background">
        <div className="mb-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-foreground px-6 md:px-12 mb-1">
            🎬 Popular Movies
          </h2>
          <p className="text-muted-foreground text-sm px-6 md:px-12 mb-4">
            Critically acclaimed films you'll love
          </p>
          <div className="flex gap-2 overflow-x-auto content-row-scroll px-6 md:px-12 pb-4">
            {popularMovies.map((item) => (
              <MovieCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ SECTION ===== */}
      <section className="border-t-8 border-border py-16 md:py-20 bg-background">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-extrabold text-foreground text-center mb-8">
            Frequently Asked Questions
          </h2>

          <Accordion type="single" collapsible className="space-y-2">
            {FAQ_ITEMS.map((item, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-secondary border-none rounded"
              >
                <AccordionTrigger className="px-6 py-5 text-foreground text-lg font-medium hover:no-underline hover:text-foreground/80">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-5 text-foreground/75 text-base leading-relaxed">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* CTA below FAQ */}
          <div className="text-center mt-12">
            <p className="text-foreground/75 text-base md:text-lg mb-6">
              Ready to watch? Enter your email to create or restart your membership.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Email address"
                className="netflix-input flex-1"
                aria-label="Email address"
              />
              <Link
                to="/signup"
                className="flex items-center justify-center gap-2 bg-primary text-primary-foreground font-bold px-8 py-4 rounded text-base hover:bg-primary/90 transition-colors whitespace-nowrap"
              >
                Get Started
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-border py-12 bg-background">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-muted-foreground text-sm mb-6">
            Questions? Call{" "}
            <a href="tel:1-800-000-0000" className="underline hover:text-foreground">
              1-800-000-0000
            </a>
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground mb-8">
            {[
              "FAQ", "Help Centre", "Account", "Media Centre",
              "Investor Relations", "Jobs", "Ways to Watch", "Terms of Use",
              "Privacy", "Cookie Preferences", "Corporate Information", "Contact Us",
              "Speed Test", "Legal Notices", "Only on Netflux",
            ].map((link) => (
              <button
                key={link}
                className="text-left hover:underline hover:text-foreground/80 transition-colors"
              >
                {link}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <span className="border border-muted-foreground text-muted-foreground text-sm px-3 py-1 rounded flex items-center gap-2">
              English
              <ChevronDown className="w-4 h-4" />
            </span>
          </div>
          <p className="text-muted-foreground text-xs mt-4">
            © {new Date().getFullYear()} Netflux, Inc.
          </p>
        </div>
      </footer>
    </div>
  );
}
