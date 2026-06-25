import Map "mo:core/Map";
import List "mo:core/List";

module {
  type OldActor = {};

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
    challenges : Map.Map<Nat, {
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
    }>;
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
  };

  public func migration(_old : OldActor) : NewActor {
    {
      users = Map.empty<Principal, {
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
      }>();
      challenges = Map.empty<Nat, {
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
      }>();
      participants = Map.empty<(Principal, Nat), {
        userId : Principal;
        challengeId : Nat;
        currentSteps : Nat;
        status : { #joined; #inProgress; #completed };
        joinedAt : Nat;
        completedAt : ?Nat;
      }>();
      nextChallengeId = { var value = 1 };
      stepsMap = Map.empty<(Principal, Nat), {
        userId : Principal;
        dateKey : Nat;
        steps : Nat;
        recordedAt : Nat;
      }>();
      messages = List.empty<{
        id : Nat;
        senderId : Principal;
        senderUsername : Text;
        senderAvatar : ?Text;
        content : Text;
        createdAt : Nat;
      }>();
      nextMessageId = { var value = 1 };
      payments = Map.empty<Nat, {
        id : Nat;
        userId : Principal;
        challengeId : Nat;
        amountUSD : Float;
        status : { #pending; #completed; #failed; #refunded };
        stripeSessionId : ?Text;
        createdAt : Nat;
        completedAt : ?Nat;
      }>();
      nextPaymentId = { var value = 1 };
    };
  };
};
