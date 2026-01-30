export interface Cryptocurrency {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  marketCap: number;
  volume24h: number;
  circulatingSupply: number;
  imageUrl: string;
}

export const cryptocurrencies: Cryptocurrency[] = [
  {
    id: "bitcoin",
    symbol: "BTC",
    name: "Bitcoin",
    price: 67234.5,
    change24h: 2.45,
    marketCap: 1318000000000,
    volume24h: 28500000000,
    circulatingSupply: 19600000,
    imageUrl: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=400&h=400&fit=crop",
  },
  {
    id: "ethereum",
    symbol: "ETH",
    name: "Ethereum",
    price: 3456.78,
    change24h: -1.23,
    marketCap: 415000000000,
    volume24h: 15200000000,
    circulatingSupply: 120000000,
    imageUrl: "https://images.unsplash.com/photo-1622630998477-20aa696ecb05?w=400&h=400&fit=crop",
  },
  {
    id: "cardano",
    symbol: "ADA",
    name: "Cardano",
    price: 0.58,
    change24h: 4.12,
    marketCap: 20400000000,
    volume24h: 485000000,
    circulatingSupply: 35200000000,
    imageUrl: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=400&h=400&fit=crop",
  },
  {
    id: "solana",
    symbol: "SOL",
    name: "Solana",
    price: 142.35,
    change24h: 5.67,
    marketCap: 63500000000,
    volume24h: 2100000000,
    circulatingSupply: 446000000,
    imageUrl: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=400&fit=crop",
  },
  {
    id: "ripple",
    symbol: "XRP",
    name: "Ripple",
    price: 0.52,
    change24h: -0.89,
    marketCap: 28900000000,
    volume24h: 1250000000,
    circulatingSupply: 55600000000,
    imageUrl: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=400&h=400&fit=crop",
  },
  {
    id: "polkadot",
    symbol: "DOT",
    name: "Polkadot",
    price: 7.23,
    change24h: 3.45,
    marketCap: 9800000000,
    volume24h: 320000000,
    circulatingSupply: 1355000000,
    imageUrl: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=400&fit=crop",
  },
  {
    id: "dogecoin",
    symbol: "DOGE",
    name: "Dogecoin",
    price: 0.087,
    change24h: 1.23,
    marketCap: 12500000000,
    volume24h: 680000000,
    circulatingSupply: 143700000000,
    imageUrl: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=400&h=400&fit=crop",
  },
  {
    id: "avalanche",
    symbol: "AVAX",
    name: "Avalanche",
    price: 38.92,
    change24h: -2.15,
    marketCap: 15200000000,
    volume24h: 425000000,
    circulatingSupply: 390000000,
    imageUrl: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=400&fit=crop",
  },
];

export interface PriceHistoryPoint {
  timestamp: number;
  price: number;
  volume: number;
}

export function generatePriceHistory(crypto: Cryptocurrency, days: number = 30): PriceHistoryPoint[] {
  const history: PriceHistoryPoint[] = [];
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;

  for (let i = days; i >= 0; i--) {
    const timestamp = now - i * dayMs;
    const randomFactor = 0.95 + Math.random() * 0.1;
    const price = crypto.price * randomFactor;
    const volume = crypto.volume24h * (0.8 + Math.random() * 0.4);

    history.push({ timestamp, price, volume });
  }

  return history;
}
