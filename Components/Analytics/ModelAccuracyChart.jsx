import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Brain } from "lucide-react";

export default function ModelAccuracyChart({ predictions }) {
  const modelStats = predictions.reduce((acc, pred) => {
    if (!acc[pred.model_type]) {
      acc[pred.model_type] = {
        rmse: [],
        mae: [],
        r_squared: [],
      };
    }
    if (pred.rmse) acc[pred.model_type].rmse.push(pred.rmse);
    if (pred.mae) acc[pred.model_type].mae.push(pred.mae);
    if (pred.r_squared) acc[pred.model_type].r_squared.push(pred.r_squared);
    return acc;
  }, {});

  const data = Object.entries(modelStats).map(([model, stats]) => ({
    model: model.toUpperCase(),
    RMSE:
      stats.rmse.length > 0
        ? stats.rmse.reduce((a, b) => a + b, 0) / stats.rmse.length
        : 0,
    MAE:
      stats.mae.length > 0
        ? stats.mae.reduce((a, b) => a + b, 0) / stats.mae.length
        : 0,
    "R²":
      stats.r_squared.length > 0
        ? stats.r_squared.reduce((a, b) => a + b, 0) / stats.r_squared.length
        : 0,
  }));

  return (
    <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Brain className="w-5 h-5 text-indigo-400" />
          Model Performance Comparison
        </CardTitle>
      </CardHeader>
      <CardContent>
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis
                dataKey="model"
                stroke="#94a3b8"
                tick={{ fill: "#94a3b8" }}
              />
              <YAxis stroke="#94a3b8" tick={{ fill: "#94a3b8" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                  color: "#fff",
                }}
                formatter={(value) => value.toFixed(4)}
              />
              <Legend />
              <Bar dataKey="RMSE" fill="#ef4444" radius={[8, 8, 0, 0]} />
              <Bar dataKey="MAE" fill="#f59e0b" radius={[8, 8, 0, 0]} />
              <Bar dataKey="R²" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-center py-8 text-slate-400">
            No model performance data available yet
          </div>
        )}
        <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
          <div className="text-center p-3 rounded-lg bg-red-500/10 border border-red-500/30">
            <p className="text-red-400 font-semibold">RMSE</p>
            <p className="text-xs text-slate-400 mt-1">
              Root Mean Square Error
            </p>
          </div>
          <div className="text-center p-3 rounded-lg bg-amber-500/10 border border-amber-500/30">
            <p className="text-amber-400 font-semibold">MAE</p>
            <p className="text-xs text-slate-400 mt-1">Mean Absolute Error</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
            <p className="text-emerald-400 font-semibold">R²</p>
            <p className="text-xs text-slate-400 mt-1">
              Coefficient of Determination
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
