import CommonTypes "common";

module {
  public type OrderId = CommonTypes.OrderId;

  public type PaymentStatus = {
    #Pending;
    #Paid;
  };

  public type OrderStatus = {
    #Processing;
    #Shipped;
    #Delivered;
  };

  public type OrderItem = {
    productId : CommonTypes.ProductId;
    title : Text;
    quantity : Nat;
    snapshotPrice : Float;
  };

  public type Order = {
    id : OrderId;
    owner : Principal;
    items : [OrderItem];
    billingAddress : CommonTypes.Address;
    shippingAddress : CommonTypes.Address;
    paymentStatus : PaymentStatus;
    orderStatus : OrderStatus;
    estimatedDelivery : CommonTypes.Timestamp;
    createdAt : CommonTypes.Timestamp;
    totalAmount : Float;
  };
};
