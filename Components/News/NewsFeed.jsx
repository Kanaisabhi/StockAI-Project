import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ExternalLink,
  TrendingUp,
  TrendingDown,
  Minus,
  Tag,
  Building2,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";

export default function NewsFeed({ news, isLoading }) {
  if (isLoading) {
    return (
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white">News Feed</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-32 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white">Latest Financial News</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {news.map((article) => {
            const sentimentIcon =
              article.sentiment_score > 0.2
                ? TrendingUp
                : article.sentiment_score < -0.2
                  ? TrendingDown
                  : Minus;
            const sentimentColor =
              article.sentiment_score > 0.2
                ? "text-emerald-400"
                : article.sentiment_score < -0.2
                  ? "text-red-400"
                  : "text-slate-400";
            const SentimentIcon = sentimentIcon;

            return (
              <div
                key={article.id}
                className="p-4 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-slate-600 transition-all duration-200"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge
                        variant="outline"
                        className="text-xs border-cyan-500/50 text-cyan-400"
                      >
                        {article.stock_symbol}
                      </Badge>
                      <Badge
                        className={`${
                          article.sentiment_label === "positive"
                            ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                            : article.sentiment_label === "negative"
                              ? "bg-red-500/20 text-red-400 border-red-500/30"
                              : "bg-slate-500/20 text-slate-400 border-slate-500/30"
                        } border`}
                      >
                        <SentimentIcon className="w-3 h-3 mr-1" />
                        {article.sentiment_label}
                      </Badge>
                    </div>
                    <h3 className="font-semibold text-white mb-2 leading-snug">
                      {article.headline}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
                      <span>{article.source}</span>
                      <span>•</span>
                      <span>
                        {format(
                          new Date(article.published_date),
                          "MMM dd, yyyy",
                        )}
                      </span>
                    </div>

                    {article.keywords && article.keywords.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {article.keywords.slice(0, 5).map((keyword, i) => (
                          <Badge
                            key={i}
                            variant="outline"
                            className="text-xs border-slate-600 text-slate-400"
                          >
                            <Tag className="w-3 h-3 mr-1" />
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                    )}

                    {article.entities && (
                      <div className="space-y-2">
                        {article.entities.companies &&
                          article.entities.companies.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {article.entities.companies.map((company, i) => (
                                <Badge
                                  key={i}
                                  className="text-xs bg-blue-500/20 text-blue-400 border border-blue-500/30"
                                >
                                  <Building2 className="w-3 h-3 mr-1" />
                                  {company}
                                </Badge>
                              ))}
                            </div>
                          )}
                      </div>
                    )}
                  </div>
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
            );
          })}
          {news.length === 0 && (
            <div className="text-center py-8 text-slate-400">
              No news analyzed yet. Use the analyzer above to fetch news.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
