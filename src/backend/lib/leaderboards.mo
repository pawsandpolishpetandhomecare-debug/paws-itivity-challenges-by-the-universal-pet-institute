import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Types "../types/leaderboards";
import ChallengeTypes "../types/challenges";
import AuthTypes "../types/auth";

module {
  public type LeaderboardEntry = Types.LeaderboardEntry;
  public type Leaderboard = Types.Leaderboard;
  public type Participant = ChallengeTypes.Participant;
  public type User = AuthTypes.User;

  public func buildLeaderboard(
    challengeId : ChallengeTypes.ChallengeId,
    stepGoal : Nat,
    participants : Map.Map<(Principal, ChallengeTypes.ChallengeId), Participant>,
    users : Map.Map<Principal, User>,
  ) : Leaderboard {
    // Collect all participants for this challenge
    let challengeParticipants = participants.entries().filterMap(
      func((key, p)) {
        let (_, cid) = key;
        if (cid == challengeId) ?p else null;
      }
    ).toArray();

    // Build entries with user info
    let entriesWithSteps = challengeParticipants.map(
      func(p) {
        let userSteps = switch (users.get(p.userId)) {
          case (?user) user.profile.totalSteps;
          case null 0;
        };
        (p, userSteps);
      },
    );

    // Sort by step count descending, then by currentSteps descending
    let sorted = entriesWithSteps.sort(
      func((p1, s1), (p2, s2)) {
        let stepCompare = Nat.compare(p2.currentSteps, p1.currentSteps);
        if (stepCompare != #equal) return stepCompare;
        Nat.compare(s2, s1);
      },
    );

    // Build ranked entries
    let rankedEntries = sorted.mapEntries(
      func((p, userSteps), index) {
        let rank = index + 1;
        let (username, avatar) = switch (users.get(p.userId)) {
          case (?user) (user.profile.username, user.profile.avatar);
          case null ("Unknown", null);
        };
        let progressPercentage = if (stepGoal == 0) {
          0;
        } else {
          let pct = (p.currentSteps * 100) / stepGoal;
          if (pct > 100) 100 else pct;
        };
        let medal = if (rank == 1) {
          ?#gold;
        } else if (rank == 2) {
          ?#silver;
        } else if (rank == 3) {
          ?#bronze;
        } else {
          null;
        };
        {
          rank;
          userId = p.userId;
          username;
          avatar;
          stepCount = p.currentSteps;
          progressPercentage;
          medal;
        };
      },
    );

    {
      challengeId;
      entries = rankedEntries;
      totalParticipants = rankedEntries.size();
    };
  };
};
