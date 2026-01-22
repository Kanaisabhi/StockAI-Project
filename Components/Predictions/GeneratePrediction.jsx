import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Sparkles } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

export default function GeneratePrediction({ stocks }) {
  const [selectedStock, setSelectedStock] = useState("");
  const [loading, setLoading] = useState(false);
  const queryClient = useQueryClient();

  const handleGenerate = async () => {
    if (!selectedStock) return;

    setLoading(true);
    try {
      const stock = stocks.find((s) => s.symbol === selectedStock);

      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `As an AI stock prediction system, analyze ${selectedStock} and provide predictions for the next 7 days. Consider historical patterns, volume, sector trends, and market conditions. Return predictions for LSTM, XGBoost, and Ensemble models with confidence scores, RMSE, MAE, R² values, and feature importance.`,
        add_context_from_internet: true,
        response_json_schema: {
          type: "object",
          properties: {
            lstm: {
              type: "object",
              properties: {
                predicted_price: { type: "number" },
                confidence_score: { type: "number" },
                rmse: { type: "number" },
                mae: { type: "number" },
                r_squared: { type: "number" },
              },
            },
            xgboost: {
              type: "object",
              properties: {
                predicted_price: { type: "number" },
                confidence_score: { type: "number" },
                rmse: { type: "number" },
                mae: { type: "number" },
                r_squared: { type: "number" },
              },
            },
            ensemble: {
              type: "object",
              properties: {
                predicted_price: { type: "number" },
                confidence_score: { type: "number" },
                rmse: { type: "number" },
                mae: { type: "number" },
                r_squared: { type: "number" },
              },
            },
            features: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: { type: "string" },
                  importance: { type: "number" },
                },
              },
            },
          },
        },
      });

      const models = ["lstm", "xgboost", "ensemble"];
      for (const model of models) {
        await base44.entities.Prediction.create({
          stock_symbol: selectedStock,
          current_price: stock.current_price,
          predicted_price: result[model].predicted_price,
          prediction_days: 7,
          confidence_score: result[model].confidence_score,
          model_type: model,
          rmse: result[model].rmse,
          mae: result[model].mae,
          r_squared: result[model].r_squared,
          prediction_date: new Date().toISOString(),
          features_used: result.features,
        });
      }

      queryClient.invalidateQueries(["predictions"]);
      toast.success(`Generated predictions for ${selectedStock}`);
      setSelectedStock("");
    } catch (error) {
      toast.error("Failed to generate prediction");
    }
    setLoading(false);
  };

  return (
    <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-400" />
          Generate New Prediction
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-3">
          <Select value={selectedStock} onValueChange={setSelectedStock}>
            <SelectTrigger className="bg-slate-800/50 border-slate-700 text-white">
              <SelectValue placeholder="Select stock to analyze" />
            </SelectTrigger>
            <SelectContent>
              {stocks.map((stock) => (
                <SelectItem key={stock.id} value={stock.symbol}>
                  {stock.symbol} - {stock.company_name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            onClick={handleGenerate}
            disabled={loading || !selectedStock}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              "Generate"
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
