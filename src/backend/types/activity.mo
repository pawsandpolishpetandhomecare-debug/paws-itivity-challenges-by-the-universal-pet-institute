import Principal "mo:core/Principal";

module {
  public type MetricType = {
    #minutes;
    #miles;
    #reps;
    #calories;
  };

  public type ActivityEntryId = (Principal, Nat); // (userId, entryIndex)

  public type ActivityEntry = {
    userId : Principal;
    activityName : Text;
    metricType : MetricType;
    metricValue : Nat;
    dateKey : Nat; // YYYYMMDD format
    recordedAt : Nat;
  };

  public type ActivityTotal = {
    activityName : Text;
    metricType : MetricType;
    totalMetricValue : Nat;
  };
};
