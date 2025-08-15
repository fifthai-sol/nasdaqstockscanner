
import React, { useState, useCallback } from 'react';
import { Stock } from './types';
import { generateMockStocks } from './services/mockStockService';
import { StockTable } from './components/StockTable';
import { ScanIcon, NasdaqIcon } from './components/icons';

const App: React.FC = () => {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [hasScanned, setHasScanned] = useState<boolean>(false);

  const handleScan = useCallback(() => {
    setIsLoading(true);
    setHasScanned(true);
    setStocks([]);

    // Simulate network delay for a better UX
    setTimeout(() => {
      const newStocks = generateMockStocks();
      setStocks(newStocks);
      setIsLoading(false);
    }, 1500);
  }, []);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center text-center p-8">
          <div className="w-12 h-12 border-4 border-brand-blue border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-lg text-gray-400">Scanning the market for opportunities...</p>
        </div>
      );
    }

    if (!hasScanned) {
      return (
        <div className="text-center p-8 bg-gray-900/50 rounded-lg border border-gray-800">
          <h2 className="text-2xl font-semibold text-gray-200 mb-2">Ready to find the next big mover?</h2>
          <p className="text-gray-400 max-w-md mx-auto">Click the "Scan Now" button to find NASDAQ stocks under $20 with high relative volume and significant price gains.</p>
        </div>
      );
    }
    
    if (stocks.length > 0) {
      return <StockTable stocks={stocks} />;
    }

    if (hasScanned && stocks.length === 0) {
      return (
        <div className="text-center p-8 bg-gray-900/50 rounded-lg border border-gray-800">
          <h2 className="text-2xl font-semibold text-gray-200 mb-2">No Results Found</h2>
          <p className="text-gray-400">No stocks currently match the specified criteria. Try scanning again later.</p>
        </div>
      );
    }
    
    return null;
  };

  return (
    <div className="min-h-screen bg-gray-950 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col sm:flex-row items-center justify-between mb-8 pb-4 border-b border-gray-800">
          <div className="flex items-center gap-4 mb-4 sm:mb-0">
             <NasdaqIcon />
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">NASDAQ Low-Cap Stock Scanner</h1>
              <p className="text-sm text-gray-400">High-Velocity & High-Growth Opportunities</p>
            </div>
          </div>
          <button
            onClick={handleScan}
            disabled={isLoading}
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 bg-brand-blue text-white font-semibold rounded-lg shadow-md hover:bg-blue-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:ring-offset-2 focus:ring-offset-gray-950"
          >
            <ScanIcon />
            {isLoading ? 'Scanning...' : 'Scan Now'}
          </button>
        </header>

        <main>
          {renderContent()}
        </main>

        <footer className="text-center mt-12 text-xs text-gray-600">
          <p>Disclaimer: This is a simulation tool. Data is randomly generated and not for financial advice.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
