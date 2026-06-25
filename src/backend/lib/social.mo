import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Order "mo:core/Order";
import Set "mo:core/Set";
import Types "../types/social";
import AuthTypes "../types/auth";

module {
  public type Activity = Types.Activity;
  public type ActivityType = Types.ActivityType;
  public type FollowEntry = Types.FollowEntry;
  public type UserSocialStats = Types.UserSocialStats;
  public type FeedResult = Types.FeedResult;
  public type ActivityId = Types.ActivityId;

  public func compareFollowKey((a1, a2) : (Principal, Principal), (b1, b2) : (Principal, Principal)) : Order.Order {
    let c1 = Principal.compare(a1, b1);
    if (c1 != #equal) return c1;
    Principal.compare(a2, b2);
  };

  public func followUser(
    follows : Map.Map<(Principal, Principal), FollowEntry>,
    followerId : Principal,
    followingId : Principal,
    createdAt : Nat,
  ) : FollowEntry {
    let entry : FollowEntry = {
      followerId;
      followingId;
      createdAt;
    };
    follows.add(compareFollowKey, (followerId, followingId), entry);
    entry;
  };

  public func unfollowUser(
    follows : Map.Map<(Principal, Principal), FollowEntry>,
    followerId : Principal,
    followingId : Principal,
  ) : Bool {
    switch (follows.get(compareFollowKey, (followerId, followingId))) {
      case (?_) {
        follows.remove(compareFollowKey, (followerId, followingId));
        true;
      };
      case null false;
    };
  };

  public func isFollowing(
    follows : Map.Map<(Principal, Principal), FollowEntry>,
    followerId : Principal,
    followingId : Principal,
  ) : Bool {
    follows.get(compareFollowKey, (followerId, followingId)) != null;
  };

  public func getFollowerCount(
    follows : Map.Map<(Principal, Principal), FollowEntry>,
    userId : Principal,
  ) : Nat {
    follows.entries().foldLeft<((Principal, Principal), FollowEntry), Nat>(
      0,
      func(acc, (_, entry)) {
        if (entry.followingId == userId) acc + 1 else acc;
      }
    );
  };

  public func getFollowingCount(
    follows : Map.Map<(Principal, Principal), FollowEntry>,
    userId : Principal,
  ) : Nat {
    follows.entries().foldLeft<((Principal, Principal), FollowEntry), Nat>(
      0,
      func(acc, (_, entry)) {
        if (entry.followerId == userId) acc + 1 else acc;
      }
    );
  };

  public func getFollowers(
    follows : Map.Map<(Principal, Principal), FollowEntry>,
    userId : Principal,
  ) : [Principal] {
    follows.entries().filterMap<((Principal, Principal), FollowEntry), Principal>(
      func((_, entry)) {
        if (entry.followingId == userId) ?entry.followerId else null;
      }
    ).toArray();
  };

  public func getFollowing(
    follows : Map.Map<(Principal, Principal), FollowEntry>,
    userId : Principal,
  ) : [Principal] {
    follows.entries().filterMap<((Principal, Principal), FollowEntry), Principal>(
      func((_, entry)) {
        if (entry.followerId == userId) ?entry.followingId else null;
      }
    ).toArray();
  };

  public func createActivity(
    id : ActivityId,
    userId : Principal,
    username : Text,
    avatar : ?Text,
    activityType : ActivityType,
    createdAt : Nat,
  ) : Activity {
    {
      id;
      userId;
      username;
      avatar;
      activityType;
      createdAt;
    };
  };

  public func addActivity(
    activities : List.List<Activity>,
    activity : Activity,
  ) : () {
    activities.add(activity);
  };

  public func getFeedForUser(
    activities : List.List<Activity>,
    follows : Map.Map<(Principal, Principal), FollowEntry>,
    userId : Principal,
    offset : Nat,
    limit : Nat,
  ) : FeedResult {
    let following = getFollowing(follows, userId);
    let followingSet = Set.fromArray(following, );

    let filtered = activities.filterMap<Activity, Activity>(
      func(activity) {
        if (followingSet.contains(activity.userId) or activity.userId == userId) ?activity else null;
      }
    );

    let total = filtered.size();
    let start = if (offset > total) total else offset;
    let end = if (start + limit > total) total else start + limit;

    let slice = List.empty<Activity>();
    var i = start;
    while (i < end) {
      slice.add(filtered.at(i));
      i += 1;
    };

    {
      activities = slice.toArray();
      hasMore = end < total;
    };
  };

  public func getUserActivities(
    activities : List.List<Activity>,
    userId : Principal,
    offset : Nat,
    limit : Nat,
  ) : FeedResult {
    let filtered = activities.filterMap<Activity, Activity>(
      func(activity) {
        if (activity.userId == userId) ?activity else null;
      }
    );

    let total = filtered.size();
    let start = if (offset > total) total else offset;
    let end = if (start + limit > total) total else start + limit;

    let slice = List.empty<Activity>();
    var i = start;
    while (i < end) {
      slice.add(filtered.at(i));
      i += 1;
    };

    {
      activities = slice.toArray();
      hasMore = end < total;
    };
  };
};
