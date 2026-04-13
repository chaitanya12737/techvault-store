import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { Eye, EyeOff, Zap } from "lucide-react";
import { useState } from "react";

export default function LoginPage() {
  const { isAuthenticated, login, mockLogin } = useAuth();
  const navigate = useNavigate();
  const search = useSearch({ strict: false }) as { returnUrl?: string };
  const returnUrl = search.returnUrl ?? "/account/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isAuthenticated) {
    navigate({ to: returnUrl as "/" });
    return null;
  }

  const validate = () => {
    const e: typeof errors = {};
    if (!email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "Enter a valid email";
    if (!password) e.password = "Password is required";
    else if (password.length < 6)
      e.password = "Password must be at least 6 characters";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));
    const name = email
      .split("@")[0]
      .replace(/[._-]/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
    mockLogin(name, email);
    navigate({ to: returnUrl as "/" });
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 bg-background">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-card border border-border rounded-2xl p-8 shadow-elevated">
          {/* Logo */}
          <div className="flex flex-col items-center gap-3 mb-8">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20">
              <Zap size={22} className="text-primary" />
            </div>
            <div className="text-center">
              <h1 className="text-2xl font-display font-bold text-foreground">
                Welcome back to{" "}
                <span className="text-gradient-blue">TechVault</span>
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Sign in to your account
              </p>
            </div>
          </div>

          {/* Internet Identity */}
          <Button
            type="button"
            variant="outline"
            className="w-full mb-6 gap-2 border-border hover:bg-muted font-display"
            onClick={login}
            data-ocid="login-ii-btn"
          >
            <Zap size={15} className="text-primary" />
            Continue with Internet Identity
          </Button>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground font-body uppercase tracking-widest">
              or
            </span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Email / Password */}
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <Label
                htmlFor="email"
                className="text-sm font-display text-foreground"
              >
                Email address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => {
                  if (errors.email)
                    setErrors((p) => ({ ...p, email: undefined }));
                }}
                data-ocid="login-email"
                className="bg-secondary border-border h-10 focus-visible:ring-primary"
                autoComplete="email"
              />
              {errors.email && (
                <p className="text-xs text-destructive mt-1">{errors.email}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="password"
                className="text-sm font-display text-foreground"
              >
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => {
                    if (errors.password)
                      setErrors((p) => ({ ...p, password: undefined }));
                  }}
                  data-ocid="login-password"
                  className="bg-secondary border-border h-10 pr-10 focus-visible:ring-primary"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors-fast"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-destructive mt-1">
                  {errors.password}
                </p>
              )}
            </div>

            <Button
              type="submit"
              data-ocid="login-submit"
              className="w-full h-10 font-display font-semibold bg-primary hover:bg-primary/90 text-primary-foreground mt-2"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Signing in…" : "Sign In"}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Don&apos;t have an account?{" "}
            <Link
              to="/account/signup"
              className="text-primary hover:underline font-medium"
              data-ocid="login-signup-link"
            >
              Sign Up
            </Link>
          </p>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-4 font-body">
          Demo mode — any email &amp; password will work
        </p>
      </div>
    </div>
  );
}
