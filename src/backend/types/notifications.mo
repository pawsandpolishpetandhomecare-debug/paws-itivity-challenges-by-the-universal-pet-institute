import Principal "mo:core/Principal";

module {
  public type NotificationId = Nat;

  public type NotificationType = {
    #challengeJoined;
    #challengeCompleted;
    #milestoneReached;
    #newFollower;
    #mentionInChat;
  };

  public type Notification = {
    id : NotificationId;
    userId : Principal;
    notificationType : NotificationType;
    title : Text;
    message : Text;
    createdAt : Nat;
    read : Bool;
  };

  public type PaginatedNotifications = {
    notifications : [Notification];
    totalCount : Nat;
    hasMore : Bool;
  };

  public type EmailPreferenceType = {
    #challengeInvitation;
    #challengeCompletion;
    #milestoneReached;
    #newFollower;
  };

  public type EmailPreferences = {
    challengeInvitation : Bool;
    challengeCompletion : Bool;
    milestoneReached : Bool;
    newFollower : Bool;
  };
};
