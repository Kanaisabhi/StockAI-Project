import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Layers } from "lucide-react";

export default function SectorOverview({ stocks, news, predictions }) {
  const sectorData = stocks.reduce((acc, stock) => {
    if (!stock.sector) return acc;

    if (!acc[stock.sector]) {
      acc[stock.sector] = {
        stocks: [],
        avgPriceChange: 0,
        avgSentiment: 0,
        avgPrediction: 0,
        sentimentCount: 0,
        predictionCount: 0,
      };
    }

    acc[stock.sector].stocks.push(stock);
    acc[stock.sector].avgPriceChange += stock.price_change_percent || 0;

    const stockNews = news.filter((n) => n.stock_symbol === stock.symbol);
    if (stockNews.length > 0) {
      acc[stock.sector].avgSentiment +=
        stockNews.reduce((sum, n) => sum + (n.sentiment_score || 0), 0) /
        stockNews.length;
      acc[stock.sector].sentimentCount += 1;
    }

    const stockPredictions = predictions.filter(
      (p) => p.stock_symbol === stock.symbol,
    );
    if (stockPredictions.length > 0) {
      const latestPred = stockPredictions[0];
      if (latestPred.predicted_price && latestPred.current_price) {
        const predChange =
          ((latestPred.predicted_price - latestPred.current_price) /
            latestPred.current_price) *
          100;
        acc[stock.sector].avgPrediction += predChange;
        acc[stock.sector].predictionCount += 1;
      }
    }

    return acc;
  }, {});

  const sectors = Object.entries(sectorData)
    .map(([sector, data]) => ({
      sector,
      count: data.stocks.length,
      avgPriceChange: data.avgPriceChange / data.stocks.length,
      avgSentiment:
        data.sentimentCount > 0 ? data.avgSentiment / data.sentimentCount : 0,
      avgPrediction:
        data.predictionCount > 0
          ? data.avgPrediction / data.predictionCount
          : 0,
    }))
    .sort((a, b) => b.count - a.count);

  return (
    <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Layers className="w-5 h-5 text-cyan-400" />
          Sector-Wise Overview
        </CardTitle>
      </CardHeader>
      <CardContent>
        {sectors.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sectors.map((sector) => {
              const isPricePositive = sector.avgPriceChange >= 0;
              const isPredictionPositive = sector.avgPrediction >= 0;
              const isSentimentPositive = sector.avgSentiment >= 0;

              return (
                <div
                  key={sector.sector}
                  className="p-4 rounded-xl bg-slate-800/50 border border-slate-700"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {sector.sector}
                      </h3>
                      <p className="text-sm text-slate-400">
                        {sector.count} stocks tracked
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">
                        Avg Price Change
                      </span>
                      <Badge
                        className={`${
                          isPricePositive
                            ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                            : "bg-red-500/20 text-red-400 border-red-500/30"
                        } border`}
                      >
                        {isPricePositive ? (
                          <TrendingUp className="w-3 h-3 mr-1" />
                        ) : (
                          <TrendingDown className="w-3 h-3 mr-1" />
                        )}
                        {isPricePositive ? "+" : ""}
                        {sector.avgPriceChange.toFixed(2)}%
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">
                        AI Forecast
                      </span>
                      <Badge
                        className={`${
                          isPredictionPositive
                            ? "bg-purple-500/20 text-purple-400 border-purple-500/30"
                            : "bg-orange-500/20 text-orange-400 border-orange-500/30"
                        } border`}
                      >
                        {isPredictionPositive ? "+" : ""}
                        {sector.avgPrediction.toFixed(2)}%
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">Sentiment</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${isSentimentPositive ? "bg-emerald-500" : "bg-red-500"}`}
                            style={{
                              width: `${Math.abs(sector.avgSentiment) * 100}%`,
                            }}
                          />
                        </div>
                        <span
                          className={`text-xs font-medium ${isSentimentPositive ? "text-emerald-400" : "text-red-400"}`}
                        >
                          {(sector.avgSentiment * 100).toFixed(0)}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-8 text-slate-400">
            No sector data available. Add stocks with sector information.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
