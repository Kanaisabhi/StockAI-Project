import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  TrendingUp,
  TrendingDown,
  Activity,
  DollarSign,
  Loader2,
  RefreshCw,
} from "lucide-react";
import MarketOverview from "../components/dashboard/MarketOverview";
import TopMovers from "../components/dashboard/TopMovers";
import QuickStats from "../components/dashboard/QuickStats";
import StockSearch from "../components/dashboard/StockSearch";

export default function Dashboard() {
  const [refreshing, setRefreshing] = useState(false);

  const {
    data: stocks,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["stocks"],
    queryFn: () => base44.entities.Stock.list("-updated_date"),
    initialData: [],
  });

  const { data: predictions } = useQuery({
    queryKey: ["predictions"],
    queryFn: () => base44.entities.Prediction.list("-prediction_date", 10),
    initialData: [],
  });

  const handleRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Market Dashboard
            </h1>
            <p className="text-slate-400">
              AI-powered insights and real-time market data
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={handleRefresh}
              disabled={refreshing}
              variant="outline"
              className="border-slate-700 bg-slate-800/50 text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              {refreshing ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4 mr-2" />
              )}
              Refresh
            </Button>
          </div>
        </div>

        <QuickStats stocks={stocks} predictions={predictions} />

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <StockSearch />
            <MarketOverview stocks={stocks} isLoading={isLoading} />
          </div>
          <div>
            <TopMovers stocks={stocks} isLoading={isLoading} />
          </div>
        </div>
      </div>
    </div>
  );
}
