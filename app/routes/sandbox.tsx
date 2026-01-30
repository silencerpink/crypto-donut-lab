import React from "react";
import type { Route } from "./+types/sandbox";
import { Navigation } from "~/components/navigation/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card/card";
import { Button } from "~/components/ui/button/button";
import { Label } from "~/components/ui/label/label";
import { Input } from "~/components/ui/input/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select/select";
import { Play } from "lucide-react";
import { scriptTemplates, type ScriptTemplate } from "~/data/scripts";
import { cryptocurrencies, generatePriceHistory } from "~/data/cryptocurrencies";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import classNames from "classnames";
import styles from "./sandbox.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Script Sandbox - CryptoDonut Lab" },
    { name: "description", content: "Experiment with data analysis scripts and trading strategies." },
  ];
}

export default function Sandbox() {
  const [selectedScript, setSelectedScript] = React.useState<ScriptTemplate>(scriptTemplates[0]);
  const [selectedCrypto, setSelectedCrypto] = React.useState(cryptocurrencies[0].id);
  const [period, setPeriod] = React.useState("20");
  const [output, setOutput] = React.useState("");
  const [showChart, setShowChart] = React.useState(false);

  const handleRunScript = () => {
    const crypto = cryptocurrencies.find((c) => c.id === selectedCrypto)!;
    const history = generatePriceHistory(crypto, 90);
    const prices = history.map((h) => h.price);

    let result = "";

    if (selectedScript.id === "sma") {
      result = `Executing Simple Moving Average calculation...\n\n`;
      result += `Cryptocurrency: ${crypto.name} (${crypto.symbol})\n`;
      result += `Period: ${period}\n`;
      result += `Data points: ${prices.length}\n\n`;
      result += `✓ SMA(${period}) calculated successfully\n`;
      result += `Latest SMA value: $${prices.slice(-parseInt(period)).reduce((a, b) => a + b, 0) / parseInt(period)}\n`;
      setShowChart(true);
    } else if (selectedScript.id === "rsi") {
      const gains = [];
      const losses = [];
      for (let i = 1; i < prices.length; i++) {
        const change = prices[i] - prices[i - 1];
        gains.push(change > 0 ? change : 0);
        losses.push(change < 0 ? Math.abs(change) : 0);
      }
      const avgGain = gains.slice(0, parseInt(period)).reduce((a, b) => a + b, 0) / parseInt(period);
      const avgLoss = losses.slice(0, parseInt(period)).reduce((a, b) => a + b, 0) / parseInt(period);
      const rs = avgGain / avgLoss;
      const rsi = 100 - 100 / (1 + rs);

      result = `Executing RSI calculation...\n\n`;
      result += `Cryptocurrency: ${crypto.name} (${crypto.symbol})\n`;
      result += `Period: ${period}\n\n`;
      result += `✓ RSI calculated successfully\n`;
      result += `Current RSI: ${rsi.toFixed(2)}\n\n`;
      if (rsi > 70) result += `⚠ Market condition: OVERBOUGHT\n`;
      else if (rsi < 30) result += `⚠ Market condition: OVERSOLD\n`;
      else result += `✓ Market condition: NEUTRAL\n`;
      setShowChart(false);
    } else if (selectedScript.id === "volatility") {
      const mean = prices.reduce((a, b) => a + b, 0) / prices.length;
      const variance = prices.reduce((sum, price) => sum + Math.pow(price - mean, 2), 0) / prices.length;
      const stdDev = Math.sqrt(variance);
      const volatilityPct = (stdDev / mean) * 100;

      result = `Executing Volatility Analysis...\n\n`;
      result += `Cryptocurrency: ${crypto.name} (${crypto.symbol})\n`;
      result += `Data points: ${prices.length}\n\n`;
      result += `✓ Analysis complete\n`;
      result += `Mean Price: $${mean.toFixed(2)}\n`;
      result += `Standard Deviation: $${stdDev.toFixed(2)}\n`;
      result += `Volatility: ${volatilityPct.toFixed(2)}%\n\n`;
      if (volatilityPct > 10) result += `⚠ High volatility detected\n`;
      else result += `✓ Normal volatility levels\n`;
      setShowChart(false);
    } else {
      result = `Executing ${selectedScript.name}...\n\n`;
      result += `Cryptocurrency: ${crypto.name} (${crypto.symbol})\n`;
      result += `Data points: ${prices.length}\n\n`;
      result += `✓ Script executed successfully\n`;
      setShowChart(false);
    }

    setOutput(result);
  };

  const crypto = cryptocurrencies.find((c) => c.id === selectedCrypto)!;
  const history = generatePriceHistory(crypto, 90);
  const chartData = history.map((point, index) => {
    const prices = history.slice(0, index + 1).map((h) => h.price);
    let sma = null;
    if (index >= parseInt(period) - 1) {
      const window = prices.slice(-parseInt(period));
      sma = window.reduce((a, b) => a + b, 0) / parseInt(period);
    }
    return {
      date: new Date(point.timestamp).toLocaleDateString(),
      price: point.price,
      sma,
    };
  });

  return (
    <div className={styles.page}>
      <Navigation />
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Script Sandbox</h1>
          <p className={styles.subtitle}>Experiment with data analysis and trading strategy scripts</p>
        </div>

        <div className={styles.layout}>
          <aside className={styles.sidebar}>
            <Card>
              <CardHeader>
                <CardTitle>Script Library</CardTitle>
              </CardHeader>
              <CardContent>
                <div className={styles.scriptList}>
                  {scriptTemplates.map((script) => (
                    <div
                      key={script.id}
                      className={classNames(styles.scriptItem, selectedScript.id === script.id && styles.selected)}
                      onClick={() => setSelectedScript(script)}
                    >
                      <span className={styles.scriptCategory}>{script.category}</span>
                      <h4 className={styles.scriptName}>{script.name}</h4>
                      <p className={styles.scriptDescription}>{script.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </aside>

          <div className={styles.main}>
            <Card>
              <CardHeader>
                <CardTitle>Execution Parameters</CardTitle>
              </CardHeader>
              <CardContent>
                <div className={styles.controls}>
                  <div className={styles.controlGroup}>
                    <Label>Cryptocurrency</Label>
                    <Select value={selectedCrypto} onValueChange={setSelectedCrypto}>
                      <SelectTrigger>
                        <SelectValue />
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
                  {selectedScript.parameters.map((param) => (
                    <div key={param.name} className={styles.controlGroup}>
                      <Label>{param.description}</Label>
                      <Input
                        type={param.type}
                        value={period}
                        onChange={(e) => setPeriod(e.target.value)}
                        placeholder={param.default.toString()}
                      />
                    </div>
                  ))}
                  <Button onClick={handleRunScript} size="lg">
                    <Play />
                    Run Script
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Code Viewer</CardTitle>
              </CardHeader>
              <CardContent>
                <div className={styles.codeViewer}>{selectedScript.code}</div>
              </CardContent>
            </Card>

            <Card className={styles.output}>
              <CardHeader>
                <CardTitle>Output</CardTitle>
              </CardHeader>
              <CardContent>
                {output ? (
                  <>
                    <div className={styles.outputContent}>{output}</div>
                    {showChart && selectedScript.id === "sma" && (
                      <div className={styles.chartOutput}>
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
                            />
                            <Line
                              type="monotone"
                              dataKey="price"
                              stroke="var(--color-accent-9)"
                              strokeWidth={2}
                              dot={false}
                              name="Price"
                            />
                            <Line
                              type="monotone"
                              dataKey="sma"
                              stroke="var(--color-interactive-9)"
                              strokeWidth={2}
                              dot={false}
                              name={`SMA(${period})`}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    )}
                  </>
                ) : (
                  <div className={styles.emptyOutput}>Select a script and click "Run Script" to see output</div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
