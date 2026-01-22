import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, ShoppingCart, TrendingDown } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { toast } from "sonner";

export default function TradeSimulator({ stocks, onTrade }) {
  const [symbol, setSymbol] = useState("");
  const [shares, setShares] = useState("");
  const [tradeType, setTradeType] = useState("buy");
  const [loading, setLoading] = useState(false);

  const handleTrade = async () => {
    if (!symbol || !shares || parseFloat(shares) <= 0) {
      toast.error("Please fill all fields correctly");
      return;
    }

    setLoading(true);
    try {
      const stock = stocks.find((s) => s.symbol === symbol);
      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `Get current price for ${symbol}`,
        add_context_from_internet: true,
        response_json_schema: {
          type: "object",
          properties: {
            current_price: { type: "number" },
          },
        },
      });

      const numShares = parseFloat(shares);
      const price = result.current_price;

      await base44.entities.Portfolio.create({
        stock_symbol: symbol,
        company_name: stock.company_name,
        shares: tradeType === "buy" ? numShares : -numShares,
        purchase_price: price,
        purchase_date: new Date().toISOString(),
        current_price: price,
        current_value: numShares * price,
        profit_loss: 0,
        profit_loss_percent: 0,
        transaction_type: tradeType,
      });

      toast.success(
        `${tradeType === "buy" ? "Bought" : "Sold"} ${numShares} shares of ${symbol}`,
      );
      setSymbol("");
      setShares("");
      onTrade();
    } catch (error) {
      toast.error("Trade failed");
    }
    setLoading(false);
  };

  return (
    <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <ShoppingCart className="w-5 h-5 text-amber-400" />
          Simulate Trade
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <Select value={symbol} onValueChange={setSymbol}>
            <SelectTrigger className="bg-slate-800/50 border-slate-700 text-white">
              <SelectValue placeholder="Select stock" />
            </SelectTrigger>
            <SelectContent>
              {stocks.map((stock) => (
                <SelectItem key={stock.id} value={stock.symbol}>
                  {stock.symbol}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            type="number"
            placeholder="Shares"
            value={shares}
            onChange={(e) => setShares(e.target.value)}
            className="bg-slate-800/50 border-slate-700 text-white"
          />
          <Select value={tradeType} onValueChange={setTradeType}>
            <SelectTrigger className="bg-slate-800/50 border-slate-700 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="buy">Buy</SelectItem>
              <SelectItem value="sell">Sell</SelectItem>
            </SelectContent>
          </Select>
          <Button
            onClick={handleTrade}
            disabled={loading}
            className={`${
              tradeType === "buy"
                ? "bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600"
                : "bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600"
            }`}
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : tradeType === "buy" ? (
              "Buy"
            ) : (
              "Sell"
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
