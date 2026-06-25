import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Types "../types/notifications";
import AuthTypes "../types/auth";
import NotificationsLib "../lib/notifications";

mixin (
  notifications : Map.Map<Types.NotificationId, Types.Notification>,
  nextNotificationId : { var value : Nat },
  emailPreferences : Map.Map<Principal, Types.EmailPreferences>,
  users : Map.Map<Principal, AuthTypes.User>,
) {
  public shared ({ caller }) func createNotification(
    userId : Principal,
    notificationType : Types.NotificationType,
    title : Text,
    message : Text,
  ) : async Types.Notification {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot create notifications");
    let _user = switch (users.get(caller)) {
      case (?u) u;
      case null Runtime.trap("User not found");
    };
    let id = nextNotificationId.value;
    nextNotificationId.value += 1;
    let now = Time.now() |> Int.toNat(_);
    let notification = NotificationsLib.createNotification(id, userId, notificationType, title, message, now);
    NotificationsLib.addNotification(notifications, notification);
    notification;
  };

  public shared query ({ caller }) func getMyNotifications(offset : Nat, limit : Nat) : async Types.PaginatedNotifications {
    NotificationsLib.getNotificationsForUser(notifications, caller, offset, limit);
  };

  public shared query ({ caller }) func getUnreadNotificationCount() : async Nat {
    NotificationsLib.getUnreadCount(notifications, caller);
  };

  public shared ({ caller }) func markNotificationAsRead(notificationId : Types.NotificationId) : async ?Types.Notification {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot mark notifications");
    switch (notifications.get(notificationId)) {
      case (?n) {
        if (n.userId != caller) Runtime.trap("Not authorized to mark this notification");
        NotificationsLib.markAsRead(notifications, notificationId);
      };
      case null null;
    };
  };

  public shared ({ caller }) func markAllNotificationsAsRead() : async Nat {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot mark notifications");
    NotificationsLib.markAllAsRead(notifications, caller);
  };

  public shared query ({ caller }) func getMyEmailPreferences() : async Types.EmailPreferences {
    NotificationsLib.getEmailPreferences(emailPreferences, caller);
  };

  public shared ({ caller }) func updateMyEmailPreferences(
    challengeInvitation : ?Bool,
    challengeCompletion : ?Bool,
    milestoneReached : ?Bool,
    newFollower : ?Bool,
  ) : async Types.EmailPreferences {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot update preferences");
    let current = NotificationsLib.getEmailPreferences(emailPreferences, caller);
    let updated = NotificationsLib.updateEmailPreferences(current, challengeInvitation, challengeCompletion, milestoneReached, newFollower);
    emailPreferences.add(caller, updated);
    updated;
  };
};
