import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Order "mo:core/Order";
import Types "../types/steps";

module {
  public type StepEntry = Types.StepEntry;
  public type StepSummary = Types.StepSummary;
  public type WeeklySummary = Types.WeeklySummary;
  public type StepEntryId = Types.StepEntryId;

  public func compareStepEntryId((a1, a2) : StepEntryId, (b1, b2) : StepEntryId) : Order.Order {
    let c1 = Principal.compare(a1, b1);
    if (c1 != #equal) return c1;
    if (a2 < b2) #less else if (a2 > b2) #greater else #equal;
  };

  public func addSteps(
    stepsMap : Map.Map<StepEntryId, StepEntry>,
    userId : Principal,
    dateKey : Nat,
    steps : Nat,
    recordedAt : Nat,
  ) : StepEntry {
    let entry : StepEntry = {
      userId;
      dateKey;
      steps;
      recordedAt;
    };
    stepsMap.add(compareStepEntryId, (userId, dateKey), entry);
    entry;
  };

  public func getStepsForDate(
    stepsMap : Map.Map<StepEntryId, StepEntry>,
    userId : Principal,
    dateKey : Nat,
  ) : ?StepEntry {
    stepsMap.get(compareStepEntryId, (userId, dateKey));
  };

  public func getStepsForDateRange(
    stepsMap : Map.Map<StepEntryId, StepEntry>,
    userId : Principal,
    startDate : Nat,
    endDate : Nat,
  ) : [StepSummary] {
    stepsMap.entries().filterMap<(StepEntryId, StepEntry), StepSummary>(
      func((key, entry)) {
        let (uid, dk) = key;
        if (uid == userId and dk >= startDate and dk <= endDate) {
          ?{ dateKey = dk; steps = entry.steps };
        } else {
          null;
        };
      }
    ).toArray();
  };

  public func getTotalSteps(
    stepsMap : Map.Map<StepEntryId, StepEntry>,
    userId : Principal,
  ) : Nat {
    stepsMap.entries().foldLeft<(StepEntryId, StepEntry), Nat>(
      0,
      func(acc, (key, entry)) {
        let (uid, _) = key;
        if (uid == userId) acc + entry.steps else acc;
      }
    );
  };

  public func getWeeklySummary(
    stepsMap : Map.Map<StepEntryId, StepEntry>,
    userId : Principal,
    weekStart : Nat,
    weekEnd : Nat,
  ) : WeeklySummary {
    let daily = getStepsForDateRange(stepsMap, userId, weekStart, weekEnd);
    let total = daily.foldLeft(0, func(acc, s) { acc + s.steps });
    {
      weekStart;
      weekEnd;
      totalSteps = total;
      dailyBreakdown = daily;
    };
  };

  public func compareParticipantKey((a1, a2) : (Principal, Nat), (b1, b2) : (Principal, Nat)) : Order.Order {
    let c1 = Principal.compare(a1, b1);
    if (c1 != #equal) return c1;
    if (a2 < b2) #less else if (a2 > b2) #greater else #equal;
  };

  public func updateChallengeProgress(
    stepsMap : Map.Map<StepEntryId, StepEntry>,
    userId : Principal,
    challengeId : Nat,
    dateKey : Nat,
    participants : Map.Map<(Principal, Nat), { currentSteps : Nat; status : { #joined; #inProgress; #completed } }>,
  ) : ?{ currentSteps : Nat; status : { #joined; #inProgress; #completed } } {
    let stepsForDate = switch (stepsMap.get(compareStepEntryId, (userId, dateKey))) {
      case (?entry) entry.steps;
      case null 0;
    };
    switch (participants.get(compareParticipantKey, (userId, challengeId))) {
      case (?p) {
        let newSteps = p.currentSteps + stepsForDate;
        let newStatus = if (newSteps >= 10000) { #completed } else { #inProgress };
        let updated = {
          currentSteps = newSteps;
          status = newStatus;
        };
        participants.add(compareParticipantKey, (userId, challengeId), updated);
        ?updated;
      };
      case null null;
    };
  };
};
