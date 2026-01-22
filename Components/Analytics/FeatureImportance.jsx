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
} from "recharts";
import { Target } from "lucide-react";

export default function FeatureImportance({ predictions }) {
  const latestPrediction = predictions.find(
    (p) => p.features_used && p.features_used.length > 0,
  );

  const data =
    latestPrediction?.features_used
      ?.sort((a, b) => b.importance - a.importance)
      ?.slice(0, 8) || [];

  return (
    <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Target className="w-5 h-5 text-purple-400" />
          Feature Importance
        </CardTitle>
      </CardHeader>
      <CardContent>
        {data.length > 0 ? (
          <>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis
                  type="number"
                  stroke="#94a3b8"
                  tick={{ fill: "#94a3b8" }}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  stroke="#94a3b8"
                  tick={{ fill: "#94a3b8" }}
                  width={120}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                  formatter={(value) => value.toFixed(3)}
                />
                <Bar
                  dataKey="importance"
                  fill="#8b5cf6"
                  radius={[0, 8, 8, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
            <p className="text-xs text-slate-400 mt-4 text-center">
              Features ranked by their impact on prediction accuracy
            </p>
          </>
        ) : (
          <div className="text-center py-8 text-slate-400">
            No feature importance data available yet. Generate predictions
            first.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
