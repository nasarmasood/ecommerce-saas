import Link from "next/link";

export default function StoreBuilderSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase mb-2">
          Online Store Builder
        </p>
        <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-3">
          Build your store
        </h2>
        <p className="text-muted-foreground mb-12 max-w-xl">
          Bring your idea to life with the tools you need to start selling.
        </p>

        {/* Theme Preview */}
        <div className="relative bg-gradient-to-r from-emerald-50 to-cyan-50 rounded-xl p-8 mb-12">
          <div className="bg-[#1A1A1A] rounded-lg overflow-hidden shadow-xl max-w-3xl mx-auto">
            <div className="flex">
              {/* Theme Sidebar */}
              <div className="w-12 bg-white border-r p-2 space-y-2">
                <div className="w-6 h-6 rounded-full bg-emerald-600" />
                <div className="w-6 h-6 rounded-full bg-emerald-400" />
                <div className="w-6 h-6 rounded-full bg-yellow-400" />
                <div className="w-6 h-6 rounded-full bg-cyan-300" />
              </div>
              <div className="flex-1">
                <div className="h-48 bg-gradient-to-br from-emerald-900 to-emerald-700 flex items-center justify-center">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-white">Plant Scout</h3>
                    <p className="text-white/80">Refresh your home with our favorites</p>
                  </div>
                </div>
              </div>
              {/* Floating Tools */}
              <div className="absolute right-8 top-1/2 -translate-y-1/2 space-y-2">
                <div className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center text-sm font-medium">I</div>
                <div className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center text-sm font-medium">B</div>
                <div className="w-16 h-12 bg-white rounded-lg shadow-md flex items-center justify-center text-lg">Aa</div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground">Build an online storefront</h3>
            <p className="text-sm text-muted-foreground">
              Personalize your design with drag-and-drop tools that make your online store shine.
            </p>
            <Link href="#" className="text-sm font-medium underline decoration-1 underline-offset-2 hover:text-muted-foreground transition-colors">
              Online Store Builder
            </Link>
          </div>
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground">Choose a store theme</h3>
            <p className="text-sm text-muted-foreground">
              Browse a wide range of free and paid themes.
            </p>
            <Link href="#" className="text-sm font-medium underline decoration-1 underline-offset-2 hover:text-muted-foreground transition-colors">
              Theme Store
            </Link>
          </div>
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground">Level up with apps</h3>
            <p className="text-sm text-muted-foreground">
              Add more features to your store with apps from trusted Shopify partners.
            </p>
            <Link href="#" className="text-sm font-medium underline decoration-1 underline-offset-2 hover:text-muted-foreground transition-colors">
              Shopify App Store
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
