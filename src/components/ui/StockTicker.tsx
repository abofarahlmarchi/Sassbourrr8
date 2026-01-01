"use client";

import { stocks } from '@/lib/data';

export function StockTicker() {
  return (
    <div className="w-full bg-card/50 border-y border-border/30 overflow-hidden py-2">
      <div className="flex gap-8 ticker-animation whitespace-nowrap">
        {[...stocks, ...stocks].map((stock, index) => (
          <div key={`${stock.ticker}-${index}`} className="flex items-center gap-3">
            <span className="font-medium text-sm">{stock.ticker}</span>
            <span className="text-sm financial-number">{stock.price.toFixed(2)}</span>
            <span className={`text-sm financial-number ${stock.change >= 0 ? 'positive' : 'negative'}`}>
              {stock.change >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
