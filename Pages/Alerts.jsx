import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell } from "lucide-react";
import CreateAlert from "../components/alerts/CreateAlert";
import AlertsList from "../components/alerts/AlertsList";

export default function Alerts() {
  const { data: alerts, isLoading } = useQuery({
    queryKey: ["alerts"],
    queryFn: () => base44.entities.Alert.list("-created_date"),
    initialData: [],
  });

  const { data: stocks } = useQuery({
    queryKey: ["stocks"],
    queryFn: () => base44.entities.Stock.filter({ is_tracked: true }),
    initialData: [],
  });

  const { data: predictions } = useQuery({
    queryKey: ["predictions"],
    queryFn: () => base44.entities.Prediction.list("-prediction_date", 50),
    initialData: [],
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <Bell className="w-8 h-8 text-yellow-400" />
            Smart Alerts
          </h1>
          <p className="text-slate-400">
            Price and AI prediction-based notifications
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <AlertsList alerts={alerts} isLoading={isLoading} />
          </div>

          <div>
            <CreateAlert stocks={stocks} predictions={predictions} />
          </div>
        </div>
      </div>
    </div>
  );
}
