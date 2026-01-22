import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Newspaper, Loader2 } from "lucide-react";
import NewsFeed from "../components/news/NewsFeed";
import SentimentHeatmap from "../components/news/SentimentHeatmap";
import GenerateNews from "../components/news/GenerateNews";

export default function News() {
  const { data: news, isLoading } = useQuery({
    queryKey: ["news"],
    queryFn: () => base44.entities.NewsSentiment.list("-published_date", 50),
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
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <Newspaper className="w-8 h-8 text-cyan-400" />
            News & Sentiment Analysis
          </h1>
          <p className="text-slate-400">
            NLP-powered insights from financial news
          </p>
        </div>

        <GenerateNews stocks={stocks} />

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <NewsFeed news={news} isLoading={isLoading} />
          </div>

          <div>
            <SentimentHeatmap news={news} stocks={stocks} />
          </div>
        </div>
      </div>
    </div>
  );
}
