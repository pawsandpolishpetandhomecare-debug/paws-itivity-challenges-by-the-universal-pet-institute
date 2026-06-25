import Principal "mo:core/Principal";

module {
  public type ActivityId = Nat;

  public type ActivityType = {
    #stepsAdded : { steps : Nat; dateKey : Nat };
    #challengeJoined : { challengeId : Nat; challengeTitle : Text };
    #challengeCompleted : { challengeId : Nat; challengeTitle : Text };
    #achievementEarned : { achievementName : Text };
  };

  public type Activity = {
    id : ActivityId;
    userId : Principal;
    username : Text;
    avatar : ?Text;
    activityType : ActivityType;
    createdAt : Nat;
  };

  public type FollowEntry = {
    followerId : Principal;
    followingId : Principal;
    createdAt : Nat;
  };

  public type UserSocialStats = {
    userId : Principal;
    followerCount : Nat;
    followingCount : Nat;
  };

  public type FeedResult = {
    activities : [Activity];
    hasMore : Bool;
  };
};
