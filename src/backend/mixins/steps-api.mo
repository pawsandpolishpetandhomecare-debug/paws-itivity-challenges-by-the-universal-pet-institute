import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Types "../types/steps";
import AuthTypes "../types/auth";
import StepsLib "../lib/steps";

mixin (
  stepsMap : Map.Map<Types.StepEntryId, Types.StepEntry>,
  users : Map.Map<Principal, AuthTypes.User>,
) {
  public shared ({ caller }) func addSteps(dateKey : Nat, steps : Nat) : async Types.StepEntry {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot add steps");
    let _user = switch (users.get(caller)) {
      case (?u) u;
      case null Runtime.trap("User not found");
    };
    let now = Time.now() |> Int.toNat(_);
    StepsLib.addSteps(stepsMap, caller, dateKey, steps, now);
  };

  public query ({ caller }) func getStepsForDate(dateKey : Nat) : async ?Types.StepEntry {
    StepsLib.getStepsForDate(stepsMap, caller, dateKey);
  };

  public query ({ caller }) func getStepsForDateRange(startDate : Nat, endDate : Nat) : async [Types.StepSummary] {
    StepsLib.getStepsForDateRange(stepsMap, caller, startDate, endDate);
  };

  public query ({ caller }) func getTotalSteps() : async Nat {
    StepsLib.getTotalSteps(stepsMap, caller);
  };

  public query ({ caller }) func getWeeklySummary(weekStart : Nat, weekEnd : Nat) : async Types.WeeklySummary {
    StepsLib.getWeeklySummary(stepsMap, caller, weekStart, weekEnd);
  };
};
