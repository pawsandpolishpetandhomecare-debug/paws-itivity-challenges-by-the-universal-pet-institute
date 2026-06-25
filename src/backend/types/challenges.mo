import Principal "mo:core/Principal";
import Categories "./categories";

module {
  public type ChallengeId = Nat;
  public type CategoryId = Categories.CategoryId;

  public type RewardType = {
    #certificate;
    #badge;
    #points : Nat;
  };

  public type ChallengeStatus = {
    #active;
    #completed;
    #cancelled;
  };

  public type Challenge = {
    id : ChallengeId;
    title : Text;
    description : Text;
    stepGoal : Nat;
    durationDays : Nat;
    reward : RewardType;
    priceUSD : ?Float;
    createdBy : Principal;
    createdAt : Nat;
    status : ChallengeStatus;
    categoryId : ?CategoryId;
  };

  public type ParticipantStatus = {
    #joined;
    #inProgress;
    #completed;
  };

  public type Participant = {
    userId : Principal;
    challengeId : ChallengeId;
    currentSteps : Nat;
    status : ParticipantStatus;
    joinedAt : Nat;
    completedAt : ?Nat;
  };

  public type ChallengeWithParticipants = {
    challenge : Challenge;
    participants : [Participant];
    participantCount : Nat;
  };
};
