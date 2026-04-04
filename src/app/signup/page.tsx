"use client";

import Link from "next/link";
import { useFormik } from "formik";
import * as Yup from "yup";

const signupSchema = Yup.object({
  firstName: Yup.string()
    .min(2, "First name must be at least 2 characters")
    .required("First name is required"),
  lastName: Yup.string()
    .min(2, "Last name must be at least 2 characters")
    .required("Last name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
  storeName: Yup.string()
    .min(3, "Store name must be at least 3 characters")
    .required("Store name is required"),
  agreeToTerms: Yup.boolean()
    .oneOf([true], "You must agree to the terms"),
});

export default function SignupPage() {
  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      storeName: "",
      agreeToTerms: false,
    },
    validationSchema: signupSchema,
    onSubmit: (values) => {
      console.log("Signup submitted:", values);
      // Handle signup logic here
    },
  });

  return (
    <main className="min-h-screen gradient-hero py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM3 13c0 4.97 4.03 9 9 9 0-4.5-4.5-9-9-9z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-foreground">shopify</span>
          </Link>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-xl shadow-card p-8">
          <h1 className="text-2xl font-bold text-foreground mb-2">Create your store</h1>
          <p className="text-muted-foreground mb-6">
            Start your 3-day free trial today
          </p>

          <form onSubmit={formik.handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-foreground mb-2">
                  First name
                </label>
                <input
                  type="text"
                  id="firstName"
                  {...formik.getFieldProps("firstName")}
                  placeholder="John"
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-purple/20 focus:border-accent-purple transition-colors ${
                    formik.touched.firstName && formik.errors.firstName
                      ? "border-status-error"
                      : "border-border"
                  }`}
                />
                {formik.touched.firstName && formik.errors.firstName && (
                  <p className="mt-1 text-sm text-status-error">{formik.errors.firstName}</p>
                )}
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-foreground mb-2">
                  Last name
                </label>
                <input
                  type="text"
                  id="lastName"
                  {...formik.getFieldProps("lastName")}
                  placeholder="Doe"
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-purple/20 focus:border-accent-purple transition-colors ${
                    formik.touched.lastName && formik.errors.lastName
                      ? "border-status-error"
                      : "border-border"
                  }`}
                />
                {formik.touched.lastName && formik.errors.lastName && (
                  <p className="mt-1 text-sm text-status-error">{formik.errors.lastName}</p>
                )}
              </div>
            </div>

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
              {formik.touched.password && formik.errors.password ? (
                <p className="mt-1 text-sm text-status-error">{formik.errors.password}</p>
              ) : (
                <p className="mt-1 text-xs text-muted-foreground">Must be at least 8 characters</p>
              )}
            </div>

            <div>
              <label htmlFor="storeName" className="block text-sm font-medium text-foreground mb-2">
                Store name
              </label>
              <input
                type="text"
                id="storeName"
                {...formik.getFieldProps("storeName")}
                placeholder="my-awesome-store"
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-purple/20 focus:border-accent-purple transition-colors ${
                  formik.touched.storeName && formik.errors.storeName
                    ? "border-status-error"
                    : "border-border"
                }`}
              />
              {formik.touched.storeName && formik.errors.storeName && (
                <p className="mt-1 text-sm text-status-error">{formik.errors.storeName}</p>
              )}
            </div>

            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                {...formik.getFieldProps("agreeToTerms")}
                checked={formik.values.agreeToTerms}
                className="w-4 h-4 mt-0.5 border border-border rounded focus:ring-accent-purple"
              />
              <span className="text-sm text-muted-foreground">
                I agree to the{" "}
                <Link href="#" className="text-accent-purple hover:text-accent-purple/80 transition-colors">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="#" className="text-accent-purple hover:text-accent-purple/80 transition-colors">
                  Privacy Policy
                </Link>
              </span>
            </label>
            {formik.touched.agreeToTerms && formik.errors.agreeToTerms && (
              <p className="text-sm text-status-error">{formik.errors.agreeToTerms}</p>
            )}

            <button
              type="submit"
              disabled={formik.isSubmitting}
              className="w-full py-3.5 bg-foreground text-white font-medium rounded-lg hover:bg-foreground/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {formik.isSubmitting ? "Creating store..." : "Create store"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Already have a store?{" "}
              <Link
                href="/login"
                className="text-accent-purple font-medium hover:text-accent-purple/80 transition-colors"
              >
                Log in
              </Link>
            </p>
          </div>
        </div>

        {/* Pricing note */}
        <p className="mt-6 text-center text-xs text-muted-foreground">
          Start for free, then get your first 3 months for $1/month. No credit card required.
        </p>
      </div>
    </main>
  );
}
