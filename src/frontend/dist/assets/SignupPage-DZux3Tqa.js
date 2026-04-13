import { Y as useAuth, q as useNavigate, r as reactExports, j as jsxRuntimeExports, Z as Zap, I as Input, B as Button, L as Link } from "./index-BYyOxG-Z.js";
import { L as Label } from "./label-hX4_y2_Z.js";
import { E as EyeOff, a as Eye } from "./eye-B8L83m9F.js";
function SignupPage() {
  const { isAuthenticated, mockLogin } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = reactExports.useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [errors, setErrors] = reactExports.useState({});
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [showConfirm, setShowConfirm] = reactExports.useState(false);
  const [isSubmitting, setIsSubmitting] = reactExports.useState(false);
  if (isAuthenticated) {
    navigate({ to: "/account/dashboard" });
    return null;
  }
  const set = (field) => (e) => setForm((p) => ({ ...p, [field]: e.target.value }));
  const clearError = (field) => () => setErrors((p) => ({ ...p, [field]: void 0 }));
  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    else if (form.name.trim().length < 2)
      e.name = "Name must be at least 2 characters";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 8)
      e.password = "Password must be at least 8 characters";
    if (!form.confirmPassword)
      e.confirmPassword = "Please confirm your password";
    else if (form.password !== form.confirmPassword)
      e.confirmPassword = "Passwords do not match";
    return e;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));
    mockLogin(form.name.trim(), form.email.trim());
    navigate({ to: "/account/dashboard" });
  };
  const strengthScore = Math.min(4, Math.floor(form.password.length / 2));
  const strengthColors = [
    "bg-destructive",
    "bg-badge-low",
    "bg-chart-2",
    "bg-chart-4"
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full max-w-md", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-8 shadow-elevated", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 22, className: "text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-2xl font-display font-bold text-foreground", children: [
          "Join ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-blue", children: "TechVault" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Create your account to get started" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, noValidate: true, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Label,
          {
            htmlFor: "name",
            className: "text-sm font-display text-foreground",
            children: "Full name"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "name",
            type: "text",
            placeholder: "Alex Johnson",
            value: form.name,
            onChange: set("name"),
            onBlur: clearError("name"),
            "data-ocid": "signup-name",
            className: "bg-secondary border-border h-10 focus-visible:ring-primary",
            autoComplete: "name"
          }
        ),
        errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.name })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Label,
          {
            htmlFor: "email",
            className: "text-sm font-display text-foreground",
            children: "Email address"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "email",
            type: "email",
            placeholder: "you@example.com",
            value: form.email,
            onChange: set("email"),
            onBlur: clearError("email"),
            "data-ocid": "signup-email",
            className: "bg-secondary border-border h-10 focus-visible:ring-primary",
            autoComplete: "email"
          }
        ),
        errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.email })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Label,
          {
            htmlFor: "password",
            className: "text-sm font-display text-foreground",
            children: "Password"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "password",
              type: showPassword ? "text" : "password",
              placeholder: "Min. 8 characters",
              value: form.password,
              onChange: set("password"),
              onBlur: clearError("password"),
              "data-ocid": "signup-password",
              className: "bg-secondary border-border h-10 pr-10 focus-visible:ring-primary",
              autoComplete: "new-password"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onClick: () => setShowPassword((s) => !s),
              className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors-fast",
              "aria-label": showPassword ? "Hide password" : "Show password",
              children: showPassword ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { size: 15 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 15 })
            }
          )
        ] }),
        errors.password && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.password }),
        !errors.password && form.password && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 mt-1", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `h-1 flex-1 rounded-full transition-smooth ${strengthScore >= i ? strengthColors[i - 1] : "bg-border"}`
          },
          i
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Label,
          {
            htmlFor: "confirmPassword",
            className: "text-sm font-display text-foreground",
            children: "Confirm password"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "confirmPassword",
              type: showConfirm ? "text" : "password",
              placeholder: "Re-enter your password",
              value: form.confirmPassword,
              onChange: set("confirmPassword"),
              onBlur: clearError("confirmPassword"),
              "data-ocid": "signup-confirm-password",
              className: "bg-secondary border-border h-10 pr-10 focus-visible:ring-primary",
              autoComplete: "new-password"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onClick: () => setShowConfirm((s) => !s),
              className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors-fast",
              "aria-label": showConfirm ? "Hide password" : "Show password",
              children: showConfirm ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { size: 15 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 15 })
            }
          )
        ] }),
        errors.confirmPassword && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.confirmPassword })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          "data-ocid": "signup-submit",
          className: "w-full h-10 font-display font-semibold bg-primary hover:bg-primary/90 text-primary-foreground mt-2",
          disabled: isSubmitting,
          children: isSubmitting ? "Creating account…" : "Create Account"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-sm text-muted-foreground mt-6", children: [
      "Already have an account?",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/account/login",
          search: { returnUrl: void 0 },
          className: "text-primary hover:underline font-medium",
          "data-ocid": "signup-login-link",
          children: "Log In"
        }
      )
    ] })
  ] }) }) });
}
export {
  SignupPage as default
};
