import CommonTypes "common";

module {
  public type ProductId = CommonTypes.ProductId;

  public type Product = {
    id : ProductId;
    title : Text;
    category : Text;
    description : Text;
    price : Float;
    images : [Text];
    rating : CommonTypes.Rating;
    inventoryBadge : ?CommonTypes.InventoryBadge;
    specifications : [CommonTypes.Specification];
    inStock : Bool;
    createdAt : CommonTypes.Timestamp;
  };

  public type Review = {
    productId : ProductId;
    reviewerName : Text;
    rating : Nat;
    comment : Text;
    date : CommonTypes.Timestamp;
  };
};
