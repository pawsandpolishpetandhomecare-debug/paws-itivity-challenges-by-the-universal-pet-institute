module {
  public type CategoryId = Nat;

  public type Category = {
    id : CategoryId;
    name : Text;
    description : Text;
    color : Text;
    icon : Text;
    sortOrder : Nat;
    isActive : Bool;
    createdAt : Nat;
  };
};
