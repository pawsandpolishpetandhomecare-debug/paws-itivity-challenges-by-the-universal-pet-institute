import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Order "mo:core/Order";
import Types "../types/activity";

module {
  public type ActivityEntry = Types.ActivityEntry;
  public type ActivityEntryId = Types.ActivityEntryId;
  public type MetricType = Types.MetricType;
  public type ActivityTotal = Types.ActivityTotal;

  public func compareActivityEntryId((a1, a2) : ActivityEntryId, (b1, b2) : ActivityEntryId) : Order.Order {
    let c1 = Principal.compare(a1, b1);
    if (c1 != #equal) return c1;
    if (a2 < b2) #less else if (a2 > b2) #greater else #equal;
  };

  public func addActivityEntry(
    activityMap : Map.Map<ActivityEntryId, ActivityEntry>,
    userId : Principal,
    entryIndex : Nat,
    activityName : Text,
    metricType : MetricType,
    metricValue : Nat,
    dateKey : Nat,
    recordedAt : Nat,
  ) : ActivityEntry {
    let entry : ActivityEntry = {
      userId;
      activityName;
      metricType;
      metricValue;
      dateKey;
      recordedAt;
    };
    activityMap.add(compareActivityEntryId, (userId, entryIndex), entry);
    entry;
  };

  public func getMyActivityEntries(
    activityMap : Map.Map<ActivityEntryId, ActivityEntry>,
    userId : Principal,
  ) : [ActivityEntry] {
    activityMap.entries().filterMap<(ActivityEntryId, ActivityEntry), ActivityEntry>(
      func((key, entry)) {
        let (uid, _) = key;
        if (uid == userId) ?entry else null;
      }
    ).toArray();
  };

  public func getTotalActivityByName(
    activityMap : Map.Map<ActivityEntryId, ActivityEntry>,
    userId : Principal,
    activityName : Text,
  ) : Nat {
    activityMap.entries().foldLeft<(ActivityEntryId, ActivityEntry), Nat>(
      0,
      func(acc, (key, entry)) {
        let (uid, _) = key;
        if (uid == userId and entry.activityName == activityName) acc + entry.metricValue else acc;
      }
    );
  };

  public func getAllMyActivityTotals(
    activityMap : Map.Map<ActivityEntryId, ActivityEntry>,
    userId : Principal,
  ) : [ActivityTotal] {
    // Collect all entries for this user
    let userEntries = activityMap.entries().filterMap(
      func((key, entry)) {
        let (uid, _) = key;
        if (uid == userId) ?entry else null;
      }
    );

    // Build a map of activityName -> (metricType, totalValue)
    let totalsMap = Map.empty<Text, (MetricType, Nat)>();
    for (entry in userEntries) {
      switch (totalsMap.get(entry.activityName)) {
        case (?existing) {
          let (existingType, existingValue) = existing;
          totalsMap.add(entry.activityName, (existingType, existingValue + entry.metricValue));
        };
        case null {
          totalsMap.add(entry.activityName, (entry.metricType, entry.metricValue));
        };
      };
    };

    totalsMap.entries().map<(Text, (MetricType, Nat)), ActivityTotal>(
      func((name, (mType, total))) {
        { activityName = name; metricType = mType; totalMetricValue = total };
      }
    ).toArray();
  };
};
