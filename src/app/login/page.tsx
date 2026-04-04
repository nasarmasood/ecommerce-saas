"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import * as Yup from "yup";

const loginSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
  rememberMe: Yup.boolean(),
});

export default function LoginPage() {
  const router = useRouter();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
    validationSchema: loginSchema,
    onSubmit: (values) => {
      console.log("Login submitted:", values);
      // Simulate login delay
      setTimeout(() => {
        router.push("/dashboard");
      }, 500);
    },
  });

  return (
    <main className="min-h-screen flex">
      {/* Left side - Form */}
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-12 lg:px-20 xl:px-24">
        <div className="w-full max-w-md mx-auto">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 mb-12">
            <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM3 13c0 4.97 4.03 9 9 9 0-4.5-4.5-9-9-9z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-foreground">shopify</span>
          </Link>

          <h1 className="text-3xl font-bold text-foreground mb-2">Log in</h1>
          <p className="text-muted-foreground mb-8">
            Continue to your store
          </p>

          <form onSubmit={formik.handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                {...formik.getFieldProps("email")}
                placeholder="you@example.com"
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-purple/20 focus:border-accent-purple transition-colors ${
                  formik.touched.email && formik.errors.email
                    ? "border-status-error"
                    : "border-border"
                }`}
              />
              {formik.touched.email && formik.errors.email && (
                <p className="mt-1 text-sm text-status-error">{formik.errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                {...formik.getFieldProps("password")}
                placeholder="••••••••"
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-purple/20 focus:border-accent-purple transition-colors ${
                  formik.touched.password && formik.errors.password
                    ? "border-status-error"
                    : "border-border"
                }`}
              />
              {formik.touched.password && formik.errors.password && (
                <p className="mt-1 text-sm text-status-error">{formik.errors.password}</p>
              )}
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  {...formik.getFieldProps("rememberMe")}
                  checked={formik.values.rememberMe}
                  className="w-4 h-4 border border-border rounded focus:ring-accent-purple"
                />
                <span className="text-sm text-muted-foreground">Remember me</span>
              </label>
              <Link
                href="#"
                className="text-sm text-accent-purple hover:text-accent-purple/80 transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={formik.isSubmitting}
              className="w-full py-3.5 bg-foreground text-white font-medium rounded-lg hover:bg-foreground/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {formik.isSubmitting ? "Logging in..." : "Log in"}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              Don&apos;t have a store?{" "}
              <Link
                href="/signup"
                className="text-accent-purple font-medium hover:text-accent-purple/80 transition-colors"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right side - Gradient */}
      <div className="hidden lg:flex lg:w-1/2 gradient-hero items-center justify-center">
        <div className="max-w-md px-12">
          <div className="bg-white rounded-xl p-6 shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-emerald-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="font-medium text-foreground">Store created!</p>
                <p className="text-sm text-muted-foreground">Your online store is ready</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-2 bg-muted rounded w-3/4" />
              <div className="h-2 bg-muted rounded w-1/2" />
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-xl font-semibold text-foreground">
              &quot;Shopify helped me grow my business from $0 to $1M in revenue&quot;
            </p>
            <p className="mt-2 text-muted-foreground">
              — Sarah, Store Owner
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
