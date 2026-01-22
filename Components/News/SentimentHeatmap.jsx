import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ThermometerSun } from "lucide-react";

export default function SentimentHeatmap({ news, stocks }) {
  const stockSentiments = stocks
    .map((stock) => {
      const stockNews = news.filter((n) => n.stock_symbol === stock.symbol);
      const avgSentiment =
        stockNews.length > 0
          ? stockNews.reduce((sum, n) => sum + (n.sentiment_score || 0), 0) /
            stockNews.length
          : 0;
      const articleCount = stockNews.length;

      return {
        symbol: stock.symbol,
        sentiment: avgSentiment,
        count: articleCount,
        intensity: Math.abs(avgSentiment),
      };
    })
    .filter((s) => s.count > 0);

  const getColor = (sentiment, intensity) => {
    if (sentiment > 0.3) return `rgba(16, 185, 129, ${intensity})`;
    if (sentiment > 0) return `rgba(59, 130, 246, ${intensity * 0.6})`;
    if (sentiment > -0.3) return `rgba(148, 163, 184, ${intensity * 0.4})`;
    return `rgba(239, 68, 68, ${intensity})`;
  };

  return (
    <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <ThermometerSun className="w-5 h-5 text-orange-400" />
          Sentiment Heatmap
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {stockSentiments.map((stock) => (
            <div key={stock.symbol} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-white">{stock.symbol}</span>
                <span className="text-slate-400">{stock.count} articles</span>
              </div>
              <div className="relative h-8 rounded-lg overflow-hidden border border-slate-700">
                <div
                  className="absolute inset-0 transition-all duration-500"
                  style={{
                    background: `linear-gradient(90deg, ${getColor(stock.sentiment, stock.intensity)} 0%, ${getColor(stock.sentiment, stock.intensity * 0.3)} 100%)`,
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-bold text-white drop-shadow-lg">
                    {stock.sentiment > 0 ? "+" : ""}
                    {(stock.sentiment * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
            </div>
          ))}
          {stockSentiments.length === 0 && (
            <div className="text-center py-8 text-slate-400">
              No sentiment data available yet
            </div>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-700">
          <div className="text-xs text-slate-400 mb-2">Legend</div>
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-emerald-500" />
              <span className="text-slate-300">Positive</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-slate-500" />
              <span className="text-slate-300">Neutral</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-red-500" />
              <span className="text-slate-300">Negative</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
