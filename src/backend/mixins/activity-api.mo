import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Types "../types/activity";
import AuthTypes "../types/auth";
import ActivityLib "../lib/activity";

mixin (
  activityMap : Map.Map<Types.ActivityEntryId, Types.ActivityEntry>,
  userActivityCounters : Map.Map<Principal, Nat>,
  users : Map.Map<Principal, AuthTypes.User>,
) {
  public shared ({ caller }) func addActivityEntry(
    activityName : Text,
    metricType : Types.MetricType,
    metricValue : Nat,
    dateKey : Nat,
  ) : async Types.ActivityEntry {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot add activity entries");
    let _user = switch (users.get(caller)) {
      case (?u) u;
      case null Runtime.trap("User not found");
    };
    let entryIndex = switch (userActivityCounters.get(caller)) {
      case (?count) count;
      case null 0;
    };
    userActivityCounters.add(caller, entryIndex + 1);
    let now = Time.now() |> Int.toNat(_);
    ActivityLib.addActivityEntry(activityMap, caller, entryIndex, activityName, metricType, metricValue, dateKey, now);
  };

  public query ({ caller }) func getMyActivityEntries() : async [Types.ActivityEntry] {
    ActivityLib.getMyActivityEntries(activityMap, caller);
  };

  public query ({ caller }) func getTotalActivityByName(activityName : Text) : async Nat {
    ActivityLib.getTotalActivityByName(activityMap, caller, activityName);
  };

  public query ({ caller }) func getAllMyActivityTotals() : async [Types.ActivityTotal] {
    ActivityLib.getAllMyActivityTotals(activityMap, caller);
  };
};
