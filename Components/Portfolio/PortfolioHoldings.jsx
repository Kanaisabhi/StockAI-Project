import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function PortfolioHoldings({ portfolio, isLoading }) {
  // Group by stock symbol
  const groupedPortfolio = portfolio.reduce((acc, holding) => {
    if (!acc[holding.stock_symbol]) {
      acc[holding.stock_symbol] = {
        symbol: holding.stock_symbol,
        company_name: holding.company_name,
        total_shares: 0,
        avg_price: 0,
        current_price: holding.current_price,
        total_value: 0,
        total_cost: 0,
      };
    }
    acc[holding.stock_symbol].total_shares += holding.shares;
    acc[holding.stock_symbol].total_cost +=
      holding.shares * holding.purchase_price;
    acc[holding.stock_symbol].total_value +=
      holding.current_value || holding.shares * holding.current_price;
    return acc;
  }, {});

  const holdings = Object.values(groupedPortfolio)
    .map((h) => ({
      ...h,
      avg_price: h.total_cost / h.total_shares,
      profit_loss: h.total_value - h.total_cost,
      profit_loss_percent:
        ((h.total_value - h.total_cost) / h.total_cost) * 100,
    }))
    .filter((h) => h.total_shares > 0);

  if (isLoading) {
    return (
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white">Holdings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-24 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white">Current Holdings</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {holdings.map((holding) => {
            const isPositive = holding.profit_loss >= 0;
            return (
              <div
                key={holding.symbol}
                className="p-4 rounded-xl bg-slate-800/50 border border-slate-700"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {holding.symbol}
                    </h3>
                    <p className="text-sm text-slate-400">
                      {holding.company_name}
                    </p>
                  </div>
                  <Badge
                    className={`${
                      isPositive
                        ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                        : "bg-red-500/20 text-red-400 border-red-500/30"
                    } border`}
                  >
                    {isPositive ? (
                      <TrendingUp className="w-3 h-3 mr-1" />
                    ) : (
                      <TrendingDown className="w-3 h-3 mr-1" />
                    )}
                    {isPositive ? "+" : ""}
                    {holding.profit_loss_percent.toFixed(2)}%
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-slate-400 mb-1">Shares</p>
                    <p className="font-bold text-white">
                      {holding.total_shares}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400 mb-1">Avg Cost</p>
                    <p className="font-bold text-white">
                      ${holding.avg_price.toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400 mb-1">Current</p>
                    <p className="font-bold text-white">
                      ${holding.current_price.toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-700 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400 mb-1">Total Value</p>
                    <p className="text-lg font-bold text-white">
                      ${holding.total_value.toFixed(2)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400 mb-1">P&L</p>
                    <p
                      className={`text-lg font-bold ${isPositive ? "text-emerald-400" : "text-red-400"}`}
                    >
                      {isPositive ? "+" : ""}${holding.profit_loss.toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
          {holdings.length === 0 && (
            <div className="text-center py-8 text-slate-400">
              No holdings yet. Start by simulating a trade.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
