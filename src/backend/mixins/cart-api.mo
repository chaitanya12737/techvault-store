import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CartLib "../lib/cart";
import CartTypes "../types/cart";
import CommonTypes "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  carts : Map.Map<Principal, List.List<CartTypes.CartItem>>,
) {
  public query ({ caller }) func getMyCart() : async CartTypes.Cart {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Login required to view cart");
    };
    CartLib.getCart(carts, caller)
  };

  public shared ({ caller }) func addToCart(productId : CommonTypes.ProductId, quantity : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Login required to add to cart");
    };
    CartLib.addItem(carts, caller, productId, quantity)
  };

  public shared ({ caller }) func removeFromCart(productId : CommonTypes.ProductId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Login required to modify cart");
    };
    CartLib.removeItem(carts, caller, productId)
  };

  public shared ({ caller }) func updateCartQuantity(productId : CommonTypes.ProductId, quantity : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Login required to modify cart");
    };
    CartLib.updateQuantity(carts, caller, productId, quantity)
  };

  public shared ({ caller }) func clearMyCart() : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Login required to clear cart");
    };
    CartLib.clearCart(carts, caller)
  };
};
