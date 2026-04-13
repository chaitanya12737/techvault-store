import List "mo:core/List";
import Map "mo:core/Map";
import ProductLib "../lib/product";
import ProductTypes "../types/product";
import CommonTypes "../types/common";

mixin (
  products : List.List<ProductTypes.Product>,
  reviews : Map.Map<CommonTypes.ProductId, List.List<ProductTypes.Review>>,
) {
  public query func listProducts() : async [ProductTypes.Product] {
    ProductLib.listAll(products)
  };

  public query func getProduct(id : CommonTypes.ProductId) : async ?ProductTypes.Product {
    ProductLib.getById(products, id)
  };

  public query func searchProducts(filter : CommonTypes.SearchFilter) : async [ProductTypes.Product] {
    ProductLib.search(products, filter)
  };

  public query func listProductCategories() : async [Text] {
    ProductLib.listCategories(products)
  };

  public query func getProductReviews(productId : CommonTypes.ProductId) : async [ProductTypes.Review] {
    ProductLib.getReviews(reviews, productId)
  };
};
