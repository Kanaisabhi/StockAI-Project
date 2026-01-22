import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, TrendingUp, DollarSign } from "lucide-react";
import PortfolioHoldings from "../components/portfolio/PortfolioHoldings";
import TradeSimulator from "../components/portfolio/TradeSimulator";
import PortfolioAllocation from "../components/portfolio/PortfolioAllocation";
import PortfolioStats from "../components/portfolio/PortfolioStats";

export default function Portfolio() {
  const {
    data: portfolio,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["portfolio"],
    queryFn: async () => {
      const holdings = await base44.entities.Portfolio.list("-created_date");

      // Update current prices
      const updatedHoldings = await Promise.all(
        holdings.map(async (holding) => {
          try {
            const result = await base44.integrations.Core.InvokeLLM({
              prompt: `Get current price for ${holding.stock_symbol}`,
              add_context_from_internet: true,
              response_json_schema: {
                type: "object",
                properties: {
                  current_price: { type: "number" },
                },
              },
            });

            const current_value = holding.shares * result.current_price;
            const profit_loss =
              current_value - holding.shares * holding.purchase_price;
            const profit_loss_percent =
              (profit_loss / (holding.shares * holding.purchase_price)) * 100;

            await base44.entities.Portfolio.update(holding.id, {
              current_price: result.current_price,
              current_value,
              profit_loss,
              profit_loss_percent,
            });

            return {
              ...holding,
              current_price: result.current_price,
              current_value,
              profit_loss,
              profit_loss_percent,
            };
          } catch {
            return holding;
          }
        }),
      );

      return updatedHoldings;
    },
    initialData: [],
  });

  const { data: stocks } = useQuery({
    queryKey: ["stocks"],
    queryFn: () => base44.entities.Stock.filter({ is_tracked: true }),
    initialData: [],
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <Briefcase className="w-8 h-8 text-amber-400" />
            Portfolio Simulator
          </h1>
          <p className="text-slate-400">
            Test trading strategies and track performance
          </p>
        </div>

        <PortfolioStats portfolio={portfolio} />

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <TradeSimulator stocks={stocks} onTrade={refetch} />
            <PortfolioHoldings portfolio={portfolio} isLoading={isLoading} />
          </div>

          <div>
            <PortfolioAllocation portfolio={portfolio} />
          </div>
        </div>
      </div>
    </div>
  );
}
