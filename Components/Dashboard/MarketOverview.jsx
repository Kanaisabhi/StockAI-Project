import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Building2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function MarketOverview({ stocks, isLoading }) {
  if (isLoading) {
    return (
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white">Tracked Stocks</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50"
              >
                <Skeleton className="h-12 w-full" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white">Tracked Stocks</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {stocks
            .filter((s) => s.is_tracked)
            .map((stock) => {
              const isPositive = (stock.price_change_percent || 0) >= 0;
              return (
                <div
                  key={stock.id}
                  className="flex items-center justify-between p-4 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-slate-600 transition-all duration-200"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-slate-400" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-white">{stock.symbol}</h3>
                        {stock.sector && (
                          <Badge
                            variant="outline"
                            className="text-xs border-slate-600 text-slate-400"
                          >
                            {stock.sector}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-slate-400">
                        {stock.company_name}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-white">
                      ${stock.current_price?.toFixed(2) || "N/A"}
                    </div>
                    <div
                      className={`flex items-center gap-1 text-sm font-medium ${isPositive ? "text-emerald-400" : "text-red-400"}`}
                    >
                      {isPositive ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      {isPositive ? "+" : ""}
                      {stock.price_change_percent?.toFixed(2)}%
                    </div>
                  </div>
                </div>
              );
            })}
          {stocks.filter((s) => s.is_tracked).length === 0 && (
            <div className="text-center py-8 text-slate-400">
              No stocks tracked yet. Add stocks using the search above.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
