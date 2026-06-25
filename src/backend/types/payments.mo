import Principal "mo:core/Principal";
import ChallengeTypes "./challenges";

module {
  public type PaymentId = Nat;

  public type PaymentStatus = {
    #pending;
    #completed;
    #failed;
    #refunded;
  };

  public type Payment = {
    id : PaymentId;
    userId : Principal;
    challengeId : ChallengeTypes.ChallengeId;
    amountUSD : Float;
    status : PaymentStatus;
    stripeSessionId : ?Text;
    createdAt : Nat;
    completedAt : ?Nat;
  };

  public type PaymentSummary = {
    totalPayments : Nat;
    totalRevenueUSD : Float;
    completedPayments : Nat;
    pendingPayments : Nat;
    failedPayments : Nat;
    refundedPayments : Nat;
  };

  public type UserPaymentHistory = {
    userId : Principal;
    payments : [Payment];
    totalSpentUSD : Float;
  };
};
