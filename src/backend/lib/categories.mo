import Map "mo:core/Map";
import Time "mo:core/Time";
import Types "../types/categories";

module {
  public type Category = Types.Category;
  public type CategoryId = Types.CategoryId;

  public func createCategory(
    id : CategoryId,
    name : Text,
    description : Text,
    color : Text,
    icon : Text,
    sortOrder : Nat,
    createdAt : Nat,
  ) : Category {
    {
      id;
      name;
      description;
      color;
      icon;
      sortOrder;
      isActive = true;
      createdAt;
    };
  };

  public func updateCategory(
    category : Category,
    name : ?Text,
    description : ?Text,
    color : ?Text,
    icon : ?Text,
    sortOrder : ?Nat,
    isActive : ?Bool,
  ) : Category {
    {
      category with
      name = switch (name) { case (?n) n; case null category.name };
      description = switch (description) { case (?d) d; case null category.description };
      color = switch (color) { case (?c) c; case null category.color };
      icon = switch (icon) { case (?i) i; case null category.icon };
      sortOrder = switch (sortOrder) { case (?s) s; case null category.sortOrder };
      isActive = switch (isActive) { case (?a) a; case null category.isActive };
    };
  };

  public func getCategory(categories : Map.Map<CategoryId, Category>, id : CategoryId) : ?Category {
    categories.get(id);
  };

  public func listCategories(categories : Map.Map<CategoryId, Category>) : [Category] {
    categories.values().toArray();
  };

  public func listActiveCategories(categories : Map.Map<CategoryId, Category>) : [Category] {
    categories.values().filter(func(c : Category) : Bool { c.isActive }).toArray();
  };

  public func deleteCategory(categories : Map.Map<CategoryId, Category>, id : CategoryId) : Bool {
    switch (categories.get(id)) {
      case (?category) {
        categories.add(id, { category with isActive = false });
        true;
      };
      case null false;
    };
  };
};
