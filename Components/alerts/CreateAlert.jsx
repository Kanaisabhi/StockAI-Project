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
import { Label } from "@/components/ui/label";
import { Loader2, BellPlus } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

export default function CreateAlert({ stocks, predictions }) {
  const [symbol, setSymbol] = useState("");
  const [alertType, setAlertType] = useState("price_above");
  const [threshold, setThreshold] = useState("");
  const [confidence, setConfidence] = useState("0.7");
  const [loading, setLoading] = useState(false);
  const queryClient = useQueryClient();

  const handleCreate = async () => {
    if (!symbol || !threshold) {
      toast.error("Please fill all required fields");
      return;
    }

    setLoading(true);
    try {
      await base44.entities.Alert.create({
        stock_symbol: symbol,
        alert_type: alertType,
        threshold_value: parseFloat(threshold),
        confidence_threshold: alertType.includes("predicted")
          ? parseFloat(confidence)
          : null,
        is_active: true,
        triggered: false,
      });

      toast.success("Alert created successfully");
      setSymbol("");
      setThreshold("");
      queryClient.invalidateQueries(["alerts"]);
    } catch (error) {
      toast.error("Failed to create alert");
    }
    setLoading(false);
  };

  return (
    <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <BellPlus className="w-5 h-5 text-yellow-400" />
          Create New Alert
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <Label className="text-slate-300 mb-2 block">Stock</Label>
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
          </div>

          <div>
            <Label className="text-slate-300 mb-2 block">Alert Type</Label>
            <Select value={alertType} onValueChange={setAlertType}>
              <SelectTrigger className="bg-slate-800/50 border-slate-700 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="price_above">Price Above</SelectItem>
                <SelectItem value="price_below">Price Below</SelectItem>
                <SelectItem value="predicted_price_above">
                  AI Predicted Above
                </SelectItem>
                <SelectItem value="predicted_price_below">
                  AI Predicted Below
                </SelectItem>
                <SelectItem value="sentiment_change">
                  Sentiment Change
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-slate-300 mb-2 block">Threshold Value</Label>
            <Input
              type="number"
              step="0.01"
              placeholder="Enter price threshold"
              value={threshold}
              onChange={(e) => setThreshold(e.target.value)}
              className="bg-slate-800/50 border-slate-700 text-white"
            />
          </div>

          {alertType.includes("predicted") && (
            <div>
              <Label className="text-slate-300 mb-2 block">
                Min Confidence Score
              </Label>
              <Input
                type="number"
                step="0.1"
                min="0"
                max="1"
                placeholder="0.7"
                value={confidence}
                onChange={(e) => setConfidence(e.target.value)}
                className="bg-slate-800/50 border-slate-700 text-white"
              />
              <p className="text-xs text-slate-400 mt-1">
                Alert only when AI confidence is above this value
              </p>
            </div>
          )}

          <Button
            onClick={handleCreate}
            disabled={loading}
            className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
            ) : (
              <BellPlus className="w-4 h-4 mr-2" />
            )}
            Create Alert
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
