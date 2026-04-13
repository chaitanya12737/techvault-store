import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { SAMPLE_PRODUCTS } from "@/hooks/useProducts";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Search,
  Settings,
  ShoppingCart,
  User,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function Header() {
  const { totalCount, openCart } = useCart();
  const { isAuthenticated, logout, profile } = useAuth();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const navigate = useNavigate();
  const searchRef = useRef<HTMLInputElement>(null);
  const accountMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        accountMenuRef.current &&
        !accountMenuRef.current.contains(e.target as Node)
      ) {
        setAccountMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const suggestions =
    searchTerm.length > 1
      ? SAMPLE_PRODUCTS.filter((p) =>
          p.title.toLowerCase().includes(searchTerm.toLowerCase()),
        ).slice(0, 5)
      : [];

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate({
        to: "/products",
        search: {
          q: searchTerm.trim(),
          category: undefined,
          sortBy: undefined,
          minPrice: undefined,
          maxPrice: undefined,
          minRating: undefined,
        },
      });
      setSearchOpen(false);
      setSearchTerm("");
    }
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/products", label: "Products" },
  ];

  return (
    <header
      data-ocid="main-header"
      className="sticky top-0 z-50 bg-card border-b border-border shadow-subtle"
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
        >
          <div className="flex items-center justify-center w-8 h-8 rounded-md bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors-fast">
            <Zap size={16} className="text-primary" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight text-foreground">
            Tech<span className="text-gradient-blue">Vault</span>
          </span>
        </Link>

        {/* Desktop Search */}
        <div className="hidden md:flex flex-1 max-w-md relative">
          <form onSubmit={handleSearch} className="w-full">
            <div className="relative">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
              />
              <Input
                ref={searchRef}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products…"
                data-ocid="search-bar"
                className="pl-9 bg-secondary border-border h-9 text-sm focus-visible:ring-ring focus-visible:ring-1"
              />
            </div>
          </form>
          {suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-lg shadow-elevated overflow-hidden z-50 animate-slide-up">
              {suggestions.map((p) => (
                <button
                  type="button"
                  key={p.id}
                  data-ocid="search-suggestion"
                  className="w-full flex items-center gap-3 px-3 py-2 text-left hover:bg-muted transition-colors-fast"
                  onClick={() => {
                    navigate({
                      to: "/products/$productId",
                      params: { productId: String(p.id) },
                    });
                    setSearchTerm("");
                  }}
                >
                  <img
                    src={p.images[0]}
                    alt=""
                    className="w-8 h-8 rounded object-cover bg-muted/40"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        "/assets/images/placeholder.svg";
                    }}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-display font-medium text-foreground truncate">
                      {p.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {p.category}
                    </p>
                  </div>
                  <span className="ml-auto text-sm font-mono font-semibold text-foreground shrink-0">
                    $
                    {p.price.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              data-ocid={`nav-${link.label.toLowerCase()}`}
              className="px-3 py-1.5 text-sm font-display font-medium text-muted-foreground hover:text-foreground rounded-md hover:bg-muted transition-colors-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              activeProps={{ className: "text-foreground bg-muted" }}
              activeOptions={{ exact: link.to === "/" }}
            >
              {link.label}
            </Link>
          ))}
          {isAuthenticated ? (
            <div className="relative" ref={accountMenuRef}>
              <button
                type="button"
                data-ocid="nav-account"
                onClick={() => setAccountMenuOpen((o) => !o)}
                className="px-3 py-1.5 text-sm font-display font-medium text-muted-foreground hover:text-foreground rounded-md hover:bg-muted transition-colors-fast flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Account menu"
              >
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <User size={12} className="text-primary" />
                </div>
                <span className="max-w-[90px] truncate">
                  {profile?.displayName ?? "Account"}
                </span>
              </button>
              {accountMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 bg-popover border border-border rounded-xl shadow-elevated z-50 overflow-hidden">
                  <div className="px-3 py-2.5 border-b border-border">
                    <p className="text-xs font-display font-semibold text-foreground truncate">
                      {profile?.displayName}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {profile?.email}
                    </p>
                  </div>
                  <div className="py-1">
                    {(
                      [
                        {
                          to: "/account/dashboard",
                          label: "Dashboard",
                          icon: LayoutDashboard,
                        },
                        {
                          to: "/account/orders",
                          label: "Order History",
                          icon: Package,
                        },
                        {
                          to: "/account/dashboard",
                          label: "Settings",
                          icon: Settings,
                        },
                      ] as const
                    ).map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.label}
                          to={item.to}
                          onClick={() => setAccountMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors-fast"
                          data-ocid={`account-menu-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                        >
                          <Icon size={14} />
                          {item.label}
                        </Link>
                      );
                    })}
                  </div>
                  <div className="border-t border-border py-1">
                    <button
                      type="button"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        logout();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-destructive hover:bg-muted transition-colors-fast"
                      data-ocid="account-menu-logout"
                    >
                      <LogOut size={14} />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/account/login"
              search={{ returnUrl: undefined }}
              data-ocid="nav-account"
              className="px-3 py-1.5 text-sm font-display font-medium text-muted-foreground hover:text-foreground rounded-md hover:bg-muted transition-colors-fast flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <User size={15} />
              Sign In
            </Link>
          )}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Mobile search toggle */}
          <button
            type="button"
            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => setSearchOpen((o) => !o)}
            aria-label="Toggle search"
          >
            <Search size={18} />
          </button>

          {/* Cart button */}
          <button
            type="button"
            data-ocid="cart-icon"
            onClick={openCart}
            aria-label={`Cart, ${totalCount} items`}
            className="relative p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ShoppingCart size={18} />
            {totalCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center bg-primary text-primary-foreground text-[10px] font-mono font-bold rounded-full px-1 animate-fade-in">
                {totalCount > 99 ? "99+" : totalCount}
              </span>
            )}
          </button>

          {/* Mobile menu */}
          <button
            type="button"
            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            data-ocid="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      {searchOpen && (
        <div className="md:hidden border-t border-border px-4 py-3 animate-slide-up">
          <form onSubmit={handleSearch}>
            <div className="relative">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
              />
              <Input
                ref={searchRef}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products…"
                data-ocid="mobile-search-bar"
                className="pl-9 bg-secondary border-border h-9 text-sm"
              />
            </div>
          </form>
          {suggestions.length > 0 && (
            <div className="mt-1 bg-popover border border-border rounded-lg shadow-elevated overflow-hidden">
              {suggestions.map((p) => (
                <button
                  type="button"
                  key={p.id}
                  className="w-full flex items-center gap-3 px-3 py-2 text-left hover:bg-muted transition-colors-fast"
                  onClick={() => {
                    navigate({
                      to: "/products/$productId",
                      params: { productId: String(p.id) },
                    });
                    setSearchTerm("");
                    setSearchOpen(false);
                  }}
                >
                  <p className="text-sm font-display font-medium text-foreground truncate">
                    {p.title}
                  </p>
                  <span className="ml-auto text-sm font-mono font-semibold text-foreground shrink-0">
                    $
                    {p.price.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-border bg-card animate-slide-up">
          <div className="px-4 py-2 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center px-3 py-2.5 text-sm font-display font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors-fast"
                activeProps={{ className: "text-foreground bg-muted" }}
                activeOptions={{ exact: link.to === "/" }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to={isAuthenticated ? "/account/dashboard" : "/account/login"}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2.5 text-sm font-display font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors-fast"
            >
              <User size={15} />
              {isAuthenticated ? "My Account" : "Sign In"}
            </Link>
            {isAuthenticated && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  logout();
                }}
                className="w-full flex items-center gap-2 px-3 py-2.5 text-sm font-display font-medium text-destructive hover:bg-muted rounded-md transition-colors-fast"
                data-ocid="mobile-logout-btn"
              >
                <LogOut size={15} />
                Sign Out
              </button>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
