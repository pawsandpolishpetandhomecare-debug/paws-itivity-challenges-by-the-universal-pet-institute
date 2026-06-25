import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth, useGetMe } from "@/hooks/useAuth";
import { useListChallenges } from "@/hooks/useChallenges";
import { useGetTotalSteps } from "@/hooks/useSteps";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Footprints,
  LogIn,
  MessageCircle,
  Trophy,
} from "lucide-react";

export default function HomePage() {
  const { data: user } = useGetMe();
  const { login, isAuthenticated } = useAuth();
  const { data: challenges } = useListChallenges();
  const { data: totalSteps } = useGetTotalSteps();

  const activeChallenges =
    challenges?.filter((c) => c.status === "active") || [];

  const isGuest = !isAuthenticated;

  return (
    <div className="p-4 lg:p-8 space-y-6">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-border p-6 lg:p-8">
        <div className="relative z-10">
          <h1 className="font-display text-2xl lg:text-4xl font-bold text-foreground mb-2">
            {user
              ? `Welcome back, ${user.profile.username}!`
              : "Welcome to Paws-itivity Challenges"}
          </h1>
          <p className="text-muted-foreground max-w-lg">
            {user
              ? "Track your steps, join fitness challenges, and connect with a community of active people."
              : "Join the challenge! Track your steps, compete with friends, and stay active with your dog."}
          </p>
          {isGuest ? (
            <div className="mt-4 flex flex-col sm:flex-row gap-3">
              <Button
                onClick={login}
                data-ocid="home.join_challenge.button"
                size="lg"
                className="shadow-glow"
              >
                <LogIn className="w-4 h-4 mr-2" />
                Join the Challenge
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/challenges" data-ocid="home.explore_challenges.link">
                  Explore Challenges <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          ) : (
            <div className="mt-4">
              <Button asChild>
                <Link to="/challenges" data-ocid="home.get_started.button">
                  Get Started <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Footprints className="w-4 h-4 text-primary" />
              Total Steps
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-display text-3xl font-bold text-foreground">
              {totalSteps?.toString() || "0"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Trophy className="w-4 h-4 text-accent" />
              Active Challenges
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-display text-3xl font-bold text-foreground">
              {activeChallenges.length}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <MessageCircle className="w-4 h-4 text-secondary" />
              Community
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-display text-3xl font-bold text-foreground">
              Live Chat
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Join the conversation
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Featured Challenges */}
      {activeChallenges.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl font-semibold text-foreground">
              Featured Challenges
            </h2>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/challenges" data-ocid="home.view_all_challenges.link">
                View All
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeChallenges.slice(0, 3).map((challenge, index) => (
              <Card
                key={challenge.id.toString()}
                data-ocid={`home.challenge.item.${index + 1}`}
                className="hover:shadow-elevated transition-smooth cursor-pointer"
              >
                <CardHeader>
                  <CardTitle className="text-base">{challenge.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {challenge.description}
                  </p>
                  <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Footprints className="w-3 h-3" />
                      {challenge.stepGoal.toString()} steps
                    </span>
                    <span>{challenge.durationDays.toString()} days</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
