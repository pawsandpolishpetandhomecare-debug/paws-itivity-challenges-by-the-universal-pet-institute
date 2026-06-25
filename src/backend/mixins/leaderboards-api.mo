import Map "mo:core/Map";
import Array "mo:core/Array";
import Types "../types/leaderboards";
import ChallengeTypes "../types/challenges";
import AuthTypes "../types/auth";
import LeaderboardLib "../lib/leaderboards";

mixin (
  challenges : Map.Map<ChallengeTypes.ChallengeId, ChallengeTypes.Challenge>,
  participants : Map.Map<(Principal, ChallengeTypes.ChallengeId), ChallengeTypes.Participant>,
  users : Map.Map<Principal, AuthTypes.User>,
) {
  public query func getLeaderboard(challengeId : ChallengeTypes.ChallengeId) : async ?Types.Leaderboard {
    switch (challenges.get(challengeId)) {
      case (?challenge) {
        ?LeaderboardLib.buildLeaderboard(challengeId, challenge.stepGoal, participants, users);
      };
      case null null;
    };
  };

  public query func getLeaderboardTop3(challengeId : ChallengeTypes.ChallengeId) : async ?[Types.LeaderboardEntry] {
    switch (challenges.get(challengeId)) {
      case (?challenge) {
        let leaderboard = LeaderboardLib.buildLeaderboard(challengeId, challenge.stepGoal, participants, users);
        let top3 = if (leaderboard.entries.size() <= 3) {
          leaderboard.entries;
        } else {
          leaderboard.entries.sliceToArray(0, 3);
        };
        ?top3;
      };
      case null null;
    };
  };
};
