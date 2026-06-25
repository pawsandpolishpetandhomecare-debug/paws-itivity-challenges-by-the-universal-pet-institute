import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetMe } from "@/hooks/useAuth";
import { useGetMyFeed } from "@/hooks/useSocial";
import { formatRelativeTime, getActivityIcon } from "@/types";
import {
  Activity,
  Award,
  Footprints,
  Rss,
  Star,
  Trophy,
  UserPlus,
} from "lucide-react";

const activityIconMap: Record<string, React.ElementType> = {
  footprints: Footprints,
  trophy: Trophy,
  award: Award,
  "user-plus": UserPlus,
  star: Star,
  activity: Activity,
};

export default function FeedPage() {
  const { data: user } = useGetMe();
  const { data: feedData, isLoading } = useGetMyFeed(BigInt(0), BigInt(50));

  const activities = feedData?.activities || [];

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div>
        <h1 className="font-display text-2xl lg:text-3xl font-bold text-foreground flex items-center gap-2">
          <Rss className="w-7 h-7 text-primary" />
          Activity Feed
        </h1>
        <p className="text-muted-foreground mt-1">
          Stay updated with activities from people you follow
        </p>
      </div>

      {!user && (
        <Card className="bg-muted/50">
          <CardContent className="p-6 text-center">
            <Activity className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <h3 className="font-display text-lg font-semibold text-foreground">
              Sign In to View Your Feed
            </h3>
            <p className="text-muted-foreground text-sm mt-1">
              Log in with Internet Identity to see activities from people you
              follow.
            </p>
          </CardContent>
        </Card>
      )}

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <CardContent className="p-4">
                <div className="flex gap-3">
                  <Skeleton className="w-10 h-10 rounded-full shrink-0" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-full" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : activities.length === 0 ? (
        <Card className="bg-muted/50">
          <CardContent className="p-8 text-center">
            <Rss className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-display text-lg font-semibold text-foreground">
              No Activity Yet
            </h3>
            <p className="text-muted-foreground text-sm mt-1 max-w-md mx-auto">
              Follow other users to see their activities here. You can also
              start tracking your own steps and joining challenges to build your
              activity history.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {activities.map((activity, index) => {
            const Icon =
              activityIconMap[getActivityIcon(activity.type)] || Activity;

            return (
              <Card
                key={`${activity.id.toString()}-${index}`}
                data-ocid={`feed.item.${index + 1}`}
                className="hover:bg-accent/30 transition-smooth"
              >
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <Avatar className="w-10 h-10 shrink-0">
                      <AvatarImage src={activity.avatar} />
                      <AvatarFallback className="bg-primary/10 text-primary text-sm font-display">
                        {activity.username.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-sm text-foreground">
                          {activity.username}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {formatRelativeTime(activity.createdAt)}
                        </span>
                      </div>

                      <p className="text-sm text-foreground mt-1">
                        {activity.description}
                      </p>

                      {activity.metadata &&
                        Object.keys(activity.metadata).length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-2">
                            {Object.entries(activity.metadata).map(
                              ([key, value]) => (
                                <span
                                  key={key}
                                  className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground"
                                >
                                  {key}: {value}
                                </span>
                              ),
                            )}
                          </div>
                        )}
                    </div>

                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}

          {feedData?.hasMore && (
            <div className="text-center py-4">
              <p className="text-sm text-muted-foreground">
                More activities available
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
