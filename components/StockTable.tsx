
import React from 'react';
import { Stock } from '../types';
import { ArrowUpIcon } from './icons';

interface StockTableProps {
  stocks: Stock[];
}

const formatNumber = (num: number): string => {
  if (num >= 1_000_000) {
    return `${(num / 1_000_000).toFixed(2)}M`;
  }
  if (num >= 1_000) {
    return `${(num / 1_000).toFixed(1)}K`;
  }
  return num.toString();
};

const StockRow: React.FC<{ stock: Stock }> = ({ stock }) => (
  <tr className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors duration-200">
    <td className="p-4 whitespace-nowrap">
      <div className="flex items-center">
        <div className="w-10 h-10 flex-shrink-0 bg-gray-700 rounded-full flex items-center justify-center mr-4">
          <span className="text-white font-bold text-sm">{stock.symbol.charAt(0)}</span>
        </div>
        <div>
          <div className="font-bold text-white text-md">{stock.symbol}</div>
          <div className="text-xs text-gray-400 truncate max-w-xs">{stock.companyName}</div>
        </div>
      </div>
    </td>
    <td className="p-4 whitespace-nowrap font-mono text-right text-white">${stock.price.toFixed(2)}</td>
    <td className="p-4 whitespace-nowrap font-mono text-right">
      <div className="flex items-center justify-end gap-1 text-brand-green">
        <ArrowUpIcon />
        <span>{stock.changePercent.toFixed(2)}%</span>
      </div>
    </td>
    <td className="p-4 whitespace-nowrap font-mono text-right text-gray-300">{formatNumber(stock.volume)}</td>
    <td className="p-4 whitespace-nowrap font-mono text-right text-gray-300">{stock.relativeVolume.toFixed(2)}x</td>
    <td className="p-4 whitespace-nowrap font-mono text-right text-gray-300">{formatNumber(stock.sharesOutstanding)}</td>
  </tr>
);


export const StockTable: React.FC<StockTableProps> = ({ stocks }) => {
  const headers = ['Symbol', 'Price', 'Change %', 'Volume', 'Rel. Volume', 'Shares'];
  
  return (
    <div className="overflow-x-auto bg-gray-900 rounded-lg border border-gray-800 shadow-xl">
      <table className="min-w-full divide-y divide-gray-800">
        <thead className="bg-gray-800/50">
          <tr>
            {headers.map((header, index) => (
              <th
                key={header}
                scope="col"
                className={`p-4 text-xs font-semibold text-gray-400 uppercase tracking-wider ${index > 0 ? 'text-right' : 'text-left'}`}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-gray-900 divide-y divide-gray-800">
          {stocks.map(stock => (
            <StockRow key={stock.symbol} stock={stock} />
          ))}
        </tbody>
      </table>
    </div>
  );
};
