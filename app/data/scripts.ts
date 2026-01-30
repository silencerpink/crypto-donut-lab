export interface ScriptTemplate {
  id: string;
  name: string;
  description: string;
  category: 'indicators' | 'analysis' | 'strategy';
  code: string;
  parameters: ScriptParameter[];
}

export interface ScriptParameter {
  name: string;
  type: 'number' | 'string' | 'boolean';
  default: any;
  description: string;
}

export const scriptTemplates: ScriptTemplate[] = [
  {
    id: 'sma',
    name: 'Simple Moving Average (SMA)',
    description: 'Calculate and visualize a simple moving average over a specified period to identify trends.',
    category: 'indicators',
    code: `# Simple Moving Average Calculator
def calculate_sma(prices, period):
    """
    Calculate Simple Moving Average
    prices: list of price values
    period: number of periods for averaging
    """
    sma_values = []
    for i in range(len(prices)):
        if i < period - 1:
            sma_values.append(None)
        else:
            window = prices[i - period + 1:i + 1]
            sma = sum(window) / period
            sma_values.append(sma)
    return sma_values

# Execute calculation
result = calculate_sma(historical_prices, period)
print(f"SMA({period}) calculated for {len(result)} data points")`,
    parameters: [
      {
        name: 'period',
        type: 'number',
        default: 20,
        description: 'Number of periods for the moving average'
      }
    ]
  },
  {
    id: 'rsi',
    name: 'Relative Strength Index (RSI)',
    description: 'Calculate RSI to identify overbought or oversold conditions in the market.',
    category: 'indicators',
    code: `# RSI Calculator
def calculate_rsi(prices, period=14):
    """
    Calculate Relative Strength Index
    prices: list of price values
    period: RSI period (default 14)
    """
    gains = []
    losses = []
    
    for i in range(1, len(prices)):
        change = prices[i] - prices[i-1]
        if change > 0:
            gains.append(change)
            losses.append(0)
        else:
            gains.append(0)
            losses.append(abs(change))
    
    avg_gain = sum(gains[:period]) / period
    avg_loss = sum(losses[:period]) / period
    
    if avg_loss == 0:
        return 100
    
    rs = avg_gain / avg_loss
    rsi = 100 - (100 / (1 + rs))
    
    return rsi

# Execute calculation
result = calculate_rsi(historical_prices, period)
print(f"Current RSI: {result:.2f}")`,
    parameters: [
      {
        name: 'period',
        type: 'number',
        default: 14,
        description: 'RSI calculation period'
      }
    ]
  },
  {
    id: 'volatility',
    name: 'Price Volatility Analysis',
    description: 'Analyze price volatility using standard deviation to assess market risk.',
    category: 'analysis',
    code: `# Volatility Calculator
import math

def calculate_volatility(prices):
    """
    Calculate price volatility (standard deviation)
    prices: list of price values
    """
    n = len(prices)
    mean = sum(prices) / n
    
    variance = sum((x - mean) ** 2 for x in prices) / n
    std_dev = math.sqrt(variance)
    
    volatility_pct = (std_dev / mean) * 100
    
    return {
        'std_dev': std_dev,
        'volatility_pct': volatility_pct,
        'mean': mean
    }

# Execute calculation
result = calculate_volatility(historical_prices)
print(f"Volatility: {result['volatility_pct']:.2f}%")
print(f"Standard Deviation: {result['std_dev']:.2f}")`,
    parameters: []
  },
  {
    id: 'support_resistance',
    name: 'Support & Resistance Levels',
    description: 'Identify potential support and resistance levels based on historical price data.',
    category: 'analysis',
    code: `# Support & Resistance Finder
def find_support_resistance(prices, window=5):
    """
    Find support and resistance levels
    prices: list of price values
    window: lookback window for local extrema
    """
    support_levels = []
    resistance_levels = []
    
    for i in range(window, len(prices) - window):
        # Check for local minimum (support)
        if all(prices[i] <= prices[i-j] for j in range(1, window+1)) and \\
           all(prices[i] <= prices[i+j] for j in range(1, window+1)):
            support_levels.append(prices[i])
        
        # Check for local maximum (resistance)
        if all(prices[i] >= prices[i-j] for j in range(1, window+1)) and \\
           all(prices[i] >= prices[i+j] for j in range(1, window+1)):
            resistance_levels.append(prices[i])
    
    return {
        'support': sorted(set(support_levels)),
        'resistance': sorted(set(resistance_levels), reverse=True)
    }

# Execute calculation
result = find_support_resistance(historical_prices, window)
print(f"Support levels: {result['support'][:3]}")
print(f"Resistance levels: {result['resistance'][:3]}")`,
    parameters: [
      {
        name: 'window',
        type: 'number',
        default: 5,
        description: 'Lookback window for finding extrema'
      }
    ]
  }
];
