import List "mo:core/List";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import OrderTypes "../types/order";
import CartTypes "../types/cart";
import ProductTypes "../types/product";
import CommonTypes "../types/common";

module {
  public type Order = OrderTypes.Order;
  public type OrderId = CommonTypes.OrderId;

  // 7 days in nanoseconds (7 * 24 * 60 * 60 * 1_000_000_000)
  let sevenDays : Int = 604_800_000_000_000;

  public func createOrder(
    orders : List.List<Order>,
    nextId : Nat,
    owner : Principal,
    cartItems : [CartTypes.CartItem],
    products : List.List<ProductTypes.Product>,
    billingAddress : CommonTypes.Address,
    shippingAddress : CommonTypes.Address,
  ) : (Order, Nat) {
    let now = Time.now();

    // Snapshot product prices into OrderItems
    let orderItems : [OrderTypes.OrderItem] = cartItems.filterMap(func(cartItem : CartTypes.CartItem) : ?OrderTypes.OrderItem {
      switch (products.find(func(p : ProductTypes.Product) : Bool { p.id == cartItem.productId })) {
        case (?product) {
          ?{
            productId = cartItem.productId;
            title = product.title;
            quantity = cartItem.quantity;
            snapshotPrice = product.price;
          }
        };
        case null null;
      }
    });

    let total = orderItems.foldLeft(
      0.0,
      func(acc : Float, item : OrderTypes.OrderItem) : Float {
        acc + item.snapshotPrice * item.quantity.toFloat()
      }
    );

    let order : Order = {
      id = nextId;
      owner;
      items = orderItems;
      billingAddress;
      shippingAddress;
      paymentStatus = #Pending;
      orderStatus = #Processing;
      estimatedDelivery = now + sevenDays;
      createdAt = now;
      totalAmount = total;
    };

    orders.add(order);
    (order, nextId + 1)
  };

  public func getOrder(orders : List.List<Order>, orderId : OrderId, caller : Principal) : ?Order {
    orders.find(func(o : Order) : Bool { o.id == orderId and o.owner == caller })
  };

  public func listUserOrders(orders : List.List<Order>, owner : Principal) : [Order] {
    orders.filter(func(o : Order) : Bool { o.owner == owner }).toArray()
  };

  public func markAsPaid(orders : List.List<Order>, orderId : OrderId, caller : Principal) {
    orders.mapInPlace(func(o : Order) : Order {
      if (o.id == orderId and o.owner == caller) {
        { o with paymentStatus = #Paid }
      } else {
        o
      }
    })
  };
};
