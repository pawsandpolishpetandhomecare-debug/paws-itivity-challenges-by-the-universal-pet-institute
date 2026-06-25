import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Types "../types/auth";
import AuthLib "../lib/auth";

mixin (users : Map.Map<Principal, Types.User>) {
  public shared ({ caller }) func register(username : Text) : async Types.User {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot register");
    switch (users.get(caller)) {
      case (?_) Runtime.trap("User already registered");
      case null {};
    };
    let isFirstUser = users.size() == 0;
    let user = AuthLib.createUser(caller, username, isFirstUser);
    users.add(caller, user);
    user;
  };

  public query func getUser(id : Principal) : async ?Types.User {
    AuthLib.getUser(users, id);
  };

  public shared query ({ caller }) func getMe() : async ?Types.User {
    AuthLib.getUser(users, caller);
  };

  public shared ({ caller }) func updateMyProfile(username : ?Text, bio : ?Text, avatar : ?Text) : async Types.User {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot update profile");
    let user = switch (users.get(caller)) {
      case (?u) u;
      case null Runtime.trap("User not found");
    };
    let updated = AuthLib.updateProfile(user, username, bio, avatar);
    users.add(caller, updated);
    updated;
  };

  public shared ({ caller }) func promoteUser(userId : Principal) : async Types.User {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot promote");
    let callerUser = switch (users.get(caller)) {
      case (?u) u;
      case null Runtime.trap("Caller not found");
    };
    let target = switch (users.get(userId)) {
      case (?u) u;
      case null Runtime.trap("Target user not found");
    };
    if (not AuthLib.canManageRoles(callerUser, target)) Runtime.trap("Not authorized");
    let promoted = AuthLib.promoteToAdmin(target);
    users.add(userId, promoted);
    promoted;
  };

  public shared ({ caller }) func demoteUser(userId : Principal) : async Types.User {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot demote");
    let callerUser = switch (users.get(caller)) {
      case (?u) u;
      case null Runtime.trap("Caller not found");
    };
    let target = switch (users.get(userId)) {
      case (?u) u;
      case null Runtime.trap("Target user not found");
    };
    if (not AuthLib.canManageRoles(callerUser, target)) Runtime.trap("Not authorized");
    let demoted = AuthLib.demoteToUser(target);
    users.add(userId, demoted);
    demoted;
  };

  public query func listUsers() : async [Types.User] {
    AuthLib.listUsers(users);
  };

  public query ({ caller }) func whoami() : async Principal {
    caller;
  };

  public shared query ({ caller }) func getMyProfile() : async ?Types.User {
    AuthLib.getUser(users, caller);
  };

  public query func getUserProfile(userId : Principal) : async ?Types.User {
    AuthLib.getUser(users, userId);
  };
};
