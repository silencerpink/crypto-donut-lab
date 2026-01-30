export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  publishedAt: string;
  imageUrl: string;
  category: "market" | "technology" | "regulation" | "education";
}

export const newsItems: NewsItem[] = [
  {
    id: "1",
    title: "Bitcoin Reaches New All-Time High Amid Institutional Adoption",
    summary:
      "Major financial institutions continue to add Bitcoin to their portfolios, driving unprecedented market momentum.",
    source: "CryptoNews",
    publishedAt: "2024-01-15T10:30:00Z",
    imageUrl: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=800&h=400&fit=crop",
    category: "market",
  },
  {
    id: "2",
    title: "Ethereum 2.0 Upgrade Shows Promising Energy Efficiency Results",
    summary:
      "The transition to proof-of-stake has reduced Ethereum's energy consumption by over 99%, marking a significant milestone.",
    source: "BlockchainToday",
    publishedAt: "2024-01-14T15:45:00Z",
    imageUrl: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=400&fit=crop",
    category: "technology",
  },
  {
    id: "3",
    title: "Understanding Moving Averages in Crypto Trading",
    summary:
      "Learn how simple and exponential moving averages can help identify trends and potential entry points in cryptocurrency markets.",
    source: "CryptoEducation",
    publishedAt: "2024-01-13T09:00:00Z",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=400&fit=crop",
    category: "education",
  },
  {
    id: "4",
    title: "New Regulatory Framework Brings Clarity to Digital Assets",
    summary: "Governments worldwide are establishing clearer guidelines for cryptocurrency trading and taxation.",
    source: "FinanceWatch",
    publishedAt: "2024-01-12T14:20:00Z",
    imageUrl: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&h=400&fit=crop",
    category: "regulation",
  },
];
