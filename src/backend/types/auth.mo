import Principal "mo:core/Principal";

module {
  public type Role = {
    #user;
    #admin;
    #super_admin;
  };

  public type UserProfile = {
    id : Principal;
    username : Text;
    bio : Text;
    avatar : ?Text;
    totalSteps : Nat;
    challengesCompleted : Nat;
    createdAt : Nat;
  };

  public type User = {
    id : Principal;
    role : Role;
    profile : UserProfile;
  };
};
