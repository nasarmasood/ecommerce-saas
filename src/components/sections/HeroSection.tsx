import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="pt-32 pb-20 gradient-hero min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Making Commerce<br />
              Better for Everyone
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg">
              Shopify is supporting the next generation of entrepreneurs,
              the world&apos;s biggest brands, and everyone in between
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/signup"
                className="px-8 py-3.5 bg-foreground text-white font-medium rounded-full hover:bg-foreground/90 transition-colors"
              >
                Start free trial
              </Link>
              <p className="text-sm text-muted-foreground">
                Start for free, then get your<br />
                first 3 months for $1/mo.
              </p>
            </div>
          </div>

          {/* Right Content - Store Preview */}
          <div className="relative">
            <div className="bg-[#1C3B3B] rounded-lg shadow-xl overflow-hidden">
              <div className="p-4 border-b border-white/10">
                <div className="flex items-center justify-between">
                  <div className="flex gap-4 text-xs text-white/60">
                    <span>Shop</span>
                    <span>Vases</span>
                    <span>Decor</span>
                    <span>Contact</span>
                  </div>
                  <svg className="w-5 h-5 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-4">ZZ Plant</h3>
                <div className="bg-white/10 rounded-lg aspect-square flex items-center justify-center">
                  <div className="w-32 h-32 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <svg className="w-20 h-20 text-emerald-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 22c4.97 0 9-4.03 9-9-4.5 0-9 4.03-9 9zM3 13c0 4.97 4.03 9 9 9 0-4.5-4.5-9-9-9z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Shopping Cart Popup */}
            <div className="absolute -left-8 top-1/2 -translate-y-1/2 bg-white rounded-lg shadow-xl p-4 w-48">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium">Shopping cart</span>
                <button className="text-muted-foreground hover:text-foreground">×</button>
              </div>
              <div className="flex items-center gap-3 pb-3 border-b">
                <div className="w-10 h-10 bg-emerald-100 rounded flex items-center justify-center">
                  <svg className="w-6 h-6 text-emerald-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 22c4.97 0 9-4.03 9-9-4.5 0-9 4.03-9 9z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">ZZ Plant</p>
                  <p className="text-xs text-muted-foreground">Qty: 1</p>
                </div>
                <p className="text-sm font-medium">$84</p>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm">Total</span>
                <span className="text-sm font-medium">$24</span>
              </div>
              <button className="w-full py-2 bg-accent-purple text-white text-sm font-medium rounded hover:bg-accent-purple/90 transition-colors">
                ShopPay
              </button>
              <button className="w-full py-2 mt-2 border border-border text-sm font-medium rounded hover:bg-muted transition-colors">
                Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
