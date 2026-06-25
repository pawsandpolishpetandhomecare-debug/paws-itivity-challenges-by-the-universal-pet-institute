import Principal "mo:core/Principal";

module {
  public type StepEntryId = (Principal, Nat); // (userId, dateKey)

  public type StepEntry = {
    userId : Principal;
    dateKey : Nat; // YYYYMMDD format
    steps : Nat;
    recordedAt : Nat;
  };

  public type StepSummary = {
    dateKey : Nat;
    steps : Nat;
  };

  public type WeeklySummary = {
    weekStart : Nat;
    weekEnd : Nat;
    totalSteps : Nat;
    dailyBreakdown : [StepSummary];
  };
};
