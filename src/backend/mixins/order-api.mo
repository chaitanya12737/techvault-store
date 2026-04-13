import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import OrderLib "../lib/order";
import CartLib "../lib/cart";
import OrderTypes "../types/order";
import CartTypes "../types/cart";
import ProductTypes "../types/product";
import CommonTypes "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  orders : List.List<OrderTypes.Order>,
  carts : Map.Map<Principal, List.List<CartTypes.CartItem>>,
  products : List.List<ProductTypes.Product>,
) {
  public shared ({ caller }) func placeOrder(
    billingAddress : CommonTypes.Address,
    shippingAddress : CommonTypes.Address,
  ) : async CommonTypes.OrderId {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Login required to place an order");
    };
    let cart = CartLib.getCart(carts, caller);
    if (cart.items.size() == 0) {
      Runtime.trap("Cart is empty");
    };
    let nextId = orders.size() + 1;
    let (order, _newId) = OrderLib.createOrder(
      orders,
      nextId,
      caller,
      cart.items,
      products,
      billingAddress,
      shippingAddress,
    );
    CartLib.clearCart(carts, caller);
    order.id
  };

  public query ({ caller }) func getOrder(orderId : CommonTypes.OrderId) : async ?OrderTypes.Order {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Login required to view orders");
    };
    OrderLib.getOrder(orders, orderId, caller)
  };

  public query ({ caller }) func listMyOrders() : async [OrderTypes.Order] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Login required to view orders");
    };
    OrderLib.listUserOrders(orders, caller)
  };

  public shared ({ caller }) func simulatePayment(orderId : CommonTypes.OrderId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Login required to process payment");
    };
    OrderLib.markAsPaid(orders, orderId, caller)
  };
};
