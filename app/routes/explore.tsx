import React from "react";
import type { Route } from "./+types/explore";
import { Navigation } from "~/components/navigation/navigation";
import { Card, CardContent, CardHeader } from "~/components/ui/card/card";
import { Input } from "~/components/ui/input/input";
import { Button } from "~/components/ui/button/button";
import { Search } from "lucide-react";
import { cryptocurrencies, generatePriceHistory, type Cryptocurrency } from "~/data/cryptocurrencies";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import classNames from "classnames";
import styles from "./explore.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Market Explorer - CryptoDonut Lab" },
    { name: "description", content: "Explore cryptocurrency markets with interactive charts and detailed analytics." },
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

export default function Explore() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCrypto, setSelectedCrypto] = React.useState<Cryptocurrency>(cryptocurrencies[0]);
  const [timeframe, setTimeframe] = React.useState<7 | 30 | 90>(30);

  const filteredCryptos = cryptocurrencies.filter(
    (crypto) =>
      crypto.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      crypto.symbol.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const priceHistory = React.useMemo(
    () => generatePriceHistory(selectedCrypto, timeframe),
    [selectedCrypto, timeframe],
  );

  const chartData = priceHistory.map((point) => ({
    date: new Date(point.timestamp).toLocaleDateString(),
    price: point.price,
  }));

  return (
    <div className={styles.page}>
      <Navigation />
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Market Explorer</h1>
          <p className={styles.subtitle}>Deep dive into cryptocurrency data and interactive charts</p>
        </div>

        <div className={styles.controls}>
          <div className={styles.searchBox}>
            <Input
              type="text"
              placeholder="Search cryptocurrencies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className={styles.layout}>
          <div className={styles.cryptoList}>
            {filteredCryptos.map((crypto) => (
              <div
                key={crypto.id}
                className={classNames(styles.cryptoItem, selectedCrypto.id === crypto.id && styles.selected)}
                onClick={() => setSelectedCrypto(crypto)}
              >
                <img src={crypto.imageUrl} alt={crypto.name} className={styles.cryptoIcon} />
                <div className={styles.cryptoInfo}>
                  <h3 className={styles.cryptoName}>{crypto.name}</h3>
                  <p className={styles.cryptoSymbol}>{crypto.symbol}</p>
                </div>
                <div className={styles.cryptoPrice}>
                  <p className={styles.price}>{formatPrice(crypto.price)}</p>
                  <p className={classNames(styles.change, crypto.change24h >= 0 ? styles.positive : styles.negative)}>
                    {crypto.change24h >= 0 ? "+" : ""}
                    {crypto.change24h.toFixed(2)}%
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.chartSection}>
            <Card className={styles.chartCard}>
              <CardHeader>
                <div className={styles.chartHeader}>
                  <div className={styles.chartTitle}>
                    <img src={selectedCrypto.imageUrl} alt={selectedCrypto.name} className={styles.chartIcon} />
                    <div className={styles.chartInfo}>
                      <h3>{selectedCrypto.name}</h3>
                      <p>{selectedCrypto.symbol}</p>
                    </div>
                  </div>
                  <div className={styles.chartPrice}>
                    <p className={styles.currentPrice}>{formatPrice(selectedCrypto.price)}</p>
                    <p
                      className={classNames(
                        styles.priceChange,
                        selectedCrypto.change24h >= 0 ? styles.positive : styles.negative,
                      )}
                    >
                      {selectedCrypto.change24h >= 0 ? "+" : ""}
                      {selectedCrypto.change24h.toFixed(2)}%
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className={styles.chartControls}>
                  <Button variant={timeframe === 7 ? "default" : "outline"} size="sm" onClick={() => setTimeframe(7)}>
                    7D
                  </Button>
                  <Button variant={timeframe === 30 ? "default" : "outline"} size="sm" onClick={() => setTimeframe(30)}>
                    30D
                  </Button>
                  <Button variant={timeframe === 90 ? "default" : "outline"} size="sm" onClick={() => setTimeframe(90)}>
                    90D
                  </Button>
                </div>

                <div className={styles.chartArea}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-neutral-6)" />
                      <XAxis dataKey="date" stroke="var(--color-neutral-10)" style={{ fontSize: "12px" }} />
                      <YAxis
                        stroke="var(--color-neutral-10)"
                        style={{ fontSize: "12px" }}
                        tickFormatter={(value) => `$${value.toFixed(0)}`}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "var(--color-neutral-2)",
                          border: "1px solid var(--color-neutral-6)",
                          borderRadius: "var(--radius-2)",
                        }}
                        formatter={(value: number) => [formatPrice(value), "Price"]}
                      />
                      <Line
                        type="monotone"
                        dataKey="price"
                        stroke="var(--color-accent-9)"
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className={styles.stats}>
                  <div className={styles.stat}>
                    <p className={styles.statLabel}>Market Cap</p>
                    <p className={styles.statValue}>{formatMarketCap(selectedCrypto.marketCap)}</p>
                  </div>
                  <div className={styles.stat}>
                    <p className={styles.statLabel}>24h Volume</p>
                    <p className={styles.statValue}>{formatMarketCap(selectedCrypto.volume24h)}</p>
                  </div>
                  <div className={styles.stat}>
                    <p className={styles.statLabel}>Circulating Supply</p>
                    <p className={styles.statValue}>
                      {selectedCrypto.circulatingSupply.toLocaleString()} {selectedCrypto.symbol}
                    </p>
                  </div>
                  <div className={styles.stat}>
                    <p className={styles.statLabel}>24h Change</p>
                    <p
                      className={styles.statValue}
                      style={{
                        color: selectedCrypto.change24h >= 0 ? "var(--color-success-11)" : "var(--color-error-11)",
                      }}
                    >
                      {selectedCrypto.change24h >= 0 ? "+" : ""}
                      {selectedCrypto.change24h.toFixed(2)}%
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
