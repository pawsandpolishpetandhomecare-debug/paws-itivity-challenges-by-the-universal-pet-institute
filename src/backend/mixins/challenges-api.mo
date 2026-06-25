import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Types "../types/challenges";
import AuthTypes "../types/auth";
import ChallengeLib "../lib/challenges";
import AuthLib "../lib/auth";

mixin (
  challenges : Map.Map<Types.ChallengeId, Types.Challenge>,
  participants : Map.Map<(Principal, Types.ChallengeId), Types.Participant>,
  nextChallengeId : { var value : Nat },
  users : Map.Map<Principal, AuthTypes.User>,
) {
  public shared ({ caller }) func createChallenge(
    title : Text,
    description : Text,
    stepGoal : Nat,
    durationDays : Nat,
    reward : Types.RewardType,
    priceUSD : ?Float,
    categoryId : ?Types.ChallengeId,
  ) : async Types.Challenge {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot create challenges");
    let user = switch (users.get(caller)) {
      case (?u) u;
      case null Runtime.trap("User not found");
    };
    if (not (AuthLib.isAdmin(user) or AuthLib.isSuperAdmin(user))) Runtime.trap("Not authorized");
    let id = nextChallengeId.value;
    nextChallengeId.value += 1;
    let now = Time.now() |> Int.toNat(_);
    let challenge = ChallengeLib.createChallenge(id, title, description, stepGoal, durationDays, reward, priceUSD, caller, now, categoryId);
    challenges.add(id, challenge);
    challenge;
  };

  public shared ({ caller }) func deleteChallenge(id : Types.ChallengeId) : async Bool {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot delete challenges");
    let user = switch (users.get(caller)) {
      case (?u) u;
      case null Runtime.trap("User not found");
    };
    if (not (AuthLib.isAdmin(user) or AuthLib.isSuperAdmin(user))) Runtime.trap("Not authorized");
    ChallengeLib.deleteChallenge(challenges, id);
  };

  public query func getChallenge(id : Types.ChallengeId) : async ?Types.Challenge {
    ChallengeLib.getChallenge(challenges, id);
  };

  public query func listChallenges() : async [Types.Challenge] {
    ChallengeLib.listChallenges(challenges);
  };

  public query func listChallengesByCategory(categoryId : Types.ChallengeId) : async [Types.Challenge] {
    ChallengeLib.listChallengesByCategory(challenges, categoryId);
  };

  public shared ({ caller }) func joinChallenge(challengeId : Types.ChallengeId) : async Types.Participant {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot join challenges");
    let _user = switch (users.get(caller)) {
      case (?u) u;
      case null Runtime.trap("User not found");
    };
    switch (challenges.get(challengeId)) {
      case (?c) {
        if (c.status == #cancelled) Runtime.trap("Challenge is cancelled");
      };
      case null Runtime.trap("Challenge not found");
    };
    switch (participants.get(ChallengeLib.compareTuple, (caller, challengeId))) {
      case (?_) Runtime.trap("Already joined this challenge");
      case null {};
    };
    let now = Time.now() |> Int.toNat(_);
    ChallengeLib.joinChallenge(participants, caller, challengeId, now);
  };

  public shared ({ caller }) func updateProgress(challengeId : Types.ChallengeId, steps : Nat) : async ?Types.Participant {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot update progress");
    let _user = switch (users.get(caller)) {
      case (?u) u;
      case null Runtime.trap("User not found");
    };
    let now = Time.now() |> Int.toNat(_);
    ChallengeLib.updateProgress(participants, caller, challengeId, steps, now);
  };

  public query ({ caller }) func getMyProgress(challengeId : Types.ChallengeId) : async ?Types.Participant {
    ChallengeLib.getParticipant(participants, caller, challengeId);
  };

  public query ({ caller }) func listMyChallenges() : async [Types.Participant] {
    ChallengeLib.listUserChallenges(participants, caller);
  };

  public query func listChallengeParticipants(challengeId : Types.ChallengeId) : async [Types.Participant] {
    ChallengeLib.listChallengeParticipants(participants, challengeId);
  };

  public query func getChallengeWithParticipants(id : Types.ChallengeId) : async ?Types.ChallengeWithParticipants {
    ChallengeLib.getChallengeWithParticipants(challenges, participants, id);
  };
};
