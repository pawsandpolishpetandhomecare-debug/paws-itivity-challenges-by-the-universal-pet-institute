import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useListActiveCategories } from "@/hooks/useCategories";
import { useListChallenges } from "@/hooks/useChallenges";
import { getRewardLabel, getStatusColor } from "@/types";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Footprints, Layers, Trophy } from "lucide-react";
import { useState } from "react";

export default function ChallengesPage() {
  const { data: challenges, isLoading } = useListChallenges();
  const { data: categories } = useListActiveCategories();
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [selectedCategory, setSelectedCategory] = useState<bigint | null>(null);

  const filteredChallenges =
    challenges?.filter((c) => {
      let matches = true;
      if (filter !== "all") {
        matches = c.status === filter;
      }
      if (selectedCategory !== null && c.categoryId !== undefined) {
        matches = matches && c.categoryId === selectedCategory;
      } else if (selectedCategory !== null) {
        matches = false;
      }
      return matches;
    }) || [];

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl lg:text-3xl font-bold text-foreground">
            Challenges
          </h1>
          <p className="text-muted-foreground mt-1">
            Join fitness challenges and earn rewards
          </p>
        </div>
      </div>

      {/* Category Filter Pills */}
      {categories && categories.length > 0 && (
        <div
          className="flex flex-wrap gap-2"
          data-ocid="challenges.category.tab"
        >
          <Button
            type="button"
            variant={selectedCategory === null ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(null)}
            data-ocid="challenges.category.all.button"
            className="gap-1"
          >
            <Layers className="w-3.5 h-3.5" />
            All
          </Button>
          {categories.map((cat, index) => (
            <Button
              key={cat.id.toString()}
              type="button"
              variant={selectedCategory === cat.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(cat.id)}
              data-ocid={`challenges.category.${index + 1}.button`}
              style={
                selectedCategory !== cat.id && cat.color
                  ? { borderColor: cat.color, color: cat.color }
                  : undefined
              }
            >
              {cat.name}
            </Button>
          ))}
        </div>
      )}

      {/* Status Filter Tabs */}
      <div className="flex gap-2" data-ocid="challenges.filter.tab">
        {(["all", "active", "completed"] as const).map((f) => (
          <Button
            key={f}
            type="button"
            variant={filter === f ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(f)}
            data-ocid={`challenges.filter.${f}.button`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </Button>
        ))}
      </div>

      {/* Challenges Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-48 w-full" />
          ))}
        </div>
      ) : filteredChallenges.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Trophy className="w-12 h-12 text-muted-foreground mb-4" />
          <h3 className="font-display text-lg font-semibold text-foreground">
            No challenges found
          </h3>
          <p className="text-muted-foreground mt-1">
            {filter === "all" && selectedCategory === null
              ? "Check back later for new challenges"
              : "No challenges match your filters"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredChallenges.map((challenge, index) => (
            <Link
              key={challenge.id.toString()}
              to="/challenges/$challengeId"
              params={{ challengeId: challenge.id.toString() }}
              data-ocid={`challenges.item.${index + 1}`}
            >
              <Card className="h-full hover:shadow-elevated transition-smooth cursor-pointer group">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-base group-hover:text-primary transition-smooth">
                      {challenge.title}
                    </CardTitle>
                    <Badge
                      variant="secondary"
                      className={getStatusColor(challenge.status)}
                    >
                      {challenge.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {challenge.description}
                  </p>

                  <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Footprints className="w-3 h-3" />
                      {challenge.stepGoal.toString()} steps
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {challenge.durationDays.toString()} days
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <Badge variant="outline" className="text-xs">
                      {getRewardLabel(challenge.reward)}
                    </Badge>
                    <span className="flex items-center gap-1 text-xs text-primary font-medium">
                      Join <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>

                  {challenge.priceUSD !== undefined &&
                    challenge.priceUSD > 0 && (
                      <p className="text-xs text-muted-foreground">
                        Entry fee: ${challenge.priceUSD.toFixed(2)}
                      </p>
                    )}
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
