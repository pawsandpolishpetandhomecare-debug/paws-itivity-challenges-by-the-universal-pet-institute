import Principal "mo:core/Principal";

module {
  public type LeaderboardEntry = {
    rank : Nat;
    userId : Principal;
    username : Text;
    avatar : ?Text;
    stepCount : Nat;
    progressPercentage : Nat;
    medal : ?{ #gold; #silver; #bronze };
  };

  public type Leaderboard = {
    challengeId : Nat;
    entries : [LeaderboardEntry];
    totalParticipants : Nat;
  };
};
