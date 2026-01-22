import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3 } from "lucide-react";
import ModelAccuracyChart from "../components/analytics/ModelAccuracyChart";
import FeatureImportance from "../components/analytics/FeatureImportance";
import SectorOverview from "../components/analytics/SectorOverview";

export default function Analytics() {
  const { data: predictions } = useQuery({
    queryKey: ["predictions"],
    queryFn: () => base44.entities.Prediction.list("-prediction_date"),
    initialData: [],
  });

  const { data: stocks } = useQuery({
    queryKey: ["stocks"],
    queryFn: () => base44.entities.Stock.filter({ is_tracked: true }),
    initialData: [],
  });

  const { data: news } = useQuery({
    queryKey: ["news"],
    queryFn: () => base44.entities.NewsSentiment.list("-published_date", 100),
    initialData: [],
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <BarChart3 className="w-8 h-8 text-indigo-400" />
            Advanced Analytics
          </h1>
          <p className="text-slate-400">
            Model performance and market insights
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <ModelAccuracyChart predictions={predictions} />
          <FeatureImportance predictions={predictions} />
        </div>

        <SectorOverview stocks={stocks} news={news} predictions={predictions} />
      </div>
    </div>
  );
}
