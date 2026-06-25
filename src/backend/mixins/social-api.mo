import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Types "../types/social";
import AuthTypes "../types/auth";
import SocialLib "../lib/social";

mixin (
  follows : Map.Map<(Principal, Principal), Types.FollowEntry>,
  activities : List.List<Types.Activity>,
  nextActivityId : { var value : Nat },
  users : Map.Map<Principal, AuthTypes.User>,
) {
  public shared ({ caller }) func followUser(userId : Principal) : async Types.FollowEntry {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot follow");
    if (caller == userId) Runtime.trap("Cannot follow yourself");
    let _callerUser = switch (users.get(caller)) {
      case (?u) u;
      case null Runtime.trap("User not found");
    };
    let _targetUser = switch (users.get(userId)) {
      case (?u) u;
      case null Runtime.trap("Target user not found");
    };
    if (SocialLib.isFollowing(follows, caller, userId)) Runtime.trap("Already following this user");
    let now = Time.now() |> Int.toNat(_);
    SocialLib.followUser(follows, caller, userId, now);
  };

  public shared ({ caller }) func unfollowUser(userId : Principal) : async Bool {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot unfollow");
    SocialLib.unfollowUser(follows, caller, userId);
  };

  public query ({ caller }) func isFollowing(userId : Principal) : async Bool {
    SocialLib.isFollowing(follows, caller, userId);
  };

  public query func getFollowerCount(userId : Principal) : async Nat {
    SocialLib.getFollowerCount(follows, userId);
  };

  public query func getFollowingCount(userId : Principal) : async Nat {
    SocialLib.getFollowingCount(follows, userId);
  };

  public query func getFollowers(userId : Principal) : async [Principal] {
    SocialLib.getFollowers(follows, userId);
  };

  public query func getFollowing(userId : Principal) : async [Principal] {
    SocialLib.getFollowing(follows, userId);
  };

  public query ({ caller }) func getMyFeed(offset : Nat, limit : Nat) : async Types.FeedResult {
    SocialLib.getFeedForUser(activities, follows, caller, offset, limit);
  };

  public query func getUserFeed(userId : Principal, offset : Nat, limit : Nat) : async Types.FeedResult {
    SocialLib.getUserActivities(activities, userId, offset, limit);
  };

  public shared ({ caller }) func recordActivity(
    username : Text,
    avatar : ?Text,
    activityType : Types.ActivityType,
  ) : async Types.Activity {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot record activity");
    let _user = switch (users.get(caller)) {
      case (?u) u;
      case null Runtime.trap("User not found");
    };
    let id = nextActivityId.value;
    nextActivityId.value += 1;
    let now = Time.now() |> Int.toNat(_);
    let activity = SocialLib.createActivity(id, caller, username, avatar, activityType, now);
    SocialLib.addActivity(activities, activity);
    activity;
  };
};
