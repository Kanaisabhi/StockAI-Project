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
import { Loader2, Newspaper } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

export default function GenerateNews({ stocks }) {
  const [selectedStock, setSelectedStock] = useState("");
  const [loading, setLoading] = useState(false);
  const queryClient = useQueryClient();

  const handleGenerate = async () => {
    if (!selectedStock) return;

    setLoading(true);
    try {
      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `Find and analyze the latest 5 financial news headlines about ${selectedStock}. For each headline, perform NLP sentiment analysis (score from -1 to 1), extract keywords, and identify named entities (companies, sectors, financial terms). Include source and URL.`,
        add_context_from_internet: true,
        response_json_schema: {
          type: "object",
          properties: {
            articles: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  headline: { type: "string" },
                  source: { type: "string" },
                  url: { type: "string" },
                  sentiment_score: { type: "number" },
                  sentiment_label: { type: "string" },
                  keywords: {
                    type: "array",
                    items: { type: "string" },
                  },
                  entities: {
                    type: "object",
                    properties: {
                      companies: { type: "array", items: { type: "string" } },
                      sectors: { type: "array", items: { type: "string" } },
                      financial_terms: {
                        type: "array",
                        items: { type: "string" },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      });

      for (const article of result.articles) {
        await base44.entities.NewsSentiment.create({
          stock_symbol: selectedStock,
          headline: article.headline,
          source: article.source,
          url: article.url,
          published_date: new Date().toISOString(),
          sentiment_score: article.sentiment_score,
          sentiment_label: article.sentiment_label,
          keywords: article.keywords,
          entities: article.entities,
        });
      }

      queryClient.invalidateQueries(["news"]);
      toast.success(
        `Analyzed ${result.articles.length} articles for ${selectedStock}`,
      );
      setSelectedStock("");
    } catch (error) {
      toast.error("Failed to fetch news");
    }
    setLoading(false);
  };

  return (
    <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Newspaper className="w-5 h-5 text-cyan-400" />
          Analyze Latest News
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-3">
          <Select value={selectedStock} onValueChange={setSelectedStock}>
            <SelectTrigger className="bg-slate-800/50 border-slate-700 text-white">
              <SelectValue placeholder="Select stock for news analysis" />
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
            className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Analyze"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
