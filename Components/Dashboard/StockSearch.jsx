import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Loader2, Plus } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { toast } from "sonner";

export default function StockSearch() {
  const [symbol, setSymbol] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!symbol.trim()) return;

    setLoading(true);
    try {
      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `Get current stock data for ${symbol.toUpperCase()}. Return stock price, company name, price change, volume, market cap, and sector.`,
        add_context_from_internet: true,
        response_json_schema: {
          type: "object",
          properties: {
            symbol: { type: "string" },
            company_name: { type: "string" },
            current_price: { type: "number" },
            price_change: { type: "number" },
            price_change_percent: { type: "number" },
            volume: { type: "number" },
            market_cap: { type: "number" },
            sector: { type: "string" },
          },
        },
      });

      await base44.entities.Stock.create({
        ...result,
        is_tracked: true,
        last_updated: new Date().toISOString(),
      });

      toast.success(`Added ${result.symbol} to tracked stocks`);
      setSymbol("");
    } catch (error) {
      toast.error("Failed to fetch stock data");
    }
    setLoading(false);
  };

  return (
    <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Search className="w-5 h-5 text-emerald-400" />
          Add Stock to Track
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-3">
          <Input
            placeholder="Enter stock symbol (e.g., AAPL, TSLA)"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value.toUpperCase())}
            onKeyPress={(e) => e.key === "Enter" && handleSearch()}
            className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500"
          />
          <Button
            onClick={handleSearch}
            disabled={loading}
            className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Plus className="w-4 h-4" />
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
