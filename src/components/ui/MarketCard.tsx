"use client";

import type { MarketIndex } from '@/lib/types';

interface MarketCardProps {
  index: MarketIndex;
}

export function MarketCard({ index }: MarketCardProps) {
  const isPositive = index.change >= 0;

  return (
    <div className="kpi-card">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-1">{index.name}</p>
          <p className="text-2xl font-bold financial-number">{index.value.toLocaleString()}</p>
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-md text-sm ${isPositive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
          <svg className={`w-4 h-4 ${isPositive ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
          <span className="financial-number">{isPositive ? '+' : ''}{index.changePercent.toFixed(2)}%</span>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-border/30">
        <span className={`text-sm financial-number ${isPositive ? 'positive' : 'negative'}`}>
          {isPositive ? '+' : ''}{index.change.toFixed(2)} pts
        </span>
      </div>
    </div>
  );
}
