import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useGetAllMyActivityTotals } from "@/hooks/useActivity";
import { useGetMe, useUpdateProfile } from "@/hooks/useAuth";
import { useUploadAvatar } from "@/hooks/useAvatarUpload";
import { useListMyChallenges } from "@/hooks/useChallenges";
import {
  useGetFollowerCount,
  useGetFollowers,
  useGetFollowing,
  useGetFollowingCount,
  useUnfollowUser,
} from "@/hooks/useSocial";
import { useGetTotalSteps } from "@/hooks/useSteps";
import { getRoleColor, getRoleLabel } from "@/types";
import {
  Activity,
  Calendar,
  Camera,
  Edit2,
  Footprints,
  Save,
  Trophy,
  UserMinus,
  Users,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

export default function ProfilePage() {
  const { data: user, isLoading: userLoading } = useGetMe();
  const { data: myChallenges } = useListMyChallenges();
  const { data: totalSteps } = useGetTotalSteps();
  const { data: activityTotals } = useGetAllMyActivityTotals();
  const updateProfile = useUpdateProfile();
  const {
    upload: uploadAvatar,
    isUploading: isUploadingAvatar,
    progress: uploadProgress,
  } = useUploadAvatar();

  const { data: followerCount } = useGetFollowerCount(user?.id.toText());
  const { data: followingCount } = useGetFollowingCount(user?.id.toText());
  const { data: followers } = useGetFollowers(user?.id.toText());
  const { data: following } = useGetFollowing(user?.id.toText());
  const unfollowMutation = useUnfollowUser();

  const [isEditing, setIsEditing] = useState(false);
  const [editUsername, setEditUsername] = useState("");
  const [editBio, setEditBio] = useState("");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeSocialTab, setActiveSocialTab] = useState<
    "followers" | "following"
  >("following");

  const startEditing = () => {
    if (user) {
      setEditUsername(user.profile.username);
      setEditBio(user.profile.bio);
      setAvatarUrl(user.profile.avatar || null);
      setIsEditing(true);
    }
  };

  const cancelEditing = () => {
    setIsEditing(false);
    setAvatarUrl(null);
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be under 5MB");
      return;
    }
    try {
      const url = await uploadAvatar(file);
      setAvatarUrl(url);
    } catch {
      // Error handled by hook
    }
  };

  const saveProfile = () => {
    updateProfile.mutate(
      {
        username: editUsername || null,
        bio: editBio || null,
        avatar: avatarUrl,
      },
      {
        onSuccess: () => {
          setIsEditing(false);
          setAvatarUrl(null);
        },
      },
    );
  };

  const handleUnfollow = (userId: string) => {
    unfollowMutation.mutate(userId);
  };

  if (userLoading) {
    return (
      <div className="p-4 lg:p-8 space-y-4">
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="p-4 lg:p-8">
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Avatar className="w-16 h-16 mb-4">
            <AvatarFallback className="bg-muted text-muted-foreground text-xl">
              ?
            </AvatarFallback>
          </Avatar>
          <h2 className="font-display text-xl font-semibold text-foreground">
            Not Logged In
          </h2>
          <p className="text-muted-foreground mt-1">
            Please log in with Internet Identity to view your profile.
          </p>
        </div>
      </div>
    );
  }

  const showActivityOnProfile =
    localStorage.getItem("pawsitivity-show-activity-on-profile") !== "false";

  const distinctActivityTypes = activityTotals?.length || 0;
  const completedChallenges =
    myChallenges?.filter((c) => c.status === "completed") || [];

  const socialList = activeSocialTab === "followers" ? followers : following;

  return (
    <div className="p-4 lg:p-8 space-y-6">
      {/* Profile Header */}
      <Card className="overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-primary/20 to-accent/20" />
        <CardContent className="pt-0 px-6 pb-6 -mt-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4">
            <div className="relative">
              <Avatar className="w-20 h-20 border-4 border-card">
                <AvatarImage src={avatarUrl || user.profile.avatar} />
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-display">
                  {user.profile.username.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              {isEditing && (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploadingAvatar}
                  data-ocid="profile.avatar.upload_button"
                  className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-subtle hover:opacity-90 transition-smooth disabled:opacity-50"
                  aria-label="Upload avatar"
                >
                  <Camera className="w-4 h-4" />
                </button>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
                data-ocid="profile.avatar.file_input"
              />
            </div>

            <div className="flex-1 min-w-0">
              {isEditing ? (
                <div className="space-y-2">
                  <Input
                    value={editUsername}
                    onChange={(e) => setEditUsername(e.target.value)}
                    data-ocid="profile.username.input"
                    placeholder="Username"
                    className="max-w-xs"
                  />
                  <Textarea
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value)}
                    data-ocid="profile.bio.input"
                    placeholder="Bio"
                    className="max-w-md"
                    rows={2}
                  />
                  {isUploadingAvatar && uploadProgress && (
                    <div className="w-full max-w-xs">
                      <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary transition-all duration-200"
                          style={{ width: `${uploadProgress.percentage}%` }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Uploading... {uploadProgress.percentage}%
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <h1 className="font-display text-2xl font-bold text-foreground">
                    {user.profile.username}
                  </h1>
                  <p className="text-muted-foreground text-sm mt-1">
                    {user.profile.bio || "No bio yet"}
                  </p>
                </>
              )}
            </div>

            <div className="flex gap-2">
              {isEditing ? (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={cancelEditing}
                    data-ocid="profile.cancel.button"
                  >
                    <X className="w-4 h-4 mr-1" /> Cancel
                  </Button>
                  <Button
                    size="sm"
                    onClick={saveProfile}
                    disabled={updateProfile.isPending || isUploadingAvatar}
                    data-ocid="profile.save.button"
                  >
                    <Save className="w-4 h-4 mr-1" />
                    {updateProfile.isPending ? "Saving..." : "Save"}
                  </Button>
                </>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={startEditing}
                  data-ocid="profile.edit.button"
                >
                  <Edit2 className="w-4 h-4 mr-1" /> Edit Profile
                </Button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-4">
            <Badge className={getRoleColor(user.role)}>
              {getRoleLabel(user.role)}
            </Badge>
            <span className="text-xs text-muted-foreground">
              <Calendar className="w-3 h-3 inline mr-1" />
              Joined{" "}
              {new Date(
                Number(user.profile.createdAt) / 1_000_000,
              ).toLocaleDateString()}
            </span>
            <div className="flex items-center gap-3 text-sm">
              <button
                type="button"
                onClick={() => setActiveSocialTab("followers")}
                className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-smooth"
                data-ocid="profile.followers.tab"
              >
                <Users className="w-3.5 h-3.5" />
                <span className="font-semibold text-foreground">
                  {followerCount?.toString() || "0"}
                </span>{" "}
                followers
              </button>
              <button
                type="button"
                onClick={() => setActiveSocialTab("following")}
                className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-smooth"
                data-ocid="profile.following.tab"
              >
                <Users className="w-3.5 h-3.5" />
                <span className="font-semibold text-foreground">
                  {followingCount?.toString() || "0"}
                </span>{" "}
                following
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div
        className={`grid gap-4 ${showActivityOnProfile ? "grid-cols-2 lg:grid-cols-5" : "grid-cols-2 lg:grid-cols-4"}`}
      >
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Footprints className="w-4 h-4" />
              <span className="text-xs">Total Steps</span>
            </div>
            <p className="font-display text-2xl font-bold">
              {totalSteps?.toString() || "0"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Trophy className="w-4 h-4" />
              <span className="text-xs">Challenges</span>
            </div>
            <p className="font-display text-2xl font-bold">
              {myChallenges?.length || 0}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Trophy className="w-4 h-4 text-success" />
              <span className="text-xs">Completed</span>
            </div>
            <p className="font-display text-2xl font-bold">
              {completedChallenges.length}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Footprints className="w-4 h-4" />
              <span className="text-xs">Challenges Won</span>
            </div>
            <p className="font-display text-2xl font-bold">
              {user.profile.challengesCompleted.toString()}
            </p>
          </CardContent>
        </Card>

        {showActivityOnProfile && (
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <Activity className="w-4 h-4 text-accent" />
                <span className="text-xs">Activity Types</span>
              </div>
              <p className="font-display text-2xl font-bold">
                {distinctActivityTypes}
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Activity Totals Section */}
      {showActivityOnProfile && activityTotals && activityTotals.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Activity Totals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {activityTotals.map((activity, index) => (
                <div
                  key={`${activity.activityName}-${index}`}
                  data-ocid={`profile.activity.item.${index + 1}`}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Activity className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm font-medium truncate">
                      {activity.activityName}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground shrink-0">
                    <span className="font-semibold text-foreground">
                      {activity.totalMetricValue.toString()}
                    </span>
                    <span className="text-xs">{activity.metricType}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Social Section - Followers / Following */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <CardTitle className="text-base">Social</CardTitle>
            <div className="flex gap-1" data-ocid="profile.social.tab">
              <Button
                type="button"
                variant={
                  activeSocialTab === "following" ? "default" : "outline"
                }
                size="sm"
                onClick={() => setActiveSocialTab("following")}
                data-ocid="profile.social.following.button"
              >
                Following ({followingCount?.toString() || "0"})
              </Button>
              <Button
                type="button"
                variant={
                  activeSocialTab === "followers" ? "default" : "outline"
                }
                size="sm"
                onClick={() => setActiveSocialTab("followers")}
                data-ocid="profile.social.followers.button"
              >
                Followers ({followerCount?.toString() || "0"})
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {socialList && socialList.length > 0 ? (
            <div className="space-y-2">
              {socialList.map((entry, index) => {
                const isFollowingTab = activeSocialTab === "following";
                const otherUserId = isFollowingTab
                  ? entry.followingId.toText()
                  : entry.followerId.toText();

                return (
                  <div
                    key={otherUserId}
                    data-ocid={`profile.social.item.${index + 1}`}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar className="w-9 h-9 shrink-0">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs font-display">
                          {otherUserId.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium truncate font-mono text-xs">
                        {otherUserId.slice(0, 12)}...
                      </span>
                    </div>
                    {isFollowingTab && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-7 text-xs gap-1"
                        onClick={() => handleUnfollow(otherUserId)}
                        disabled={unfollowMutation.isPending}
                        data-ocid={`profile.social.unfollow.${index + 1}.button`}
                      >
                        <UserMinus className="w-3 h-3" />
                        Unfollow
                      </Button>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Users className="w-10 h-10 text-muted-foreground mb-3" />
              <p className="text-sm text-muted-foreground">
                {activeSocialTab === "following"
                  ? "You are not following anyone yet. Find users to follow from the community!"
                  : "No followers yet. Share your profile to gain followers!"}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* My Challenges */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">My Challenges</CardTitle>
        </CardHeader>
        <CardContent>
          {myChallenges && myChallenges.length > 0 ? (
            <div className="space-y-2">
              {myChallenges.map((challenge, index) => (
                <div
                  key={`${challenge.challengeId.toString()}-${index}`}
                  data-ocid={`profile.challenge.item.${index + 1}`}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div>
                    <p className="text-sm font-medium">
                      Challenge #{challenge.challengeId.toString()}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {challenge.currentSteps.toString()} steps
                    </p>
                  </div>
                  <Badge variant="outline" className="text-xs capitalize">
                    {challenge.status}
                  </Badge>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-4">
              You haven&apos;t joined any challenges yet.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
