module {
  public type ProductId = Nat;
  public type OrderId = Nat;
  public type Timestamp = Int;

  public type InventoryBadge = {
    #NewArrival;
    #BestSeller;
    #LowStock;
  };

  public type Rating = {
    average : Float;
    count : Nat;
  };

  public type Specification = {
    key : Text;
    value : Text;
  };

  public type Address = {
    fullName : Text;
    street : Text;
    city : Text;
    state : Text;
    postalCode : Text;
    country : Text;
  };

  public type SortOrder = {
    #PriceAsc;
    #PriceDesc;
    #Newest;
    #Rating;
  };

  public type SearchFilter = {
    searchTerm : ?Text;
    category : ?Text;
    minPrice : ?Float;
    maxPrice : ?Float;
    minRating : ?Float;
    sortBy : ?SortOrder;
  };
};
