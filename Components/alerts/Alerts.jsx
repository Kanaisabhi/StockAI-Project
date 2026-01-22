import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, BellOff, Trash2, CheckCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { base44 } from "@/api/base44Client";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

export default function AlertsList({ alerts, isLoading }) {
  const queryClient = useQueryClient();

  const toggleAlert = async (alert) => {
    try {
      await base44.entities.Alert.update(alert.id, {
        is_active: !alert.is_active,
      });
      queryClient.invalidateQueries(["alerts"]);
      toast.success(`Alert ${!alert.is_active ? "activated" : "deactivated"}`);
    } catch (error) {
      toast.error("Failed to update alert");
    }
  };

  const deleteAlert = async (alertId) => {
    try {
      await base44.entities.Alert.delete(alertId);
      queryClient.invalidateQueries(["alerts"]);
      toast.success("Alert deleted");
    } catch (error) {
      toast.error("Failed to delete alert");
    }
  };

  const getAlertTypeLabel = (type) => {
    const labels = {
      price_above: "Price Above",
      price_below: "Price Below",
      predicted_price_above: "AI Predicted Above",
      predicted_price_below: "AI Predicted Below",
      sentiment_change: "Sentiment Change",
    };
    return labels[type] || type;
  };

  if (isLoading) {
    return (
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white">Your Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-20 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white">Your Alerts</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className="p-4 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-slate-600 transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge
                      variant="outline"
                      className="border-yellow-500/50 text-yellow-400"
                    >
                      {alert.stock_symbol}
                    </Badge>
                    <Badge
                      className={`${
                        alert.triggered
                          ? "bg-green-500/20 text-green-400 border-green-500/30"
                          : "bg-slate-500/20 text-slate-400 border-slate-500/30"
                      } border`}
                    >
                      {alert.triggered ? (
                        <CheckCircle className="w-3 h-3 mr-1" />
                      ) : null}
                      {alert.triggered ? "Triggered" : "Pending"}
                    </Badge>
                    {!alert.is_active && (
                      <Badge className="bg-red-500/20 text-red-400 border-red-500/30 border">
                        Inactive
                      </Badge>
                    )}
                  </div>
                  <h3 className="font-semibold text-white mb-1">
                    {getAlertTypeLabel(alert.alert_type)}
                  </h3>
                  <p className="text-sm text-slate-400">
                    Threshold: ${alert.threshold_value?.toFixed(2)}
                    {alert.confidence_threshold && (
                      <span className="ml-2">
                        • Min Confidence:{" "}
                        {(alert.confidence_threshold * 100).toFixed(0)}%
                      </span>
                    )}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => toggleAlert(alert)}
                    className="text-slate-400 hover:text-white"
                  >
                    {alert.is_active ? (
                      <Bell className="w-4 h-4" />
                    ) : (
                      <BellOff className="w-4 h-4" />
                    )}
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => deleteAlert(alert.id)}
                    className="text-slate-400 hover:text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
          {alerts.length === 0 && (
            <div className="text-center py-8 text-slate-400">
              No alerts created yet. Create your first alert to get notified.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
