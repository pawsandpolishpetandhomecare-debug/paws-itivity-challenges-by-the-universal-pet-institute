import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetMe } from "@/hooks/useAuth";
import {
  useGetChallengeWithParticipants,
  useJoinChallenge,
} from "@/hooks/useChallenges";
import {
  useGetLeaderboard,
  useGetLeaderboardTop3,
} from "@/hooks/useLeaderboard";
import { getRewardLabel, getStatusColor } from "@/types";
import { useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Award,
  Clock,
  Crown,
  Footprints,
  Medal,
  Trophy,
  Users,
} from "lucide-react";

export default function ChallengeDetailPage() {
  const { challengeId } = useParams({ from: "/challenges/$challengeId" });
  const id = BigInt(challengeId);

  const { data: user } = useGetMe();
  const { data: challengeData, isLoading } =
    useGetChallengeWithParticipants(id);
  const joinMutation = useJoinChallenge();
  const { data: leaderboard } = useGetLeaderboard(id);
  const { data: top3 } = useGetLeaderboardTop3(id);

  const challenge = challengeData?.challenge;
  const participants = challengeData?.participants || [];
  const isParticipant =
    user && participants.some((p) => p.userId.toText() === user.id.toText());

  const handleJoin = () => {
    joinMutation.mutate(id);
  };

  if (isLoading) {
    return (
      <div className="p-4 lg:p-8 space-y-4">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-96" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  if (!challenge) {
    return (
      <div className="p-4 lg:p-8">
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Trophy className="w-12 h-12 text-muted-foreground mb-4" />
          <h2 className="font-display text-xl font-semibold text-foreground">
            Challenge not found
          </h2>
          <p className="text-muted-foreground mt-1">
            The challenge you are looking for does not exist.
          </p>
          <Button className="mt-4" asChild>
            <a href="/challenges">Back to Challenges</a>
          </Button>
        </div>
      </div>
    );
  }

  const rankStyles = [
    {
      bg: "bg-primary/10",
      border: "border-primary/30",
      text: "text-primary",
      icon: Crown,
    },
    {
      bg: "bg-muted/50",
      border: "border-muted-foreground/30",
      text: "text-muted-foreground",
      icon: Medal,
    },
    {
      bg: "bg-accent/10",
      border: "border-accent/30",
      text: "text-accent-foreground",
      icon: Award,
    },
  ];

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <Button variant="ghost" size="sm" asChild className="mb-2">
        <a href="/challenges" data-ocid="challenge.back.link">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back
        </a>
      </Button>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Challenge Info */}
        <div className="flex-1 space-y-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="font-display text-2xl lg:text-3xl font-bold text-foreground">
                {challenge.title}
              </h1>
              <Badge className={getStatusColor(challenge.status)}>
                {challenge.status}
              </Badge>
            </div>
            <p className="text-muted-foreground">{challenge.description}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Footprints className="w-4 h-4" />
                  <span className="text-xs">Step Goal</span>
                </div>
                <p className="font-display text-xl font-bold">
                  {challenge.stepGoal.toString()}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs">Duration</span>
                </div>
                <p className="font-display text-xl font-bold">
                  {challenge.durationDays.toString()}d
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Trophy className="w-4 h-4" />
                  <span className="text-xs">Reward</span>
                </div>
                <p className="font-display text-lg font-bold">
                  {getRewardLabel(challenge.reward)}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Users className="w-4 h-4" />
                  <span className="text-xs">Participants</span>
                </div>
                <p className="font-display text-xl font-bold">
                  {participants.length}
                </p>
              </CardContent>
            </Card>
          </div>

          {challenge.status === "active" && user && !isParticipant && (
            <Button
              onClick={handleJoin}
              disabled={joinMutation.isPending}
              data-ocid="challenge.join.button"
              className="w-full sm:w-auto"
            >
              {joinMutation.isPending ? "Joining..." : "Join Challenge"}
            </Button>
          )}

          {isParticipant && (
            <Badge
              variant="outline"
              className="bg-success/10 text-success border-success/20"
            >
              You have joined this challenge
            </Badge>
          )}

          {/* Leaderboard Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Trophy className="w-4 h-4 text-primary" />
                Leaderboard
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Top 3 Podium */}
              {top3 && top3.length > 0 && (
                <div className="flex items-end justify-center gap-3 pb-4">
                  {top3.map((entry, index) => {
                    const style = rankStyles[index] || rankStyles[2];
                    const Icon = style.icon;
                    const heights = ["h-24", "h-32", "h-20"];
                    const order = index === 0 ? 1 : index === 1 ? 0 : 2;
                    return (
                      <div
                        key={entry.userId.toText()}
                        className={`flex flex-col items-center gap-2 ${order === 1 ? "order-2" : order === 0 ? "order-1" : "order-3"}`}
                      >
                        <div
                          className={`w-10 h-10 rounded-full ${style.bg} border ${style.border} flex items-center justify-center`}
                        >
                          <Icon className={`w-5 h-5 ${style.text}`} />
                        </div>
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={entry.avatar} />
                          <AvatarFallback
                            className={`text-xs ${style.bg} ${style.text}`}
                          >
                            {entry.username.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <span className={`text-xs font-semibold ${style.text}`}>
                          {entry.username}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {entry.score.toString()}
                        </span>
                        <div
                          className={`w-16 ${heights[order]} rounded-t-lg ${style.bg} border-t ${style.border} flex items-center justify-center`}
                        >
                          <span
                            className={`font-display font-bold ${style.text}`}
                          >
                            #{entry.rank.toString()}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Full Leaderboard */}
              {leaderboard && leaderboard.length > 0 ? (
                <div className="space-y-1">
                  {leaderboard.map((entry, index) => {
                    const isTop3 = entry.rank <= 3;
                    return (
                      <div
                        key={entry.userId.toText()}
                        data-ocid={`challenge.leaderboard.item.${index + 1}`}
                        className={`flex items-center gap-3 p-2.5 rounded-lg ${
                          isTop3 ? "bg-muted/50" : "hover:bg-muted/30"
                        } transition-smooth`}
                      >
                        <span
                          className={`w-6 text-center font-display font-bold text-sm ${
                            entry.rank === 1
                              ? "text-primary"
                              : entry.rank === 2
                                ? "text-muted-foreground"
                                : entry.rank === 3
                                  ? "text-accent-foreground"
                                  : "text-muted-foreground"
                          }`}
                        >
                          {entry.rank.toString()}
                        </span>
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={entry.avatar} />
                          <AvatarFallback className="text-[10px] bg-primary/10 text-primary">
                            {entry.username.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <span className="flex-1 text-sm font-medium truncate">
                          {entry.username}
                        </span>
                        <span className="text-sm font-display font-bold text-foreground">
                          {entry.score.toString()}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No leaderboard data yet. Start stepping to rank up!
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Participants List */}
        <Card className="lg:w-80">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Users className="w-4 h-4" />
              Participants
            </CardTitle>
          </CardHeader>
          <CardContent>
            {participants.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                No participants yet. Be the first to join!
              </p>
            ) : (
              <div className="space-y-2">
                {participants.map((participant, index) => (
                  <div
                    key={`${participant.userId.toText()}-${index}`}
                    data-ocid={`challenge.participant.item.${index + 1}`}
                    className="flex items-center justify-between p-2 rounded-lg bg-muted/50"
                  >
                    <span className="text-sm font-medium">
                      {participant.userId.toText().slice(0, 8)}...
                    </span>
                    <Badge variant="outline" className="text-xs">
                      {participant.currentSteps.toString()} steps
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
