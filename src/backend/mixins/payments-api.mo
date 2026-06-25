import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Types "../types/payments";
import ChallengeTypes "../types/challenges";
import AuthTypes "../types/auth";
import PaymentsLib "../lib/payments";

mixin (
  payments : Map.Map<Types.PaymentId, Types.Payment>,
  nextPaymentId : { var value : Nat },
  challenges : Map.Map<ChallengeTypes.ChallengeId, ChallengeTypes.Challenge>,
  users : Map.Map<Principal, AuthTypes.User>,
) {
  public shared ({ caller }) func createPaymentForChallenge(
    challengeId : ChallengeTypes.ChallengeId,
    amountUSD : Float,
  ) : async Types.Payment {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot create payments");
    let _user = switch (users.get(caller)) {
      case (?u) u;
      case null Runtime.trap("User not found");
    };
    switch (challenges.get(challengeId)) {
      case (?challenge) {
        switch (challenge.priceUSD) {
          case (?price) {
            if (amountUSD != price) Runtime.trap("Amount does not match challenge price");
          };
          case null Runtime.trap("Challenge is free");
        };
      };
      case null Runtime.trap("Challenge not found");
    };
    let id = nextPaymentId.value;
    nextPaymentId.value += 1;
    let now = Time.now() |> Int.toNat(_);
    let payment = PaymentsLib.createPayment(id, caller, challengeId, amountUSD, null, now);
    payments.add(id, payment);
    payment;
  };

  public shared ({ caller }) func confirmPayment(
    paymentId : Types.PaymentId,
    stripeSessionId : Text,
  ) : async ?Types.Payment {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot confirm payments");
    let _user = switch (users.get(caller)) {
      case (?u) u;
      case null Runtime.trap("User not found");
    };
    switch (payments.get(paymentId)) {
      case (?payment) {
        if (payment.userId != caller) Runtime.trap("Not authorized");
        let now = Time.now() |> Int.toNat(_);
        PaymentsLib.updatePaymentStatus(payments, paymentId, #completed, ?now);
      };
      case null null;
    };
  };

  public query func getPayment(paymentId : Types.PaymentId) : async ?Types.Payment {
    PaymentsLib.getPayment(payments, paymentId);
  };

  public shared query ({ caller }) func hasPaidForChallenge(challengeId : ChallengeTypes.ChallengeId) : async Bool {
    PaymentsLib.hasUserPaidForChallenge(payments, caller, challengeId);
  };

  public shared query ({ caller }) func getMyPaymentHistory() : async [Types.Payment] {
    PaymentsLib.listUserPayments(payments, caller);
  };

  public query func getChallengePayments(challengeId : ChallengeTypes.ChallengeId) : async [Types.Payment] {
    PaymentsLib.listChallengePayments(payments, challengeId);
  };

  public query func getPaymentSummary() : async Types.PaymentSummary {
    PaymentsLib.getPaymentSummary(payments);
  };

  public query func getAllPayments() : async [Types.Payment] {
    PaymentsLib.listAllPayments(payments);
  };
};
