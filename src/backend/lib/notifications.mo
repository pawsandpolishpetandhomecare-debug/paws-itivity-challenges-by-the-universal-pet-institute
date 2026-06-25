import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Types "../types/notifications";

module {
  public type Notification = Types.Notification;
  public type NotificationId = Types.NotificationId;
  public type NotificationType = Types.NotificationType;
  public type PaginatedNotifications = Types.PaginatedNotifications;
  public type EmailPreferences = Types.EmailPreferences;
  public type EmailPreferenceType = Types.EmailPreferenceType;

  public func createNotification(
    id : NotificationId,
    userId : Principal,
    notificationType : NotificationType,
    title : Text,
    message : Text,
    createdAt : Nat,
  ) : Notification {
    {
      id;
      userId;
      notificationType;
      title;
      message;
      createdAt;
      read = false;
    };
  };

  public func addNotification(
    notifications : Map.Map<NotificationId, Notification>,
    notification : Notification,
  ) : () {
    notifications.add(notification.id, notification);
  };

  public func getNotification(
    notifications : Map.Map<NotificationId, Notification>,
    id : NotificationId,
  ) : ?Notification {
    notifications.get(id);
  };

  public func markAsRead(
    notifications : Map.Map<NotificationId, Notification>,
    id : NotificationId,
  ) : ?Notification {
    switch (notifications.get(id)) {
      case (?n) {
        let updated = { n with read = true };
        notifications.add(id, updated);
        ?updated;
      };
      case null null;
    };
  };

  public func markAllAsRead(
    notifications : Map.Map<NotificationId, Notification>,
    userId : Principal,
  ) : Nat {
    var count = 0;
    for ((id, notification) in notifications.entries()) {
      if (notification.userId == userId and not notification.read) {
        let updated = { notification with read = true };
        notifications.add(id, updated);
        count += 1;
      };
    };
    count;
  };

  public func getUnreadCount(
    notifications : Map.Map<NotificationId, Notification>,
    userId : Principal,
  ) : Nat {
    notifications.entries().foldLeft<(NotificationId, Notification), Nat>(
      0,
      func(acc, (_, notification)) {
        if (notification.userId == userId and not notification.read) {
          acc + 1;
        } else {
          acc;
        };
      },
    );
  };

  public func getNotificationsForUser(
    notifications : Map.Map<NotificationId, Notification>,
    userId : Principal,
    offset : Nat,
    limit : Nat,
  ) : PaginatedNotifications {
    let userNotifications = notifications.entries().filterMap(
      func((_, notification)) {
        if (notification.userId == userId) ?notification else null;
      }
    ).toArray();

    // Sort by createdAt descending
    let sorted = Array.sort(
      userNotifications,
      func(a, b) {
        if (a.createdAt > b.createdAt) #less else if (a.createdAt < b.createdAt) #greater else #equal;
      },
    );

    let total = sorted.size();
    let start = if (offset > total) total else offset;
    let end = if (start + limit > total) total else start + limit;

    let result = List.empty<Notification>();
    var i = start;
    while (i < end) {
      result.add(sorted[i]);
      i += 1;
    };

    {
      notifications = result.toArray();
      totalCount = total;
      hasMore = end < total;
    };
  };

  public func defaultEmailPreferences() : EmailPreferences {
    {
      challengeInvitation = true;
      challengeCompletion = true;
      milestoneReached = true;
      newFollower = true;
    };
  };

  public func updateEmailPreferences(
    current : EmailPreferences,
    challengeInvitation : ?Bool,
    challengeCompletion : ?Bool,
    milestoneReached : ?Bool,
    newFollower : ?Bool,
  ) : EmailPreferences {
    {
      challengeInvitation = switch (challengeInvitation) { case (?v) v; case null current.challengeInvitation };
      challengeCompletion = switch (challengeCompletion) { case (?v) v; case null current.challengeCompletion };
      milestoneReached = switch (milestoneReached) { case (?v) v; case null current.milestoneReached };
      newFollower = switch (newFollower) { case (?v) v; case null current.newFollower };
    };
  };

  public func getEmailPreferences(
    emailPreferences : Map.Map<Principal, EmailPreferences>,
    userId : Principal,
  ) : EmailPreferences {
    switch (emailPreferences.get(userId)) {
      case (?prefs) prefs;
      case null defaultEmailPreferences();
    };
  };

  public func shouldSendEmail(
    emailPreferences : Map.Map<Principal, EmailPreferences>,
    userId : Principal,
    preferenceType : EmailPreferenceType,
  ) : Bool {
    let prefs = getEmailPreferences(emailPreferences, userId);
    switch (preferenceType) {
      case (#challengeInvitation) prefs.challengeInvitation;
      case (#challengeCompletion) prefs.challengeCompletion;
      case (#milestoneReached) prefs.milestoneReached;
      case (#newFollower) prefs.newFollower;
    };
  };
};
