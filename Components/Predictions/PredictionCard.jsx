import React from "react";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Brain } from "lucide-react";
import { format } from "date-fns";

export default function PredictionCard({ prediction, onClick }) {
  const isPositive = prediction.predicted_price > prediction.current_price;
  const priceChange = (
    ((prediction.predicted_price - prediction.current_price) /
      prediction.current_price) *
    100
  ).toFixed(2);

  const modelColors = {
    lstm: "from-blue-500 to-cyan-500",
    xgboost: "from-emerald-500 to-green-500",
    ensemble: "from-purple-500 to-pink-500",
  };

  return (
    <div
      onClick={onClick}
      className="p-4 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-slate-600 transition-all duration-200 cursor-pointer"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-xl font-bold text-white">
              {prediction.stock_symbol}
            </h3>
            <Badge
              className={`bg-gradient-to-r ${modelColors[prediction.model_type]} text-white border-0`}
            >
              {prediction.model_type.toUpperCase()}
            </Badge>
          </div>
          <p className="text-xs text-slate-400">
            {format(new Date(prediction.prediction_date), "MMM dd, yyyy")}
          </p>
        </div>
        <div
          className={`flex items-center gap-1 text-sm font-bold ${isPositive ? "text-emerald-400" : "text-red-400"}`}
        >
          {isPositive ? (
            <TrendingUp className="w-4 h-4" />
          ) : (
            <TrendingDown className="w-4 h-4" />
          )}
          {isPositive ? "+" : ""}
          {priceChange}%
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-3">
        <div>
          <p className="text-xs text-slate-400 mb-1">Current Price</p>
          <p className="text-lg font-bold text-white">
            ${prediction.current_price?.toFixed(2)}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-400 mb-1">
            Predicted ({prediction.prediction_days}d)
          </p>
          <p
            className={`text-lg font-bold ${isPositive ? "text-emerald-400" : "text-red-400"}`}
          >
            ${prediction.predicted_price?.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-slate-700">
        <div className="flex items-center gap-2">
          <Brain className="w-4 h-4 text-purple-400" />
          <span className="text-xs text-slate-400">Confidence</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${modelColors[prediction.model_type]}`}
              style={{ width: `${(prediction.confidence_score || 0) * 100}%` }}
            />
          </div>
          <span className="text-sm font-medium text-white">
            {((prediction.confidence_score || 0) * 100).toFixed(0)}%
          </span>
        </div>
      </div>
    </div>
  );
}
