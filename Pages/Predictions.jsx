import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles, TrendingUp } from "lucide-react";
import PredictionCard from "../components/predictions/PredictionCard";
import CandlestickChart from "../components/predictions/CandlestickChart";
import GeneratePrediction from "../components/predictions/GeneratePrediction";
import { toast } from "sonner";

export default function Predictions() {
  const queryClient = useQueryClient();
  const [selectedStock, setSelectedStock] = useState(null);

  const { data: predictions, isLoading } = useQuery({
    queryKey: ["predictions"],
    queryFn: () => base44.entities.Prediction.list("-prediction_date"),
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
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-purple-400" />
              AI Predictions
            </h1>
            <p className="text-slate-400">
              Multi-model forecasting with confidence scores
            </p>
          </div>
        </div>

        <GeneratePrediction stocks={stocks} />

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {selectedStock && <CandlestickChart stockSymbol={selectedStock} />}

            <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Recent Predictions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {isLoading ? (
                    <div className="text-center py-8">
                      <Loader2 className="w-8 h-8 animate-spin text-slate-400 mx-auto" />
                    </div>
                  ) : predictions.length === 0 ? (
                    <div className="text-center py-8 text-slate-400">
                      No predictions yet. Generate predictions for tracked
                      stocks.
                    </div>
                  ) : (
                    predictions.map((prediction) => (
                      <PredictionCard
                        key={prediction.id}
                        prediction={prediction}
                        onClick={() =>
                          setSelectedStock(prediction.stock_symbol)
                        }
                      />
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border-purple-800/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">AI Models</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {["LSTM", "XGBoost", "Ensemble"].map((model, index) => (
                    <div
                      key={model}
                      className="p-3 rounded-lg bg-slate-800/50 border border-slate-700"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-white">{model}</span>
                        <span className="text-xs text-emerald-400">Active</span>
                      </div>
                      <div className="text-xs text-slate-400">
                        {index === 0 && "Deep learning time series analysis"}
                        {index === 1 && "Gradient boosting regression"}
                        {index === 2 && "Combined model predictions"}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
