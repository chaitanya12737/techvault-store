import Map "mo:core/Map";
import List "mo:core/List";
import CartTypes "../types/cart";
import CommonTypes "../types/common";

module {
  public type Cart = CartTypes.Cart;
  public type CartItem = CartTypes.CartItem;
  public type ProductId = CommonTypes.ProductId;

  public func getCart(carts : Map.Map<Principal, List.List<CartItem>>, owner : Principal) : Cart {
    switch (carts.get(owner)) {
      case (?items) { { items = items.toArray() } };
      case null { { items = [] } };
    }
  };

  public func addItem(carts : Map.Map<Principal, List.List<CartItem>>, owner : Principal, productId : ProductId, quantity : Nat) {
    let items = switch (carts.get(owner)) {
      case (?existing) existing;
      case null {
        let newList = List.empty<CartItem>();
        carts.add(owner, newList);
        newList
      };
    };
    // Merge quantity if item exists
    let existing = items.find(func(item : CartItem) : Bool { item.productId == productId });
    switch (existing) {
      case (?_found) {
        items.mapInPlace(func(item) {
          if (item.productId == productId) {
            { item with quantity = item.quantity + quantity }
          } else {
            item
          }
        })
      };
      case null {
        items.add({ productId; quantity })
      };
    }
  };

  public func removeItem(carts : Map.Map<Principal, List.List<CartItem>>, owner : Principal, productId : ProductId) {
    switch (carts.get(owner)) {
      case (?items) {
        let filtered = items.filter(func(item) { item.productId != productId });
        carts.add(owner, filtered)
      };
      case null {};
    }
  };

  public func updateQuantity(carts : Map.Map<Principal, List.List<CartItem>>, owner : Principal, productId : ProductId, quantity : Nat) {
    switch (carts.get(owner)) {
      case (?items) {
        if (quantity == 0) {
          let filtered = items.filter(func(item) { item.productId != productId });
          carts.add(owner, filtered)
        } else {
          items.mapInPlace(func(item) {
            if (item.productId == productId) { { item with quantity } } else { item }
          })
        }
      };
      case null {};
    }
  };

  public func clearCart(carts : Map.Map<Principal, List.List<CartItem>>, owner : Principal) {
    carts.add(owner, List.empty<CartItem>())
  };
};
