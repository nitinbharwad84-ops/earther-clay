export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <nav className="fixed top-0 w-full z-50 bg-background/80 dark:bg-on-background/80 backdrop-blur-xl shadow-[0_20px_60px_rgba(32,27,19,0.08)]">
        <div className="flex justify-between items-center w-full px-12 py-6">
          <div className="flex items-center gap-12">
            <a className="font-heading text-2xl font-bold tracking-[-0.02em] text-primary dark:text-primary-container uppercase" href="/">Earther Clay</a>
            <div className="hidden md:flex gap-8 items-center">
              <a className="text-primary dark:text-primary-container border-b-2 border-primary-container/50 pb-1 cursor-pointer active:scale-95 transition-transform" href="/shop">Shop</a>
              <a className="text-on-background dark:text-background font-sans text-sm uppercase tracking-widest hover:text-primary transition-all duration-500 cursor-pointer active:scale-95" href="/studio">Studio</a>
              <a className="text-on-background dark:text-background font-sans text-sm uppercase tracking-widest hover:text-primary transition-all duration-500 cursor-pointer active:scale-95" href="/process">Process</a>
              <a className="text-on-background dark:text-background font-sans text-sm uppercase tracking-widest hover:text-primary transition-all duration-500 cursor-pointer active:scale-95" href="/journal">Journal</a>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <button className="material-symbols-outlined text-on-background dark:text-background hover:text-primary transition-colors">search</button>
            <button className="material-symbols-outlined text-on-background dark:text-background hover:text-primary transition-colors">shopping_bag</button>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-surface-dim dark:bg-[#1a1611] w-full py-20 px-12 mt-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-7xl mx-auto">
          <div className="flex flex-col gap-6">
            <span className="font-heading text-xl italic text-primary">Earther Clay</span>
            <p className="font-sans text-sm leading-relaxed text-on-background dark:text-background">© {new Date().getFullYear()} Earther Clay. Handcrafted for the intentional home.</p>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-xs uppercase tracking-widest text-primary font-bold">The Studio</h4>
            <nav className="flex flex-col gap-3">
              <a className="font-sans text-sm text-on-background/70 dark:text-background/70 hover:text-primary underline underline-offset-8 decoration-primary-container/30 transition-all" href="#">Our Story</a>
              <a className="font-sans text-sm text-on-background/70 dark:text-background/70 hover:text-primary underline underline-offset-8 decoration-primary-container/30 transition-all" href="#">Sustainability</a>
              <a className="font-sans text-sm text-on-background/70 dark:text-background/70 hover:text-primary underline underline-offset-8 decoration-primary-container/30 transition-all" href="#">Care Guide</a>
            </nav>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-xs uppercase tracking-widest text-primary font-bold">Support</h4>
            <nav className="flex flex-col gap-3">
              <a className="font-sans text-sm text-on-background/70 dark:text-background/70 hover:text-primary underline underline-offset-8 decoration-primary-container/30 transition-all" href="#">Shipping &amp; Returns</a>
              <a className="font-sans text-sm text-on-background/70 dark:text-background/70 hover:text-primary underline underline-offset-8 decoration-primary-container/30 transition-all" href="#">Wholesale</a>
              <a className="font-sans text-sm text-on-background/70 dark:text-background/70 hover:text-primary underline underline-offset-8 decoration-primary-container/30 transition-all" href="#">Contact</a>
            </nav>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-xs uppercase tracking-widest text-primary font-bold">Social</h4>
            <div className="flex gap-4">
              <a className="material-symbols-outlined text-primary" href="#">public</a>
              <a className="material-symbols-outlined text-primary" href="#">photo_camera</a>
              <a className="material-symbols-outlined text-primary" href="#">mail</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
