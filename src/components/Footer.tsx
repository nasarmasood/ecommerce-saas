import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-background-dark text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Products */}
          <div>
            <h4 className="font-semibold mb-4">Products</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li><Link href="#" className="hover:text-white transition-colors">Online Store</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Point of Sale</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Buy Button</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Checkout</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Markets</Link></li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-semibold mb-4">Solutions</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li><Link href="#" className="hover:text-white transition-colors">Start</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Sell</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Market</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Manage</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Enterprise</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li><Link href="#" className="hover:text-white transition-colors">Help Center</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">API Documentation</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">App Store</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Themes</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li><Link href="#" className="hover:text-white transition-colors">About</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Press</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Partners</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Legal</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-accent rounded flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
              </svg>
            </div>
            <span className="text-sm text-white/60">© 2026 Shopify Clone. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-sm text-white/60 hover:text-white transition-colors">Privacy</Link>
            <Link href="#" className="text-sm text-white/60 hover:text-white transition-colors">Terms</Link>
            <Link href="#" className="text-sm text-white/60 hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
