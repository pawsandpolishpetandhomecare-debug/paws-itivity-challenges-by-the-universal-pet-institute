import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Types "../types/payments";
import ChallengeTypes "../types/challenges";

module {
  public type Payment = Types.Payment;
  public type PaymentId = Types.PaymentId;
  public type PaymentStatus = Types.PaymentStatus;
  public type PaymentSummary = Types.PaymentSummary;
  public type UserPaymentHistory = Types.UserPaymentHistory;

  public func createPayment(
    id : PaymentId,
    userId : Principal,
    challengeId : ChallengeTypes.ChallengeId,
    amountUSD : Float,
    stripeSessionId : ?Text,
    createdAt : Nat,
  ) : Payment {
    {
      id;
      userId;
      challengeId;
      amountUSD;
      status = #pending;
      stripeSessionId;
      createdAt;
      completedAt = null;
    };
  };

  public func updatePaymentStatus(
    payments : Map.Map<PaymentId, Payment>,
    paymentId : PaymentId,
    status : PaymentStatus,
    completedAt : ?Nat,
  ) : ?Payment {
    switch (payments.get(paymentId)) {
      case (?payment) {
        let updated = { payment with status; completedAt };
        payments.add(paymentId, updated);
        ?updated;
      };
      case null null;
    };
  };

  public func getPayment(
    payments : Map.Map<PaymentId, Payment>,
    paymentId : PaymentId,
  ) : ?Payment {
    payments.get(paymentId);
  };

  public func getPaymentBySessionId(
    payments : Map.Map<PaymentId, Payment>,
    sessionId : Text,
  ) : ?Payment {
    switch (payments.entries().find(
      func((_, payment)) {
        switch (payment.stripeSessionId) {
          case (?sid) sid == sessionId;
          case null false;
        };
      }
    )) {
      case (?(_, payment)) ?payment;
      case null null;
    };
  };

  public func hasUserPaidForChallenge(
    payments : Map.Map<PaymentId, Payment>,
    userId : Principal,
    challengeId : ChallengeTypes.ChallengeId,
  ) : Bool {
    payments.entries().find(
      func((_, payment)) {
        payment.userId == userId and payment.challengeId == challengeId and payment.status == #completed;
      }
    ) != null;
  };

  public func listUserPayments(
    payments : Map.Map<PaymentId, Payment>,
    userId : Principal,
  ) : [Payment] {
    payments.entries().filterMap<(PaymentId, Payment), Payment>(
      func((_, payment)) { if (payment.userId == userId) ?payment else null }
    ).toArray();
  };

  public func listChallengePayments(
    payments : Map.Map<PaymentId, Payment>,
    challengeId : ChallengeTypes.ChallengeId,
  ) : [Payment] {
    payments.entries().filterMap<(PaymentId, Payment), Payment>(
      func((_, payment)) { if (payment.challengeId == challengeId) ?payment else null }
    ).toArray();
  };

  public func listAllPayments(
    payments : Map.Map<PaymentId, Payment>,
  ) : [Payment] {
    payments.entries().map<(PaymentId, Payment), Payment>(func((_, payment)) { payment }).toArray();
  };

  public func getPaymentSummary(
    payments : Map.Map<PaymentId, Payment>,
  ) : PaymentSummary {
    let all = listAllPayments(payments);
    var totalRevenue : Float = 0.0;
    var completed = 0;
    var pending = 0;
    var failed = 0;
    var refunded = 0;
    for (payment in all.vals()) {
      switch (payment.status) {
        case (#completed) {
          totalRevenue += payment.amountUSD;
          completed += 1;
        };
        case (#pending) pending += 1;
        case (#failed) failed += 1;
        case (#refunded) refunded += 1;
      };
    };
    {
      totalPayments = all.size();
      totalRevenueUSD = totalRevenue;
      completedPayments = completed;
      pendingPayments = pending;
      failedPayments = failed;
      refundedPayments = refunded;
    };
  };

  public func getUserPaymentHistory(
    payments : Map.Map<PaymentId, Payment>,
    userId : Principal,
  ) : UserPaymentHistory {
    let userPayments = listUserPayments(payments, userId);
    var totalSpent : Float = 0.0;
    for (payment in userPayments.vals()) {
      if (payment.status == #completed) {
        totalSpent += payment.amountUSD;
      };
    };
    {
      userId;
      payments = userPayments;
      totalSpentUSD = totalSpent;
    };
  };
};
