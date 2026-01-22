import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function TopMovers({ stocks, isLoading }) {
  const sortedStocks = [...stocks]
    .filter((s) => s.price_change_percent != null)
    .sort(
      (a, b) =>
        Math.abs(b.price_change_percent) - Math.abs(a.price_change_percent),
    )
    .slice(0, 5);

  if (isLoading) {
    return (
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white">Top Movers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-emerald-400" />
          Top Movers
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {sortedStocks.map((stock, index) => {
            const isPositive = stock.price_change_percent >= 0;
            return (
              <div
                key={stock.id}
                className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors duration-200"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                      index === 0
                        ? "bg-amber-500/20 text-amber-400"
                        : index === 1
                          ? "bg-slate-500/20 text-slate-400"
                          : index === 2
                            ? "bg-orange-500/20 text-orange-400"
                            : "bg-slate-700/50 text-slate-500"
                    }`}
                  >
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-bold text-white">{stock.symbol}</div>
                    <div className="text-xs text-slate-400">
                      ${stock.current_price?.toFixed(2)}
                    </div>
                  </div>
                </div>
                <div
                  className={`flex items-center gap-1 font-bold ${isPositive ? "text-emerald-400" : "text-red-400"}`}
                >
                  {isPositive ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  {isPositive ? "+" : ""}
                  {stock.price_change_percent.toFixed(2)}%
                </div>
              </div>
            );
          })}
          {sortedStocks.length === 0 && (
            <div className="text-center py-8 text-slate-400">
              No stock data available yet
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
