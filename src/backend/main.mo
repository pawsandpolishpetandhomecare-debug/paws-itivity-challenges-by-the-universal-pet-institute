import Map "mo:core/Map";
import Principal "mo:core/Principal";
import List "mo:core/List";
import AuthTypes "types/auth";
import ChallengeTypes "types/challenges";
import ChatTypes "types/chat";
import PaymentTypes "types/payments";
import StepTypes "types/steps";
import CategoryTypes "types/categories";
import SocialTypes "types/social";
import NotificationTypes "types/notifications";
import ActivityTypes "types/activity";
import MixinViews "mo:caffeineai-data-viewer/MixinViews";
import AuthMixin "mixins/auth-api";
import ChallengesMixin "mixins/challenges-api";
import StepsMixin "mixins/steps-api";
import ChatMixin "mixins/chat-api";
import PaymentsMixin "mixins/payments-api";
import CategoriesMixin "mixins/categories-api";
import LeaderboardsMixin "mixins/leaderboards-api";
import SocialMixin "mixins/social-api";
import NotificationsMixin "mixins/notifications-api";
import ActivityMixin "mixins/activity-api";

actor {
  let users : Map.Map<Principal, AuthTypes.User>;
  let challenges : Map.Map<ChallengeTypes.ChallengeId, ChallengeTypes.Challenge>;
  let participants : Map.Map<(Principal, ChallengeTypes.ChallengeId), ChallengeTypes.Participant>;
  let nextChallengeId : { var value : Nat };

  let stepsMap : Map.Map<StepTypes.StepEntryId, StepTypes.StepEntry>;

  let messages : List.List<ChatTypes.Message>;
  let nextMessageId : { var value : Nat };

  let payments : Map.Map<PaymentTypes.PaymentId, PaymentTypes.Payment>;
  let nextPaymentId : { var value : Nat };

  let categories : Map.Map<CategoryTypes.CategoryId, CategoryTypes.Category>;
  let nextCategoryId : { var value : Nat };

  let follows : Map.Map<(Principal, Principal), SocialTypes.FollowEntry>;
  let activities : List.List<SocialTypes.Activity>;
  let nextActivityId : { var value : Nat };

  let notifications : Map.Map<NotificationTypes.NotificationId, NotificationTypes.Notification>;
  let nextNotificationId : { var value : Nat };
  let emailPreferences : Map.Map<Principal, NotificationTypes.EmailPreferences>;

  let activityMap : Map.Map<ActivityTypes.ActivityEntryId, ActivityTypes.ActivityEntry>;
  let userActivityCounters : Map.Map<Principal, Nat>;

  include MixinViews();
  include AuthMixin(users);
  include ChallengesMixin(challenges, participants, nextChallengeId, users);
  include StepsMixin(stepsMap, users);
  include ChatMixin(messages, nextMessageId, users);
  include PaymentsMixin(payments, nextPaymentId, challenges, users);
  include CategoriesMixin(categories, nextCategoryId, users);
  include LeaderboardsMixin(challenges, participants, users);
  include SocialMixin(follows, activities, nextActivityId, users);
  include NotificationsMixin(notifications, nextNotificationId, emailPreferences, users);
  include ActivityMixin(activityMap, userActivityCounters, users);
};
