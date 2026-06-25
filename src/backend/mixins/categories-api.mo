import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Types "../types/categories";
import AuthTypes "../types/auth";
import AuthLib "../lib/auth";
import CategoryLib "../lib/categories";

mixin (
  categories : Map.Map<Types.CategoryId, Types.Category>,
  nextCategoryId : { var value : Nat },
  users : Map.Map<Principal, AuthTypes.User>,
) {
  public shared ({ caller }) func createCategory(
    name : Text,
    description : Text,
    color : Text,
    icon : Text,
    sortOrder : Nat,
  ) : async Types.Category {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot create categories");
    let user = switch (users.get(caller)) {
      case (?u) u;
      case null Runtime.trap("User not found");
    };
    if (not (AuthLib.isAdmin(user) or AuthLib.isSuperAdmin(user))) Runtime.trap("Not authorized");
    let id = nextCategoryId.value;
    nextCategoryId.value += 1;
    let now = Time.now() |> Int.toNat(_);
    let category = CategoryLib.createCategory(id, name, description, color, icon, sortOrder, now);
    categories.add(id, category);
    category;
  };

  public shared ({ caller }) func updateCategory(
    id : Types.CategoryId,
    name : ?Text,
    description : ?Text,
    color : ?Text,
    icon : ?Text,
    sortOrder : ?Nat,
    isActive : ?Bool,
  ) : async ?Types.Category {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot update categories");
    let user = switch (users.get(caller)) {
      case (?u) u;
      case null Runtime.trap("User not found");
    };
    if (not (AuthLib.isAdmin(user) or AuthLib.isSuperAdmin(user))) Runtime.trap("Not authorized");
    switch (categories.get(id)) {
      case (?category) {
        let updated = CategoryLib.updateCategory(category, name, description, color, icon, sortOrder, isActive);
        categories.add(id, updated);
        ?updated;
      };
      case null null;
    };
  };

  public shared ({ caller }) func deleteCategory(id : Types.CategoryId) : async Bool {
    if (caller.isAnonymous()) Runtime.trap("Anonymous users cannot delete categories");
    let user = switch (users.get(caller)) {
      case (?u) u;
      case null Runtime.trap("User not found");
    };
    if (not (AuthLib.isAdmin(user) or AuthLib.isSuperAdmin(user))) Runtime.trap("Not authorized");
    CategoryLib.deleteCategory(categories, id);
  };

  public query func getCategory(id : Types.CategoryId) : async ?Types.Category {
    CategoryLib.getCategory(categories, id);
  };

  public query func listCategories() : async [Types.Category] {
    CategoryLib.listCategories(categories);
  };

  public query func listActiveCategories() : async [Types.Category] {
    CategoryLib.listActiveCategories(categories);
  };
};
