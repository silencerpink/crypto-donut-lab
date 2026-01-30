import React from "react";
import type { Route } from "./+types/portfolio";
import { Navigation } from "~/components/navigation/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card/card";
import { Button } from "~/components/ui/button/button";
import { Input } from "~/components/ui/input/input";
import { Label } from "~/components/ui/label/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "~/components/ui/table/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "~/components/ui/dialog/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select/select";
import { Plus, TrendingUp, TrendingDown } from "lucide-react";
import { cryptocurrencies } from "~/data/cryptocurrencies";
import styles from "./portfolio.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Portfolio Manager - CryptoDonut Lab" },
    { name: "description", content: "Manage your cryptocurrency holdings and track portfolio performance." },
  ];
}

interface Holding {
  cryptoId: string;
  quantity: number;
  avgBuyPrice: number;
}

function formatPrice(price: number): string {
  if (price < 1) return `$${price.toFixed(4)}`;
  return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function Portfolio() {
  const [holdings, setHoldings] = React.useState<Holding[]>([
    { cryptoId: "bitcoin", quantity: 0.5, avgBuyPrice: 65000 },
    { cryptoId: "ethereum", quantity: 3.2, avgBuyPrice: 3200 },
    { cryptoId: "cardano", quantity: 1000, avgBuyPrice: 0.55 },
  ]);

  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [selectedCrypto, setSelectedCrypto] = React.useState("");
  const [quantity, setQuantity] = React.useState("");
  const [buyPrice, setBuyPrice] = React.useState("");

  const handleAddTransaction = () => {
    if (!selectedCrypto || !quantity || !buyPrice) return;

    const existingHolding = holdings.find((h) => h.cryptoId === selectedCrypto);
    if (existingHolding) {
      const totalQuantity = existingHolding.quantity + parseFloat(quantity);
      const totalCost =
        existingHolding.quantity * existingHolding.avgBuyPrice + parseFloat(quantity) * parseFloat(buyPrice);
      const newAvgPrice = totalCost / totalQuantity;

      setHoldings(
        holdings.map((h) =>
          h.cryptoId === selectedCrypto ? { ...h, quantity: totalQuantity, avgBuyPrice: newAvgPrice } : h,
        ),
      );
    } else {
      setHoldings([
        ...holdings,
        { cryptoId: selectedCrypto, quantity: parseFloat(quantity), avgBuyPrice: parseFloat(buyPrice) },
      ]);
    }

    setIsDialogOpen(false);
    setSelectedCrypto("");
    setQuantity("");
    setBuyPrice("");
  };

  const portfolioData = holdings.map((holding) => {
    const crypto = cryptocurrencies.find((c) => c.id === holding.cryptoId)!;
    const currentValue = holding.quantity * crypto.price;
    const costBasis = holding.quantity * holding.avgBuyPrice;
    const profitLoss = currentValue - costBasis;
    const profitLossPercent = (profitLoss / costBasis) * 100;

    return {
      crypto,
      holding,
      currentValue,
      costBasis,
      profitLoss,
      profitLossPercent,
    };
  });

  const totalValue = portfolioData.reduce((sum, item) => sum + item.currentValue, 0);
  const totalCost = portfolioData.reduce((sum, item) => sum + item.costBasis, 0);
  const totalProfitLoss = totalValue - totalCost;
  const totalProfitLossPercent = (totalProfitLoss / totalCost) * 100;

  return (
    <div className={styles.page}>
      <Navigation />
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Portfolio Manager</h1>
          <p className={styles.subtitle}>Track and manage your cryptocurrency holdings</p>
        </div>

        <div className={styles.summary}>
          <Card className={styles.summaryCard}>
            <CardContent>
              <p className={styles.summaryLabel}>Total Portfolio Value</p>
              <p className={styles.summaryValue}>{formatPrice(totalValue)}</p>
            </CardContent>
          </Card>
          <Card className={styles.summaryCard}>
            <CardContent>
              <p className={styles.summaryLabel}>Total Profit/Loss</p>
              <p
                className={styles.summaryValue}
                style={{ color: totalProfitLoss >= 0 ? "var(--color-success-11)" : "var(--color-error-11)" }}
              >
                {formatPrice(Math.abs(totalProfitLoss))}
              </p>
              <p
                className={styles.summaryChange}
                style={{ color: totalProfitLoss >= 0 ? "var(--color-success-11)" : "var(--color-error-11)" }}
              >
                {totalProfitLoss >= 0 ? (
                  <TrendingUp
                    style={{
                      width: "20px",
                      height: "20px",
                      display: "inline",
                      verticalAlign: "middle",
                      marginRight: "var(--space-1)",
                    }}
                  />
                ) : (
                  <TrendingDown
                    style={{
                      width: "20px",
                      height: "20px",
                      display: "inline",
                      verticalAlign: "middle",
                      marginRight: "var(--space-1)",
                    }}
                  />
                )}
                {totalProfitLoss >= 0 ? "+" : ""}
                {totalProfitLossPercent.toFixed(2)}%
              </p>
            </CardContent>
          </Card>
        </div>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Your Holdings</h2>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus />
                  Add Transaction
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Transaction</DialogTitle>
                </DialogHeader>
                <div className={styles.formGrid}>
                  <div className={styles.formField}>
                    <Label>Cryptocurrency</Label>
                    <Select value={selectedCrypto} onValueChange={setSelectedCrypto}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select crypto" />
                      </SelectTrigger>
                      <SelectContent>
                        {cryptocurrencies.map((crypto) => (
                          <SelectItem key={crypto.id} value={crypto.id}>
                            {crypto.name} ({crypto.symbol})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className={styles.formField}>
                    <Label>Quantity</Label>
                    <Input
                      type="number"
                      step="0.0001"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="0.00"
                    />
                  </div>
                  <div className={styles.formField}>
                    <Label>Buy Price (USD)</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={buyPrice}
                      onChange={(e) => setBuyPrice(e.target.value)}
                      placeholder="0.00"
                    />
                  </div>
                </div>
                <div className={styles.formActions}>
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddTransaction}>Add Transaction</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {portfolioData.length === 0 ? (
            <Card>
              <CardContent>
                <div className={styles.emptyState}>
                  <h3>No holdings yet</h3>
                  <p>Start building your portfolio by adding your first transaction</p>
                  <Button onClick={() => setIsDialogOpen(true)}>
                    <Plus />
                    Add Transaction
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent>
                <div className={styles.tableWrapper}>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Asset</TableHead>
                        <TableHead>Quantity</TableHead>
                        <TableHead>Avg Buy Price</TableHead>
                        <TableHead>Current Price</TableHead>
                        <TableHead>Current Value</TableHead>
                        <TableHead>Profit/Loss</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {portfolioData.map((item) => (
                        <TableRow key={item.crypto.id}>
                          <TableCell>
                            <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
                              <img
                                src={item.crypto.imageUrl}
                                alt={item.crypto.name}
                                style={{
                                  width: "32px",
                                  height: "32px",
                                  borderRadius: "var(--radius-round)",
                                  objectFit: "cover",
                                }}
                              />
                              <div>
                                <div style={{ fontWeight: 600, color: "var(--color-neutral-12)" }}>
                                  {item.crypto.name}
                                </div>
                                <div style={{ fontSize: "var(--font-size-0)", color: "var(--color-neutral-10)" }}>
                                  {item.crypto.symbol}
                                </div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>{item.holding.quantity.toLocaleString()}</TableCell>
                          <TableCell>{formatPrice(item.holding.avgBuyPrice)}</TableCell>
                          <TableCell>{formatPrice(item.crypto.price)}</TableCell>
                          <TableCell style={{ fontWeight: 600 }}>{formatPrice(item.currentValue)}</TableCell>
                          <TableCell>
                            <div
                              style={{
                                color: item.profitLoss >= 0 ? "var(--color-success-11)" : "var(--color-error-11)",
                                fontWeight: 600,
                              }}
                            >
                              {formatPrice(Math.abs(item.profitLoss))}
                            </div>
                            <div
                              style={{
                                fontSize: "var(--font-size-0)",
                                color: item.profitLoss >= 0 ? "var(--color-success-10)" : "var(--color-error-10)",
                              }}
                            >
                              {item.profitLoss >= 0 ? "+" : ""}
                              {item.profitLossPercent.toFixed(2)}%
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          )}
        </section>
      </div>
    </div>
  );
}
