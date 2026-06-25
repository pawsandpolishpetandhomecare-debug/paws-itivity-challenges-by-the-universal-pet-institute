import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";

module {
  type OldChallenge = {
    id : Nat;
    title : Text;
    description : Text;
    stepGoal : Nat;
    durationDays : Nat;
    reward : { #certificate; #badge; #points : Nat };
    priceUSD : ?Float;
    createdBy : Principal;
    createdAt : Nat;
    status : { #active; #completed; #cancelled };
    categoryId : ?Nat;
  };

  type NewChallenge = {
    id : Nat;
    title : Text;
    description : Text;
    stepGoal : Nat;
    durationDays : Nat;
    reward : { #certificate; #badge; #points : Nat };
    priceUSD : ?Float;
    createdBy : Principal;
    createdAt : Nat;
    status : { #active; #completed; #cancelled };
    categoryId : ?Nat;
  };

  type OldActor = {
    users : Map.Map<Principal, {
      id : Principal;
      role : { #user; #admin; #super_admin };
      profile : {
        id : Principal;
        username : Text;
        bio : Text;
        avatar : ?Text;
        totalSteps : Nat;
        challengesCompleted : Nat;
        createdAt : Nat;
      };
    }>;
    challenges : Map.Map<Nat, OldChallenge>;
    participants : Map.Map<(Principal, Nat), {
      userId : Principal;
      challengeId : Nat;
      currentSteps : Nat;
      status : { #joined; #inProgress; #completed };
      joinedAt : Nat;
      completedAt : ?Nat;
    }>;
    nextChallengeId : { var value : Nat };
    stepsMap : Map.Map<(Principal, Nat), {
      userId : Principal;
      dateKey : Nat;
      steps : Nat;
      recordedAt : Nat;
    }>;
    messages : List.List<{
      id : Nat;
      senderId : Principal;
      senderUsername : Text;
      senderAvatar : ?Text;
      content : Text;
      createdAt : Nat;
    }>;
    nextMessageId : { var value : Nat };
    payments : Map.Map<Nat, {
      id : Nat;
      userId : Principal;
      challengeId : Nat;
      amountUSD : Float;
      status : { #pending; #completed; #failed; #refunded };
      stripeSessionId : ?Text;
      createdAt : Nat;
      completedAt : ?Nat;
    }>;
    nextPaymentId : { var value : Nat };
    categories : Map.Map<Nat, {
      id : Nat;
      name : Text;
      description : Text;
      color : Text;
      icon : Text;
      sortOrder : Nat;
      isActive : Bool;
      createdAt : Nat;
    }>;
    nextCategoryId : { var value : Nat };
    follows : Map.Map<(Principal, Principal), {
      followerId : Principal;
      followingId : Principal;
      createdAt : Nat;
    }>;
    activities : List.List<{
      id : Nat;
      userId : Principal;
      username : Text;
      avatar : ?Text;
      activityType : {
        #stepsAdded : { steps : Nat; dateKey : Nat };
        #challengeJoined : { challengeId : Nat; challengeTitle : Text };
        #challengeCompleted : { challengeId : Nat; challengeTitle : Text };
        #achievementEarned : { achievementName : Text };
      };
      createdAt : Nat;
    }>;
    nextActivityId : { var value : Nat };
    notifications : Map.Map<Nat, {
      id : Nat;
      userId : Principal;
      notificationType : {
        #challengeJoined;
        #challengeCompleted;
        #milestoneReached;
        #newFollower;
        #mentionInChat;
      };
      title : Text;
      message : Text;
      createdAt : Nat;
      read : Bool;
    }>;
    nextNotificationId : { var value : Nat };
    emailPreferences : Map.Map<Principal, {
      challengeInvitation : Bool;
      challengeCompletion : Bool;
      milestoneReached : Bool;
      newFollower : Bool;
    }>;
  };

  type NewActor = {
    users : Map.Map<Principal, {
      id : Principal;
      role : { #user; #admin; #super_admin };
      profile : {
        id : Principal;
        username : Text;
        bio : Text;
        avatar : ?Text;
        totalSteps : Nat;
        challengesCompleted : Nat;
        createdAt : Nat;
      };
    }>;
    challenges : Map.Map<Nat, NewChallenge>;
    participants : Map.Map<(Principal, Nat), {
      userId : Principal;
      challengeId : Nat;
      currentSteps : Nat;
      status : { #joined; #inProgress; #completed };
      joinedAt : Nat;
      completedAt : ?Nat;
    }>;
    nextChallengeId : { var value : Nat };
    stepsMap : Map.Map<(Principal, Nat), {
      userId : Principal;
      dateKey : Nat;
      steps : Nat;
      recordedAt : Nat;
    }>;
    messages : List.List<{
      id : Nat;
      senderId : Principal;
      senderUsername : Text;
      senderAvatar : ?Text;
      content : Text;
      createdAt : Nat;
    }>;
    nextMessageId : { var value : Nat };
    payments : Map.Map<Nat, {
      id : Nat;
      userId : Principal;
      challengeId : Nat;
      amountUSD : Float;
      status : { #pending; #completed; #failed; #refunded };
      stripeSessionId : ?Text;
      createdAt : Nat;
      completedAt : ?Nat;
    }>;
    nextPaymentId : { var value : Nat };
    categories : Map.Map<Nat, {
      id : Nat;
      name : Text;
      description : Text;
      color : Text;
      icon : Text;
      sortOrder : Nat;
      isActive : Bool;
      createdAt : Nat;
    }>;
    nextCategoryId : { var value : Nat };
    follows : Map.Map<(Principal, Principal), {
      followerId : Principal;
      followingId : Principal;
      createdAt : Nat;
    }>;
    activities : List.List<{
      id : Nat;
      userId : Principal;
      username : Text;
      avatar : ?Text;
      activityType : {
        #stepsAdded : { steps : Nat; dateKey : Nat };
        #challengeJoined : { challengeId : Nat; challengeTitle : Text };
        #challengeCompleted : { challengeId : Nat; challengeTitle : Text };
        #achievementEarned : { achievementName : Text };
      };
      createdAt : Nat;
    }>;
    nextActivityId : { var value : Nat };
    notifications : Map.Map<Nat, {
      id : Nat;
      userId : Principal;
      notificationType : {
        #challengeJoined;
        #challengeCompleted;
        #milestoneReached;
        #newFollower;
        #mentionInChat;
      };
      title : Text;
      message : Text;
      createdAt : Nat;
      read : Bool;
    }>;
    nextNotificationId : { var value : Nat };
    emailPreferences : Map.Map<Principal, {
      challengeInvitation : Bool;
      challengeCompletion : Bool;
      milestoneReached : Bool;
      newFollower : Bool;
    }>;
    activityMap : Map.Map<(Principal, Nat), {
      userId : Principal;
      activityName : Text;
      metricType : { #minutes; #miles; #reps; #calories };
      metricValue : Nat;
      dateKey : Nat;
      recordedAt : Nat;
    }>;
    userActivityCounters : Map.Map<Principal, Nat>;
  };

  public func migration(old : OldActor) : NewActor {
    {
      users = old.users;
      challenges = old.challenges.map<Nat, OldChallenge, NewChallenge>(
        func(_, challenge) {
          { challenge with categoryId = null : ?Nat }
        }
      );
      participants = old.participants;
      nextChallengeId = old.nextChallengeId;
      stepsMap = old.stepsMap;
      messages = old.messages;
      nextMessageId = old.nextMessageId;
      payments = old.payments;
      nextPaymentId = old.nextPaymentId;
      categories = old.categories;
      nextCategoryId = old.nextCategoryId;
      follows = old.follows;
      activities = old.activities;
      nextActivityId = old.nextActivityId;
      notifications = old.notifications;
      nextNotificationId = old.nextNotificationId;
      emailPreferences = old.emailPreferences;
      activityMap = Map.empty<(Principal, Nat), {
        userId : Principal;
        activityName : Text;
        metricType : { #minutes; #miles; #reps; #calories };
        metricValue : Nat;
        dateKey : Nat;
        recordedAt : Nat;
      }>();
      userActivityCounters = Map.empty<Principal, Nat>();
    };
  };
};
