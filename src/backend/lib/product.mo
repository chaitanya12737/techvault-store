import List "mo:core/List";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Time "mo:core/Time";
import ProductTypes "../types/product";
import CommonTypes "../types/common";

module {
  public type Product = ProductTypes.Product;
  public type Review = ProductTypes.Review;
  public type ProductId = CommonTypes.ProductId;
  public type SearchFilter = CommonTypes.SearchFilter;

  public func listAll(products : List.List<Product>) : [Product] {
    products.toArray()
  };

  public func getById(products : List.List<Product>, id : ProductId) : ?Product {
    products.find(func(p) { p.id == id })
  };

  public func search(products : List.List<Product>, filter : SearchFilter) : [Product] {
    let result = products.values();

    // Filter by search term
    let filtered = switch (filter.searchTerm) {
      case (?term) {
        let lower = term.toLower();
        result.filter(func(p) {
          p.title.toLower().contains(#text lower) or
          p.description.toLower().contains(#text lower) or
          p.category.toLower().contains(#text lower)
        })
      };
      case null result;
    };

    // Filter by category
    let byCat = switch (filter.category) {
      case (?cat) filtered.filter(func(p) { p.category == cat });
      case null filtered;
    };

    // Filter by minPrice
    let byMinPrice = switch (filter.minPrice) {
      case (?minP) byCat.filter(func(p) { p.price >= minP });
      case null byCat;
    };

    // Filter by maxPrice
    let byMaxPrice = switch (filter.maxPrice) {
      case (?maxP) byMinPrice.filter(func(p) { p.price <= maxP });
      case null byMinPrice;
    };

    // Filter by minRating
    let byRating = switch (filter.minRating) {
      case (?minR) byMaxPrice.filter(func(p) { p.rating.average >= minR });
      case null byMaxPrice;
    };

    let arr = byRating.toArray();

    // Sort
    switch (filter.sortBy) {
      case (? #PriceAsc) {
        arr.sort(func(a, b) {
          if (a.price < b.price) #less
          else if (a.price > b.price) #greater
          else #equal
        })
      };
      case (? #PriceDesc) {
        arr.sort(func(a, b) {
          if (a.price > b.price) #less
          else if (a.price < b.price) #greater
          else #equal
        })
      };
      case (? #Newest) {
        arr.sort(func(a, b) {
          if (a.createdAt > b.createdAt) #less
          else if (a.createdAt < b.createdAt) #greater
          else #equal
        })
      };
      case (? #Rating) {
        arr.sort(func(a, b) {
          if (a.rating.average > b.rating.average) #less
          else if (a.rating.average < b.rating.average) #greater
          else #equal
        })
      };
      case null arr;
    }
  };

  public func listCategories(products : List.List<Product>) : [Text] {
    let seen = List.empty<Text>();
    products.forEach(func(p) {
      if (not seen.any(func(c) { c == p.category })) {
        seen.add(p.category)
      }
    });
    seen.toArray()
  };

  public func getReviews(reviews : Map.Map<ProductId, List.List<Review>>, productId : ProductId) : [Review] {
    switch (reviews.get(productId)) {
      case (?list) list.toArray();
      case null [];
    }
  };

  public func seedProducts(products : List.List<Product>, nextId : Nat) : Nat {
    let now = Time.now();
    let id = nextId;

    let items : [Product] = [
      // Smartphones
      {
        id = id;
        title = "iPhone 15 Pro Max";
        category = "Smartphones";
        description = "The most powerful iPhone ever, featuring the A17 Pro chip, titanium design, and a 48MP main camera system. Experience pro-level performance with Action Button customization.";
        price = 1199.99;
        images = [
          "https://images.unsplash.com/photo-1696446702183-079d24d23400?w=800",
          "https://images.unsplash.com/photo-1678958526120-e33b29c25ef5?w=800",
          "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800"
        ];
        rating = { average = 4.8; count = 2340 };
        inventoryBadge = ? #BestSeller;
        specifications = [
          { key = "Processor"; value = "Apple A17 Pro" },
          { key = "Display"; value = "6.7\" Super Retina XDR OLED" },
          { key = "RAM"; value = "8 GB" },
          { key = "Storage"; value = "256 GB" },
          { key = "Camera"; value = "48MP + 12MP + 12MP" },
          { key = "Battery"; value = "4422 mAh" },
          { key = "OS"; value = "iOS 17" }
        ];
        inStock = true;
        createdAt = now;
      },
      {
        id = id + 1;
        title = "Samsung Galaxy S24 Ultra";
        category = "Smartphones";
        description = "Samsung's flagship with built-in S Pen, 200MP camera, and Snapdragon 8 Gen 3. A powerhouse for productivity and creative work with AI-enhanced features.";
        price = 1299.99;
        images = [
          "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=800",
          "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800",
          "https://images.unsplash.com/photo-1581993192873-ca53e24e0694?w=800"
        ];
        rating = { average = 4.7; count = 1890 };
        inventoryBadge = ? #NewArrival;
        specifications = [
          { key = "Processor"; value = "Snapdragon 8 Gen 3" },
          { key = "Display"; value = "6.8\" Dynamic AMOLED 2X" },
          { key = "RAM"; value = "12 GB" },
          { key = "Storage"; value = "256 GB" },
          { key = "Camera"; value = "200MP + 12MP + 50MP + 10MP" },
          { key = "Battery"; value = "5000 mAh" },
          { key = "OS"; value = "Android 14" }
        ];
        inStock = true;
        createdAt = now;
      },
      {
        id = id + 2;
        title = "Google Pixel 8 Pro";
        category = "Smartphones";
        description = "Google's AI-first smartphone with Tensor G3 chip. Features Magic Eraser, Photo Unblur, and 7 years of OS and security updates for unmatched longevity.";
        price = 999.99;
        images = [
          "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800",
          "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800",
          "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=800"
        ];
        rating = { average = 4.6; count = 987 };
        inventoryBadge = null;
        specifications = [
          { key = "Processor"; value = "Google Tensor G3" },
          { key = "Display"; value = "6.7\" LTPO OLED" },
          { key = "RAM"; value = "12 GB" },
          { key = "Storage"; value = "128 GB" },
          { key = "Camera"; value = "50MP + 48MP + 48MP" },
          { key = "Battery"; value = "5050 mAh" },
          { key = "OS"; value = "Android 14" }
        ];
        inStock = true;
        createdAt = now;
      },
      // Laptops
      {
        id = id + 3;
        title = "MacBook Pro 16\" M3 Max";
        category = "Laptops";
        description = "The ultimate pro laptop with M3 Max chip delivering unprecedented performance. Up to 22 hours battery life, stunning Liquid Retina XDR display, and all the ports you need.";
        price = 3499.99;
        images = [
          "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800",
          "https://images.unsplash.com/photo-1611186871525-64d3b9c71b1d?w=800",
          "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800"
        ];
        rating = { average = 4.9; count = 1567 };
        inventoryBadge = ? #BestSeller;
        specifications = [
          { key = "Processor"; value = "Apple M3 Max (16-core)" },
          { key = "Display"; value = "16.2\" Liquid Retina XDR" },
          { key = "RAM"; value = "48 GB Unified" },
          { key = "Storage"; value = "1 TB SSD" },
          { key = "GPU"; value = "40-core GPU" },
          { key = "Battery"; value = "Up to 22 hours" },
          { key = "OS"; value = "macOS Sonoma" }
        ];
        inStock = true;
        createdAt = now;
      },
      {
        id = id + 4;
        title = "Dell XPS 15 OLED";
        category = "Laptops";
        description = "Premium Windows laptop with gorgeous OLED display, Intel Core i9 processor, and RTX 4070 GPU. Perfect for creative professionals who need Windows flexibility.";
        price = 2299.99;
        images = [
          "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800",
          "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800",
          "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800"
        ];
        rating = { average = 4.5; count = 823 };
        inventoryBadge = null;
        specifications = [
          { key = "Processor"; value = "Intel Core i9-13900H" },
          { key = "Display"; value = "15.6\" 3.5K OLED Touch" },
          { key = "RAM"; value = "32 GB DDR5" },
          { key = "Storage"; value = "1 TB NVMe SSD" },
          { key = "GPU"; value = "NVIDIA RTX 4070" },
          { key = "Battery"; value = "86 Wh" },
          { key = "OS"; value = "Windows 11 Pro" }
        ];
        inStock = true;
        createdAt = now;
      },
      {
        id = id + 5;
        title = "Lenovo ThinkPad X1 Carbon";
        category = "Laptops";
        description = "Ultra-lightweight business laptop weighing just 1.12 kg with military-grade durability. 12th-gen Intel processor, all-day battery, and exceptional keyboard for power users.";
        price = 1699.99;
        images = [
          "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800",
          "https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=800",
          "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=800"
        ];
        rating = { average = 4.6; count = 1102 };
        inventoryBadge = null;
        specifications = [
          { key = "Processor"; value = "Intel Core i7-1365U" },
          { key = "Display"; value = "14\" WUXGA IPS Anti-Glare" },
          { key = "RAM"; value = "16 GB LPDDR5" },
          { key = "Storage"; value = "512 GB SSD" },
          { key = "Weight"; value = "1.12 kg" },
          { key = "Battery"; value = "Up to 15 hours" },
          { key = "OS"; value = "Windows 11 Pro" }
        ];
        inStock = true;
        createdAt = now;
      },
      // Headphones
      {
        id = id + 6;
        title = "Sony WH-1000XM5";
        category = "Headphones";
        description = "Industry-leading noise cancellation with 30-hour battery life and crystal-clear hands-free calling. Soft-fit leather for all-day comfort during your longest sessions.";
        price = 349.99;
        images = [
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
          "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800",
          "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800"
        ];
        rating = { average = 4.8; count = 3210 };
        inventoryBadge = ? #BestSeller;
        specifications = [
          { key = "Type"; value = "Over-ear Wireless" },
          { key = "Noise Cancellation"; value = "Active (ANC)" },
          { key = "Battery Life"; value = "30 hours" },
          { key = "Driver Size"; value = "30 mm" },
          { key = "Bluetooth"; value = "5.2" },
          { key = "Weight"; value = "250 g" },
          { key = "Charging"; value = "USB-C, 3.5mm" }
        ];
        inStock = true;
        createdAt = now;
      },
      {
        id = id + 7;
        title = "Apple AirPods Pro 2nd Gen";
        category = "Headphones";
        description = "The world's most popular earbuds with up to 2x more Active Noise Cancellation. Personalized Spatial Audio with dynamic head tracking and Adaptive Transparency.";
        price = 249.99;
        images = [
          "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=800",
          "https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?w=800",
          "https://images.unsplash.com/photo-1627384113743-6bd5a479fffd?w=800"
        ];
        rating = { average = 4.7; count = 4521 };
        inventoryBadge = ? #BestSeller;
        specifications = [
          { key = "Type"; value = "In-ear True Wireless" },
          { key = "Noise Cancellation"; value = "Active (ANC)" },
          { key = "Battery Life"; value = "6 hours (30 with case)" },
          { key = "Chip"; value = "Apple H2" },
          { key = "Water Resistance"; value = "IPX4" },
          { key = "Connectivity"; value = "Bluetooth 5.3" },
          { key = "Charging"; value = "Lightning / MagSafe" }
        ];
        inStock = true;
        createdAt = now;
      },
      {
        id = id + 8;
        title = "Bose QuietComfort 45";
        category = "Headphones";
        description = "Legendary Bose comfort meets world-class noise cancellation. Quiet Mode blocks distractions and Aware Mode keeps you connected to the world around you.";
        price = 279.99;
        images = [
          "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800",
          "https://images.unsplash.com/photo-1624969862644-791f3dc98927?w=800",
          "https://images.unsplash.com/photo-1593359677879-a4bb92f4834c?w=800"
        ];
        rating = { average = 4.6; count = 1876 };
        inventoryBadge = null;
        specifications = [
          { key = "Type"; value = "Over-ear Wireless" },
          { key = "Noise Cancellation"; value = "Active (ANC)" },
          { key = "Battery Life"; value = "24 hours" },
          { key = "Bluetooth"; value = "5.1" },
          { key = "Weight"; value = "238 g" },
          { key = "Charging"; value = "USB-C" },
          { key = "Voice Assistant"; value = "Alexa, Google Assistant" }
        ];
        inStock = true;
        createdAt = now;
      },
      // Tablets
      {
        id = id + 9;
        title = "iPad Pro 12.9\" M2";
        category = "Tablets";
        description = "The most advanced iPad ever with M2 chip, stunning Liquid Retina XDR display, and Apple Pencil hover. Connect to the world and your studio with Thunderbolt and Wi-Fi 6E.";
        price = 1099.99;
        images = [
          "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800",
          "https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?w=800",
          "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=800"
        ];
        rating = { average = 4.8; count = 2109 };
        inventoryBadge = null;
        specifications = [
          { key = "Processor"; value = "Apple M2" },
          { key = "Display"; value = "12.9\" Liquid Retina XDR" },
          { key = "RAM"; value = "8 GB" },
          { key = "Storage"; value = "256 GB" },
          { key = "Camera"; value = "12MP Wide + 10MP Ultra Wide" },
          { key = "Battery"; value = "Up to 10 hours" },
          { key = "OS"; value = "iPadOS 17" }
        ];
        inStock = true;
        createdAt = now;
      },
      {
        id = id + 10;
        title = "Samsung Galaxy Tab S9 Ultra";
        category = "Tablets";
        description = "Samsung's most immersive tablet with a massive 14.6\" Dynamic AMOLED 2X display and included S Pen. Designed for creators with PC-level multitasking and DeX mode.";
        price = 1099.99;
        images = [
          "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800",
          "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800",
          "https://images.unsplash.com/photo-1623126908029-58cb08a2b272?w=800"
        ];
        rating = { average = 4.7; count = 1345 };
        inventoryBadge = ? #NewArrival;
        specifications = [
          { key = "Processor"; value = "Snapdragon 8 Gen 2" },
          { key = "Display"; value = "14.6\" Dynamic AMOLED 2X" },
          { key = "RAM"; value = "12 GB" },
          { key = "Storage"; value = "256 GB" },
          { key = "Camera"; value = "13MP + 8MP rear, 12MP + 12MP front" },
          { key = "Battery"; value = "11200 mAh" },
          { key = "OS"; value = "Android 13" }
        ];
        inStock = true;
        createdAt = now;
      },
      // Cameras
      {
        id = id + 11;
        title = "Sony A7R V Mirrorless";
        category = "Cameras";
        description = "61MP full-frame sensor with AI-based autofocus covering 693 phase-detect points. The ultimate camera for landscape, portrait, and commercial photography professionals.";
        price = 3899.99;
        images = [
          "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800",
          "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800",
          "https://images.unsplash.com/photo-1452780212461-4a3d9c6db0e0?w=800"
        ];
        rating = { average = 4.9; count = 654 };
        inventoryBadge = ? #NewArrival;
        specifications = [
          { key = "Sensor"; value = "61MP Full-Frame BSI CMOS" },
          { key = "ISO Range"; value = "100-32000 (expandable)" },
          { key = "Autofocus"; value = "693-point Phase Detect" },
          { key = "Video"; value = "8K RAW, 4K120fps" },
          { key = "Stabilization"; value = "8-stop 5-axis IBIS" },
          { key = "Mount"; value = "Sony E-mount" },
          { key = "Battery Life"; value = "530 shots" }
        ];
        inStock = true;
        createdAt = now;
      },
      {
        id = id + 12;
        title = "Canon EOS R6 Mark II";
        category = "Cameras";
        description = "40fps continuous shooting with Dual Pixel CMOS AF II and in-body image stabilization. A versatile hybrid camera for both stills and cinema-quality 6K RAW video.";
        price = 2499.99;
        images = [
          "https://images.unsplash.com/photo-1495707902641-75cac588d2e9?w=800",
          "https://images.unsplash.com/photo-1568708167525-d817f10c4c34?w=800",
          "https://images.unsplash.com/photo-1422433555807-2559a27433bd?w=800"
        ];
        rating = { average = 4.7; count = 897 };
        inventoryBadge = null;
        specifications = [
          { key = "Sensor"; value = "24.2MP Full-Frame CMOS" },
          { key = "ISO Range"; value = "100-102400" },
          { key = "Burst Speed"; value = "40fps Electronic" },
          { key = "Video"; value = "6K RAW, 4K60fps" },
          { key = "Stabilization"; value = "8-stop 5-axis IBIS" },
          { key = "Mount"; value = "Canon RF" },
          { key = "Battery Life"; value = "450 shots" }
        ];
        inStock = true;
        createdAt = now;
      },
      {
        id = id + 13;
        title = "DJI Osmo Pocket 3";
        category = "Cameras";
        description = "Pocket-sized cinema camera with a 1-inch CMOS sensor and 4K/120fps recording. Built-in 3-axis stabilization and ActiveTrack make professional content creation effortless.";
        price = 519.99;
        images = [
          "https://images.unsplash.com/photo-1567634024022-3dbb9d3ce45a?w=800",
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800",
          "https://images.unsplash.com/photo-1589793907316-f94025b46850?w=800"
        ];
        rating = { average = 4.6; count = 1230 };
        inventoryBadge = ? #NewArrival;
        specifications = [
          { key = "Sensor"; value = "1-inch CMOS" },
          { key = "Video"; value = "4K/120fps" },
          { key = "Stabilization"; value = "3-axis Gimbal" },
          { key = "Display"; value = "2\" Touchscreen" },
          { key = "Battery Life"; value = "116 min (4K30)" },
          { key = "Storage"; value = "microSD (up to 1TB)" },
          { key = "Weight"; value = "179 g" }
        ];
        inStock = true;
        createdAt = now;
      },
      // Accessories
      {
        id = id + 14;
        title = "Apple Watch Ultra 2";
        category = "Accessories";
        description = "The most rugged and capable Apple Watch for extreme athletes and adventurers. Titanium case, dual-frequency GPS, and 60-hour battery life for the most demanding expeditions.";
        price = 799.99;
        images = [
          "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800",
          "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800",
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800"
        ];
        rating = { average = 4.8; count = 1789 };
        inventoryBadge = ? #BestSeller;
        specifications = [
          { key = "Case"; value = "49mm Titanium" },
          { key = "Display"; value = "Ultra Retina LTPO OLED" },
          { key = "GPS"; value = "Dual-frequency L1 + L5" },
          { key = "Battery Life"; value = "60 hours (low power)" },
          { key = "Water Resistance"; value = "100m WR-100" },
          { key = "Chip"; value = "Apple S9" },
          { key = "Connectivity"; value = "LTE, Wi-Fi, Bluetooth 5.3" }
        ];
        inStock = true;
        createdAt = now;
      },
      {
        id = id + 15;
        title = "Logitech MX Master 3S";
        category = "Accessories";
        description = "The ultimate precision mouse with ultra-fast MagSpeed electromagnetic scrolling, 8K DPI sensor, and customizable buttons. Works across multiple computers seamlessly.";
        price = 99.99;
        images = [
          "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800",
          "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800",
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800"
        ];
        rating = { average = 4.7; count = 3456 };
        inventoryBadge = ? #BestSeller;
        specifications = [
          { key = "DPI"; value = "200-8000 DPI" },
          { key = "Scrolling"; value = "MagSpeed Electromagnetic" },
          { key = "Buttons"; value = "7 customizable" },
          { key = "Battery Life"; value = "70 days" },
          { key = "Connectivity"; value = "Bluetooth, USB Receiver" },
          { key = "Compatibility"; value = "Windows, macOS, Linux" },
          { key = "Weight"; value = "141 g" }
        ];
        inStock = true;
        createdAt = now;
      },
      {
        id = id + 16;
        title = "Samsung 49\" Odyssey G9 Monitor";
        category = "Accessories";
        description = "Dual QHD super ultra-wide curved gaming monitor with 240Hz refresh rate and 1ms response time. NVIDIA G-Sync and AMD FreeSync Premium Pro for tear-free gaming.";
        price = 1299.99;
        images = [
          "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800",
          "https://images.unsplash.com/photo-1593640495253-23196b27a87f?w=800",
          "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?w=800"
        ];
        rating = { average = 4.5; count = 789 };
        inventoryBadge = ? #LowStock;
        specifications = [
          { key = "Size"; value = "49\" Curved (1800R)" },
          { key = "Resolution"; value = "5120x1440 DQHD" },
          { key = "Refresh Rate"; value = "240 Hz" },
          { key = "Response Time"; value = "1ms GtG" },
          { key = "Panel"; value = "VA" },
          { key = "Sync"; value = "G-Sync + FreeSync Premium Pro" },
          { key = "Brightness"; value = "1000 nits (HDR)" }
        ];
        inStock = true;
        createdAt = now;
      },
      {
        id = id + 17;
        title = "Anker 737 Power Bank 24000mAh";
        category = "Accessories";
        description = "140W ultra-high-capacity power bank that can charge a MacBook Pro in 1.5 hours. Smart digital display shows input/output wattage and time to full charge.";
        price = 149.99;
        images = [
          "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800",
          "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800",
          "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800"
        ];
        rating = { average = 4.6; count = 2134 };
        inventoryBadge = null;
        specifications = [
          { key = "Capacity"; value = "24000 mAh / 87 Wh" },
          { key = "Max Output"; value = "140W USB-C" },
          { key = "Ports"; value = "2x USB-C, 1x USB-A" },
          { key = "Recharge Time"; value = "1.5 hours (140W in)" },
          { key = "Pass-through"; value = "Yes" },
          { key = "Display"; value = "Smart Digital LCD" },
          { key = "Weight"; value = "439 g" }
        ];
        inStock = true;
        createdAt = now;
      },
      {
        id = id + 18;
        title = "Razer BlackWidow V4 Pro";
        category = "Accessories";
        description = "Flagship mechanical keyboard with Razer Yellow linear switches for ultra-fast actuation. Per-key RGB Chroma lighting, wireless tri-mode connectivity, and a magnetic wrist rest.";
        price = 229.99;
        images = [
          "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=800",
          "https://images.unsplash.com/photo-1595225476474-0a8c05e27e8e?w=800",
          "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800"
        ];
        rating = { average = 4.5; count = 987 };
        inventoryBadge = null;
        specifications = [
          { key = "Switches"; value = "Razer Yellow (Linear)" },
          { key = "Actuation Force"; value = "45 g" },
          { key = "Connectivity"; value = "Wireless 2.4GHz, Bluetooth, USB" },
          { key = "Battery Life"; value = "200 hours" },
          { key = "Backlight"; value = "Per-key RGB Chroma" },
          { key = "Anti-ghosting"; value = "Full N-key rollover" },
          { key = "Wrist Rest"; value = "Magnetic Leatherette" }
        ];
        inStock = true;
        createdAt = now;
      },
      {
        id = id + 19;
        title = "JBL Charge 5 Portable Speaker";
        category = "Accessories";
        description = "IP67 waterproof Bluetooth speaker with 20 hours playtime and a built-in power bank to charge your devices. Loud stereo sound with JBL Pro Sound and deep bass.";
        price = 179.99;
        images = [
          "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800",
          "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=800",
          "https://images.unsplash.com/photo-1563296291-22dd36dbddcc?w=800"
        ];
        rating = { average = 4.6; count = 2876 };
        inventoryBadge = ? #LowStock;
        specifications = [
          { key = "Output Power"; value = "40W RMS" },
          { key = "Battery Life"; value = "20 hours" },
          { key = "Waterproof"; value = "IP67" },
          { key = "Bluetooth"; value = "5.1" },
          { key = "Frequency Response"; value = "65Hz - 20kHz" },
          { key = "USB Charging Out"; value = "Yes" },
          { key = "Weight"; value = "960 g" }
        ];
        inStock = true;
        createdAt = now;
      },
      {
        id = id + 20;
        title = "Meta Quest 3 VR Headset";
        category = "Accessories";
        description = "The most powerful Meta Quest yet with mixed reality, pancake lenses, and Snapdragon XR2 Gen 2 chip. Experience breakthrough gaming, fitness, and entertainment in full-color passthrough.";
        price = 499.99;
        images = [
          "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=800",
          "https://images.unsplash.com/photo-1592478411213-6153e4ebc696?w=800",
          "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800"
        ];
        rating = { average = 4.7; count = 1543 };
        inventoryBadge = ? #NewArrival;
        specifications = [
          { key = "Processor"; value = "Snapdragon XR2 Gen 2" },
          { key = "Display"; value = "2064x2208 per eye LCD" },
          { key = "Storage"; value = "128 GB" },
          { key = "RAM"; value = "8 GB" },
          { key = "Battery Life"; value = "2-3 hours" },
          { key = "Controllers"; value = "Touch Plus Wireless" },
          { key = "Passthrough"; value = "Full Color Mixed Reality" }
        ];
        inStock = true;
        createdAt = now;
      },
    ];

    for (item in items.vals()) {
      products.add(item);
    };

    id + items.size()
  };

  public func seedReviews(reviews : Map.Map<ProductId, List.List<Review>>) {
    let now = Time.now();
    let oneDay : Int = 86_400_000_000_000;

    let allReviews : [(ProductId, [Review])] = [
      (0, [
        { productId = 0; reviewerName = "Alex M."; rating = 5; comment = "Absolutely stunning phone. The titanium build quality is unreal, and the camera takes the best photos I've ever seen on a smartphone."; date = now - (oneDay * 5) },
        { productId = 0; reviewerName = "Sarah K."; rating = 5; comment = "Battery life improved a lot over previous models. Action button is more useful than I expected!"; date = now - (oneDay * 10) },
        { productId = 0; reviewerName = "James T."; rating = 4; comment = "Fantastic phone but the price is very steep. Performance is flawless though."; date = now - (oneDay * 15) },
      ]),
      (1, [
        { productId = 1; reviewerName = "Lisa P."; rating = 5; comment = "The S Pen integration is incredible. I use it for sketching and note-taking all day long. Galaxy AI features are genuinely useful."; date = now - (oneDay * 3) },
        { productId = 1; reviewerName = "Chris R."; rating = 5; comment = "Best Android phone I've ever owned. Screen is absolutely gorgeous at any brightness."; date = now - (oneDay * 7) },
        { productId = 1; reviewerName = "Emma W."; rating = 4; comment = "Amazing camera system — the 200MP shots are insane. Slightly heavy but I got used to it."; date = now - (oneDay * 12) },
      ]),
      (2, [
        { productId = 2; reviewerName = "David H."; rating = 5; comment = "Tensor G3 is fast and the AI features like Magic Eraser work perfectly. 7-year update promise sealed the deal."; date = now - (oneDay * 4) },
        { productId = 2; reviewerName = "Nina B."; rating = 4; comment = "Clean Android experience with excellent cameras. Highly recommend for anyone leaving iPhone."; date = now - (oneDay * 8) },
        { productId = 2; reviewerName = "Tom G."; rating = 5; comment = "Temperature sensing feature is a bonus. Photo quality is world-class."; date = now - (oneDay * 20) },
      ]),
      (3, [
        { productId = 3; reviewerName = "Rachel S."; rating = 5; comment = "M3 Max is a monster. Rendering 8K video files in Final Cut is almost instant. This laptop is worth every penny."; date = now - (oneDay * 2) },
        { productId = 3; reviewerName = "Marcus L."; rating = 5; comment = "Best laptop ever made. The battery lasts 16+ hours with real workloads."; date = now - (oneDay * 6) },
        { productId = 3; reviewerName = "Priya N."; rating = 5; comment = "Coming from a Windows laptop, the transition was smooth. The display is a work of art."; date = now - (oneDay * 18) },
      ]),
      (4, [
        { productId = 4; reviewerName = "Kevin O."; rating = 5; comment = "OLED display makes everything pop. RTX 4070 handles all my 3D modeling with ease."; date = now - (oneDay * 5) },
        { productId = 4; reviewerName = "Sophie M."; rating = 4; comment = "Great laptop but gets warm under heavy load. Performance is top-notch overall."; date = now - (oneDay * 11) },
        { productId = 4; reviewerName = "Brian C."; rating = 4; comment = "Excellent for video editing. Build quality is premium. Fan noise is manageable."; date = now - (oneDay * 22) },
      ]),
      (5, [
        { productId = 5; reviewerName = "Jennifer A."; rating = 5; comment = "Best laptop keyboard period. I type faster and more accurately than ever. The weight is unbelievably light."; date = now - (oneDay * 7) },
        { productId = 5; reviewerName = "Robert F."; rating = 5; comment = "Perfect business laptop. MIL-SPEC durability gives peace of mind traveling."; date = now - (oneDay * 14) },
        { productId = 5; reviewerName = "Yuki T."; rating = 4; comment = "Fingerprint reader works instantly. Screen could be brighter outdoors, but otherwise flawless."; date = now - (oneDay * 25) },
      ]),
      (6, [
        { productId = 6; reviewerName = "Anna V."; rating = 5; comment = "The noise cancellation is on a completely different level. I can hear nothing on my commute. Absolute must-buy."; date = now - (oneDay * 1) },
        { productId = 6; reviewerName = "Carlos M."; rating = 5; comment = "30-hour battery is real. Comfort is exceptional — wore them for 8 hours straight with no fatigue."; date = now - (oneDay * 9) },
        { productId = 6; reviewerName = "Fatima Z."; rating = 5; comment = "Sound quality is audiophile-grade. Multipoint Bluetooth works flawlessly between my phone and laptop."; date = now - (oneDay * 16) },
      ]),
      (7, [
        { productId = 7; reviewerName = "Ben H."; rating = 5; comment = "Spatial Audio is mind-blowing with Apple TV+. These fit perfectly and stay in during runs."; date = now - (oneDay * 3) },
        { productId = 7; reviewerName = "Isabella K."; rating = 5; comment = "ANC is fantastic and the transparency mode sounds completely natural. Best earbuds period."; date = now - (oneDay * 8) },
        { productId = 7; reviewerName = "Omar A."; rating = 4; comment = "Excellent sound quality. Slightly pricey but the experience justifies it for Apple users."; date = now - (oneDay * 13) },
      ]),
      (8, [
        { productId = 8; reviewerName = "Grace L."; rating = 5; comment = "Bose comfort is legendary. These headphones make long flights completely bearable."; date = now - (oneDay * 4) },
        { productId = 8; reviewerName = "Patrick D."; rating = 4; comment = "Amazing noise cancellation and incredibly comfortable. Sound signature is very balanced."; date = now - (oneDay * 10) },
        { productId = 8; reviewerName = "Mei X."; rating = 5; comment = "Best headphones for calls. Voice pickup is crystal clear and colleagues can't tell I'm remote."; date = now - (oneDay * 17) },
      ]),
      (9, [
        { productId = 9; reviewerName = "Liam B."; rating = 5; comment = "Using this for digital art with Apple Pencil and it's a game changer. The display color accuracy is exceptional."; date = now - (oneDay * 6) },
        { productId = 9; reviewerName = "Zoe R."; rating = 5; comment = "Replaced my laptop for most tasks. The M2 handles everything I throw at it effortlessly."; date = now - (oneDay * 11) },
        { productId = 9; reviewerName = "Ethan C."; rating = 4; comment = "Incredible device but very expensive with keyboard and Pencil. Absolutely worth it for professionals."; date = now - (oneDay * 19) },
      ]),
      (10, [
        { productId = 10; reviewerName = "Hannah J."; rating = 5; comment = "14.6-inch display is immersive beyond belief. DeX mode is a real productivity booster."; date = now - (oneDay * 2) },
        { productId = 10; reviewerName = "Noah P."; rating = 5; comment = "S Pen included in the box is a huge plus. Drawing and note-taking feel natural on this screen."; date = now - (oneDay * 7) },
        { productId = 10; reviewerName = "Olivia S."; rating = 4; comment = "Heavy compared to iPad but the screen makes up for it. Best Android tablet available."; date = now - (oneDay * 14) },
      ]),
      (11, [
        { productId = 11; reviewerName = "Viktor R."; rating = 5; comment = "61MP resolution captures incredible detail. The AI-based AF tracks subjects better than any camera I've used."; date = now - (oneDay * 5) },
        { productId = 11; reviewerName = "Amelia F."; rating = 5; comment = "Landscape images are breathtaking. IBIS is so effective I rarely need a tripod anymore."; date = now - (oneDay * 10) },
        { productId = 11; reviewerName = "Diego M."; rating = 5; comment = "8K video quality is cinema-level. Worth every cent for professional work."; date = now - (oneDay * 21) },
      ]),
      (12, [
        { productId = 12; reviewerName = "Laura H."; rating = 5; comment = "40fps continuous shooting is incredible for wildlife photography. AF locks on instantly."; date = now - (oneDay * 3) },
        { productId = 12; reviewerName = "Samuel W."; rating = 4; comment = "Great hybrid camera, excellent for both photo and video. 4K120fps is stunning."; date = now - (oneDay * 9) },
        { productId = 12; reviewerName = "Chloe T."; rating = 5; comment = "Dual card slots and weather sealing make this reliable for any conditions."; date = now - (oneDay * 15) },
      ]),
      (13, [
        { productId = 13; reviewerName = "Ryan M."; rating = 5; comment = "Most portable professional camera I've ever used. 1-inch sensor quality rivals my full-size cameras."; date = now - (oneDay * 4) },
        { productId = 13; reviewerName = "Natasha B."; rating = 5; comment = "Perfect for travel content creation. The stabilization is remarkably smooth even while walking."; date = now - (oneDay * 8) },
        { productId = 13; reviewerName = "Felix K."; rating = 4; comment = "Small but mighty. Subject tracking in ActiveTrack mode is impressive and very reliable."; date = now - (oneDay * 16) },
      ]),
      (14, [
        { productId = 14; reviewerName = "Sophia L."; rating = 5; comment = "Used it on a marathon and it tracked every metric perfectly. Titanium build feels incredibly premium."; date = now - (oneDay * 5) },
        { productId = 14; reviewerName = "Jake R."; rating = 5; comment = "60-hour battery with GPS on is extraordinary. A genuine expedition watch."; date = now - (oneDay * 11) },
        { productId = 14; reviewerName = "Mia O."; rating = 4; comment = "Dual-frequency GPS is crazy accurate. Display visibility in sunlight is exceptional."; date = now - (oneDay * 17) },
      ]),
      (15, [
        { productId = 15; reviewerName = "Tyler S."; rating = 5; comment = "MagSpeed scrolling is addictive. Once you experience it, regular scroll wheels feel broken."; date = now - (oneDay * 2) },
        { productId = 15; reviewerName = "Emma D."; rating = 5; comment = "Ergonomics are perfect for long work sessions. No wrist strain even after 10+ hours."; date = now - (oneDay * 7) },
        { productId = 15; reviewerName = "Lucas P."; rating = 5; comment = "App-specific button customization through Logi Options+ is a huge productivity boost."; date = now - (oneDay * 13) },
      ]),
      (16, [
        { productId = 16; reviewerName = "Nathan A."; rating = 5; comment = "Absolutely massive and completely immersive for gaming. 240Hz makes everything buttery smooth."; date = now - (oneDay * 6) },
        { productId = 16; reviewerName = "Ava K."; rating = 4; comment = "Incredible for productivity with the ultra-wide real estate. G-Sync eliminates all tearing."; date = now - (oneDay * 12) },
        { productId = 16; reviewerName = "Isaac W."; rating = 4; comment = "Setup was a bit complex but the end result is stunning. Best gaming monitor money can buy."; date = now - (oneDay * 20) },
      ]),
      (17, [
        { productId = 17; reviewerName = "Ella B."; rating = 5; comment = "Charges my MacBook Pro at full speed. Display showing exact watts is incredibly useful."; date = now - (oneDay * 3) },
        { productId = 17; reviewerName = "Oliver N."; rating = 5; comment = "Saved me on a long flight. Charged my laptop and phone simultaneously without breaking a sweat."; date = now - (oneDay * 9) },
        { productId = 17; reviewerName = "Charlotte R."; rating = 4; comment = "Heavy but the capacity justifies it. Recharges insanely fast with the 140W input."; date = now - (oneDay * 18) },
      ]),
      (18, [
        { productId = 18; reviewerName = "Jackson M."; rating = 5; comment = "Razer Yellow switches are perfect — fast, quiet, and satisfying to type on."; date = now - (oneDay * 4) },
        { productId = 18; reviewerName = "Luna T."; rating = 4; comment = "200-hour wireless battery is incredibly reliable. Chroma RGB looks amazing in the dark."; date = now - (oneDay * 10) },
        { productId = 18; reviewerName = "Aiden C."; rating = 5; comment = "Solid construction and the wrist rest is genuinely comfortable. Perfect for marathon gaming sessions."; date = now - (oneDay * 19) },
      ]),
      (19, [
        { productId = 19; reviewerName = "Penelope H."; rating = 5; comment = "Massive bass output from a compact speaker. IP67 means I use it poolside without worry."; date = now - (oneDay * 2) },
        { productId = 19; reviewerName = "Sebastian K."; rating = 5; comment = "PartyBoost feature lets me link two together for real stereo. Sound quality is outstanding."; date = now - (oneDay * 7) },
        { productId = 19; reviewerName = "Abigail W."; rating = 4; comment = "20-hour battery is accurate. The ability to charge other devices from it is a smart bonus."; date = now - (oneDay * 15) },
      ]),
      (20, [
        { productId = 20; reviewerName = "Henry L."; rating = 5; comment = "Mixed reality passthrough is stunning — you can actually see your real environment clearly."; date = now - (oneDay * 1) },
        { productId = 20; reviewerName = "Victoria S."; rating = 5; comment = "Massively upgraded over Quest 2. Games look and feel next-generation. The pancake lenses are crisp."; date = now - (oneDay * 6) },
        { productId = 20; reviewerName = "Leo M."; rating = 4; comment = "Best standalone VR headset available. Game library is rich and the Touch Plus controllers feel responsive."; date = now - (oneDay * 14) },
      ]),
    ];

    for ((productId, reviewList) in allReviews.vals()) {
      let list = List.fromArray<Review>(reviewList);
      reviews.add(productId, list);
    };
  };
};
