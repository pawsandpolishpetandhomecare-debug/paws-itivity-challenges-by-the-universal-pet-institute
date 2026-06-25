import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Types "../types/auth";

module {
  public type User = Types.User;
  public type Role = Types.Role;
  public type UserProfile = Types.UserProfile;

  public func isSuperAdmin(user : User) : Bool {
    switch (user.role) {
      case (#super_admin) true;
      case (_) false;
    };
  };

  public func isAdmin(user : User) : Bool {
    switch (user.role) {
      case (#admin) true;
      case (#super_admin) true;
      case (_) false;
    };
  };

  public func canManageRoles(caller : User, target : User) : Bool {
    if (not isSuperAdmin(caller)) return false;
    if (isSuperAdmin(target)) return false;
    true;
  };

  public func promoteToAdmin(user : User) : User {
    { user with role = #admin };
  };

  public func demoteToUser(user : User) : User {
    { user with role = #user };
  };

  public func createUser(id : Principal, username : Text, isFirstUser : Bool) : User {
    let role : Role = if (isFirstUser) { #super_admin } else { #user };
    let now = Time.now() |> Int.toNat(_);
    {
      id;
      role;
      profile = {
        id;
        username;
        bio = "";
        avatar = null;
        totalSteps = 0;
        challengesCompleted = 0;
        createdAt = now;
      };
    };
  };

  public func updateProfile(user : User, username : ?Text, bio : ?Text, avatar : ?Text) : User {
    let newUsername = switch (username) {
      case (?u) u;
      case null user.profile.username;
    };
    let newBio = switch (bio) {
      case (?b) b;
      case null user.profile.bio;
    };
    let newAvatar = switch (avatar) {
      case (?a) ?a;
      case null user.profile.avatar;
    };
    {
      user with
      profile = {
        user.profile with
        username = newUsername;
        bio = newBio;
        avatar = newAvatar;
      };
    };
  };

  public func getUser(users : Map.Map<Principal, User>, id : Principal) : ?User {
    users.get(id);
  };

  public func listUsers(users : Map.Map<Principal, User>) : [User] {
    users.values().toArray();
  };
};
