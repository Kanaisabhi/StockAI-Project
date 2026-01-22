import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, TrendingUp, Percent, PieChart } from "lucide-react";

export default function PortfolioStats({ portfolio }) {
  const totalInvestment = portfolio.reduce(
    (sum, h) => sum + h.shares * h.purchase_price,
    0,
  );
  const totalValue = portfolio.reduce(
    (sum, h) => sum + (h.current_value || h.shares * h.purchase_price),
    0,
  );
  const totalProfitLoss = totalValue - totalInvestment;
  const totalReturn =
    totalInvestment > 0 ? (totalProfitLoss / totalInvestment) * 100 : 0;

  const stats = [
    {
      title: "Total Investment",
      value: `$${totalInvestment.toFixed(2)}`,
      icon: DollarSign,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "Current Value",
      value: `$${totalValue.toFixed(2)}`,
      icon: PieChart,
      gradient: "from-purple-500 to-pink-500",
    },
    {
      title: "Total P&L",
      value: `$${totalProfitLoss.toFixed(2)}`,
      icon: totalProfitLoss >= 0 ? TrendingUp : TrendingUp,
      gradient:
        totalProfitLoss >= 0
          ? "from-emerald-500 to-green-500"
          : "from-red-500 to-rose-500",
    },
    {
      title: "Total Return",
      value: `${totalReturn.toFixed(2)}%`,
      icon: Percent,
      gradient:
        totalReturn >= 0
          ? "from-amber-500 to-orange-500"
          : "from-red-500 to-rose-500",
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
