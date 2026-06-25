import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Order "mo:core/Order";
import Types "../types/challenges";

module {
  public type Challenge = Types.Challenge;
  public type Participant = Types.Participant;
  public type ChallengeId = Types.ChallengeId;
  public type RewardType = Types.RewardType;
  public type ChallengeStatus = Types.ChallengeStatus;
  public type ParticipantStatus = Types.ParticipantStatus;
  public type ChallengeWithParticipants = Types.ChallengeWithParticipants;

  public func compareTuple((a1, a2) : (Principal, ChallengeId), (b1, b2) : (Principal, ChallengeId)) : Order.Order {
    let c1 = Principal.compare(a1, b1);
    if (c1 != #equal) return c1;
    if (a2 < b2) #less else if (a2 > b2) #greater else #equal;
  };

  public func createChallenge(
    id : ChallengeId,
    title : Text,
    description : Text,
    stepGoal : Nat,
    durationDays : Nat,
    reward : RewardType,
    priceUSD : ?Float,
    createdBy : Principal,
    createdAt : Nat,
    categoryId : ?ChallengeId,
  ) : Challenge {
    {
      id;
      title;
      description;
      stepGoal;
      durationDays;
      reward;
      priceUSD;
      createdBy;
      createdAt;
      status = #active;
      categoryId;
    };
  };

  public func deleteChallenge(challenges : Map.Map<ChallengeId, Challenge>, id : ChallengeId) : Bool {
    switch (challenges.get(id)) {
      case (?challenge) {
        challenges.add(id, { challenge with status = #cancelled });
        true;
      };
      case null false;
    };
  };

  public func getChallenge(challenges : Map.Map<ChallengeId, Challenge>, id : ChallengeId) : ?Challenge {
    challenges.get(id);
  };

  public func listChallenges(challenges : Map.Map<ChallengeId, Challenge>) : [Challenge] {
    challenges.values().toArray();
  };

  public func listChallengesByCategory(challenges : Map.Map<ChallengeId, Challenge>, categoryId : ChallengeId) : [Challenge] {
    challenges.values().filter(func(c : Challenge) : Bool {
      switch (c.categoryId) {
        case (?cid) cid == categoryId;
        case null false;
      }
    }).toArray();
  };

  public func joinChallenge(
    participants : Map.Map<(Principal, ChallengeId), Participant>,
    userId : Principal,
    challengeId : ChallengeId,
    joinedAt : Nat,
  ) : Participant {
    let participant : Participant = {
      userId;
      challengeId;
      currentSteps = 0;
      status = #joined;
      joinedAt;
      completedAt = null;
    };
    participants.add(
      func((a1, a2) : (Principal, ChallengeId), (b1, b2) : (Principal, ChallengeId)) : Order.Order {
        let c1 = Principal.compare(a1, b1);
        if (c1 != #equal) return c1;
        if (a2 < b2) #less else if (a2 > b2) #greater else #equal;
      },
      (userId, challengeId),
      participant,
    );
    participant;
  };

  public func updateProgress(
    participants : Map.Map<(Principal, ChallengeId), Participant>,
    userId : Principal,
    challengeId : ChallengeId,
    steps : Nat,
    timestamp : Nat,
  ) : ?Participant {
    switch (
      participants.get(
        func((a1, a2) : (Principal, ChallengeId), (b1, b2) : (Principal, ChallengeId)) : Order.Order {
          let c1 = Principal.compare(a1, b1);
          if (c1 != #equal) return c1;
          if (a2 < b2) #less else if (a2 > b2) #greater else #equal;
        },
        (userId, challengeId),
      )
    ) {
      case (?p) {
        let newSteps = p.currentSteps + steps;
        let newStatus = if (newSteps >= 10000) { #completed } else { #inProgress };
        let completedAt = if (newStatus == #completed and p.status != #completed) { ?timestamp } else { p.completedAt };
        let updated = {
          p with
          currentSteps = newSteps;
          status = newStatus;
          completedAt = completedAt;
        };
        participants.add(
          func((a1, a2) : (Principal, ChallengeId), (b1, b2) : (Principal, ChallengeId)) : Order.Order {
            let c1 = Principal.compare(a1, b1);
            if (c1 != #equal) return c1;
            if (a2 < b2) #less else if (a2 > b2) #greater else #equal;
          },
          (userId, challengeId),
          updated,
        );
        ?updated;
      };
      case null null;
    };
  };

  public func getParticipant(
    participants : Map.Map<(Principal, ChallengeId), Participant>,
    userId : Principal,
    challengeId : ChallengeId,
  ) : ?Participant {
    participants.get(
      func((a1, a2) : (Principal, ChallengeId), (b1, b2) : (Principal, ChallengeId)) : Order.Order {
        let c1 = Principal.compare(a1, b1);
        if (c1 != #equal) return c1;
        if (a2 < b2) #less else if (a2 > b2) #greater else #equal;
      },
      (userId, challengeId),
    );
  };

  public func listUserChallenges(
    participants : Map.Map<(Principal, ChallengeId), Participant>,
    userId : Principal,
  ) : [Participant] {
    participants.entries().filterMap<((Principal, ChallengeId), Participant), Participant>(
      func(entry : ((Principal, ChallengeId), Participant)) {
        let (key, p) = entry;
        let (uid, _) = key;
        if (Principal.equal(uid, userId)) ?p else null;
      }
    ).toArray();
  };

  public func listChallengeParticipants(
    participants : Map.Map<(Principal, ChallengeId), Participant>,
    challengeId : ChallengeId,
  ) : [Participant] {
    participants.entries().filterMap<((Principal, ChallengeId), Participant), Participant>(
      func(entry : ((Principal, ChallengeId), Participant)) {
        let (key, p) = entry;
        let (_, cid) = key;
        if (cid == challengeId) ?p else null;
      }
    ).toArray();
  };

  public func getChallengeWithParticipants(
    challenges : Map.Map<ChallengeId, Challenge>,
    participants : Map.Map<(Principal, ChallengeId), Participant>,
    id : ChallengeId,
  ) : ?ChallengeWithParticipants {
    switch (challenges.get(id)) {
      case (?challenge) {
        let participantList = listChallengeParticipants(participants, id);
        ?{
          challenge;
          participants = participantList;
          participantCount = participantList.size();
        };
      };
      case null null;
    };
  };
};
