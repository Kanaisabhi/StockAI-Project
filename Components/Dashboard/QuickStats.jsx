import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Activity, DollarSign } from "lucide-react";

export default function QuickStats({ stocks, predictions }) {
  const trackedStocks = stocks.filter((s) => s.is_tracked).length;
  const avgChange =
    stocks.length > 0
      ? (
          stocks.reduce((sum, s) => sum + (s.price_change_percent || 0), 0) /
          stocks.length
        ).toFixed(2)
      : 0;
  const positivePredictions = predictions.filter(
    (p) => p.predicted_price > p.current_price,
  ).length;

  const stats = [
    {
      title: "Tracked Stocks",
      value: trackedStocks,
      icon: Activity,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "Avg Price Change",
      value: `${avgChange}%`,
      icon: avgChange >= 0 ? TrendingUp : TrendingDown,
      gradient:
        avgChange >= 0
          ? "from-emerald-500 to-green-500"
          : "from-red-500 to-rose-500",
    },
    {
      title: "AI Predictions",
      value: predictions.length,
      icon: TrendingUp,
      gradient: "from-purple-500 to-pink-500",
    },
    {
      title: "Bullish Signals",
      value: positivePredictions,
      icon: DollarSign,
      gradient: "from-amber-500 to-orange-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <Card
          key={index}
          className="relative overflow-hidden bg-slate-900/50 border-slate-800 backdrop-blur-sm"
        >
          <div
            className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.gradient} opacity-10 rounded-full -mr-16 -mt-16`}
          />
          <CardHeader className="pb-2">
            <div className="flex justify-between items-start">
              <CardTitle className="text-sm font-medium text-slate-400">
                {stat.title}
              </CardTitle>
              <div
                className={`p-2 rounded-lg bg-gradient-to-br ${stat.gradient} bg-opacity-20`}
              >
                <stat.icon className="w-4 h-4 text-white" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
