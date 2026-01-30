import type { Route } from "./+types/home";
import { Link } from "react-router";
import { TrendingUp, BarChart3, Wallet, Code, ArrowRight } from "lucide-react";
import { Navigation } from "~/components/navigation/navigation";
import { Button } from "~/components/ui/button/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "~/components/ui/card/card";
import { Badge } from "~/components/ui/badge/badge";
import { cryptocurrencies } from "~/data/cryptocurrencies";
import { newsItems } from "~/data/news";
import styles from "./home.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "CryptoDonut Lab - Your Personal Crypto Dashboard" },
    {
      name: "description",
      content:
        "Simplify cryptocurrency market analysis, portfolio tracking, and strategy exploration with CryptoDonut Lab.",
    },
  ];
}

function formatPrice(price: number): string {
  if (price < 1) return `$${price.toFixed(4)}`;
  return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function formatMarketCap(value: number): string {
  if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
  if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
  if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
  return `$${value.toLocaleString()}`;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString();
}

export default function Home() {
  const topCryptos = cryptocurrencies.slice(0, 6);

  return (
    <div className={styles.page}>
      <Navigation />

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>Empowering Clarity in Crypto</h1>
          <p className={styles.subtitle}>
            Your personal cryptocurrency dashboard for market analysis, portfolio tracking, and strategy exploration.
          </p>
          <div className={styles.ctas}>
            <Link to="/explore">
              <Button size="lg">
                <BarChart3 />
                Explore Markets
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button size="lg" variant="outline">
                <Wallet />
                Manage Portfolio
              </Button>
            </Link>
            <Link to="/sandbox">
              <Button size="lg" variant="secondary">
                <Code />
                Start Scripting
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <div className={styles.container}>
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Market Highlights</h2>
            <Link to="/explore">
              <Button variant="link">
                View All
                <ArrowRight />
              </Button>
            </Link>
          </div>
          <div className={styles.marketGrid}>
            {topCryptos.map((crypto) => (
              <Card key={crypto.id}>
                <CardHeader>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "var(--space-3)",
                      marginBottom: "var(--space-2)",
                    }}
                  >
                    <img
                      src={crypto.imageUrl}
                      alt={crypto.name}
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "var(--radius-round)",
                        objectFit: "cover",
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <CardTitle>{crypto.symbol}</CardTitle>
                      <CardDescription>{crypto.name}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div
                    style={{
                      fontSize: "var(--font-size-4)",
                      fontWeight: 600,
                      color: "var(--color-neutral-12)",
                      marginBottom: "var(--space-3)",
                    }}
                  >
                    {formatPrice(crypto.price)}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
                    <TrendingUp
                      style={{
                        width: "16px",
                        height: "16px",
                        color: crypto.change24h >= 0 ? "var(--color-success-9)" : "var(--color-error-9)",
                      }}
                    />
                    <span
                      style={{
                        color: crypto.change24h >= 0 ? "var(--color-success-11)" : "var(--color-error-11)",
                        fontWeight: 500,
                      }}
                    >
                      {crypto.change24h >= 0 ? "+" : ""}
                      {crypto.change24h.toFixed(2)}%
                    </span>
                  </div>
                </CardContent>
                <CardFooter>
                  <div style={{ fontSize: "var(--font-size-0)", color: "var(--color-neutral-11)" }}>
                    Market Cap: {formatMarketCap(crypto.marketCap)}
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Recent News & Insights</h2>
          </div>
          <div className={styles.newsGrid}>
            {newsItems.map((news) => (
              <Card key={news.id}>
                <div
                  style={{
                    width: "100%",
                    height: "180px",
                    overflow: "hidden",
                    borderRadius: "var(--radius-3) var(--radius-3) 0 0",
                  }}
                >
                  <img
                    src={news.imageUrl}
                    alt={news.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
                <CardHeader>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "var(--space-2)",
                      marginBottom: "var(--space-2)",
                    }}
                  >
                    <Badge variant="outline">{news.category}</Badge>
                    <span style={{ fontSize: "var(--font-size-0)", color: "var(--color-neutral-10)" }}>
                      {formatDate(news.publishedAt)}
                    </span>
                  </div>
                  <CardTitle style={{ fontSize: "var(--font-size-2)" }}>{news.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{news.summary}</CardDescription>
                </CardContent>
                <CardFooter>
                  <div style={{ fontSize: "var(--font-size-0)", color: "var(--color-neutral-10)" }}>
                    Source: {news.source}
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
