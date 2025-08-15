
import { Stock } from '../types';

const MOCK_COMPANIES: { symbol: string; name: string }[] = [
  { symbol: 'GNUS', name: 'Genius Brands' },
  { symbol: 'SNDL', name: 'SNDL Inc.' },
  { symbol: 'NAKD', name: 'Naked Brand Group' },
  { symbol: 'CTRM', name: 'Castor Maritime' },
  { symbol: 'ZOM', name: 'Zomedica Corp.' },
  { symbol: 'MARA', name: 'Marathon Digital' },
  { symbol: 'RIOT', name: 'Riot Platforms' },
  { symbol: 'PLUG', name: 'Plug Power Inc.' },
  { symbol: 'FCEL', name: 'FuelCell Energy' },
  { symbol: 'WKHS', name: 'Workhorse Group' },
  { symbol: 'CLOV', name: 'Clover Health' },
  { symbol: 'WISH', name: 'ContextLogic Inc.' },
  { symbol: 'SENS', name: 'Senseonics Holdings' },
  { symbol: 'PROG', name: 'Progenity, Inc.' },
  { symbol: 'ATER', name: 'Aterian, Inc.' },
  { symbol: 'BBIG', name: 'Vinco Ventures' },
  { symbol: 'CEI', name: 'Camber Energy' },
  { symbol: 'MULN', name: 'Mullen Automotive' },
];

const getRandomElement = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const generateRandomSymbol = (): string => {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let result = '';
    for (let i = 0; i < 4; i++) {
        result += letters.charAt(Math.floor(Math.random() * letters.length));
    }
    return result;
}

export const generateMockStocks = (): Stock[] => {
  const numberOfStocks = Math.floor(Math.random() * 8) + 5; // Generate between 5 and 12 stocks
  const usedSymbols = new Set<string>();
  const stocks: Stock[] = [];

  while (stocks.length < numberOfStocks) {
    let company = getRandomElement(MOCK_COMPANIES);
    if(usedSymbols.has(company.symbol)) {
        // if we run out of mock companies, generate a random one
        if(usedSymbols.size === MOCK_COMPANIES.length) {
            company = { symbol: generateRandomSymbol(), name: "Random Tech Co."}
        } else {
             continue;
        }
    }
    usedSymbols.add(company.symbol);

    const price = Math.random() * 19 + 1; // $1 to $20
    const changePercent = Math.random() * 40 + 10; // 10% to 50%
    const sharesOutstanding = Math.random() * 9_000_000 + 1_000_000; // 1M to 10M
    const relativeVolume = Math.random() * 15 + 5; // 5x to 20x
    const avgVolume = Math.random() * 500_000 + 100_000; // Average volume between 100k and 600k
    const volume = avgVolume * relativeVolume;
    
    stocks.push({
      symbol: company.symbol,
      companyName: company.name,
      price: price,
      changePercent: changePercent,
      volume: volume,
      relativeVolume: relativeVolume,
      sharesOutstanding: sharesOutstanding,
    });
  }

  return stocks.sort((a, b) => b.changePercent - a.changePercent);
};
