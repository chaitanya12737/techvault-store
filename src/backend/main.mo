import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import ProductTypes "types/product";
import CartTypes "types/cart";
import OrderTypes "types/order";
import ProfileTypes "types/profile";
import CommonTypes "types/common";
import ProductMixin "mixins/product-api";
import CartMixin "mixins/cart-api";
import OrderMixin "mixins/order-api";
import ProfileMixin "mixins/profile-api";
import ProductLib "lib/product";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let products : List.List<ProductTypes.Product> = List.empty();
  let reviews : Map.Map<CommonTypes.ProductId, List.List<ProductTypes.Review>> = Map.empty();
  let carts : Map.Map<Principal, List.List<CartTypes.CartItem>> = Map.empty();
  let orders : List.List<OrderTypes.Order> = List.empty();
  let profiles : Map.Map<Principal, ProfileTypes.UserProfile> = Map.empty();

  // Seed product catalog and reviews on first load
  do {
    ignore ProductLib.seedProducts(products, 0);
    ProductLib.seedReviews(reviews);
  };

  include ProductMixin(products, reviews);
  include CartMixin(accessControlState, carts);
  include OrderMixin(accessControlState, orders, carts, products);
  include ProfileMixin(accessControlState, profiles);
};
