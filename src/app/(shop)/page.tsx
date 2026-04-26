import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            className="w-full h-full object-cover" 
            alt="Close-up of rustic clay bowls stacked in a sunlit pottery studio with soft morning shadows and warm earthy textures" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMTP7ziRmyHOwv164UTEhn68LDjc8awur7pj8DFuGQJKMYjwEWgvZz6_OCky9DdJ7kFkkXodiDMQJu0y1PlDxr7LbfRNXqVx3Ki9olGQLutLcWjXUUnCFApj242PJufdVyPi3XTWkEOyHMjGheUcIdWwryagnlxGXxPpf9a-bpM5UJZstQkERTBpuFLd-XOte9d2JlfG_wEdDUqytBZq_y7qAc06sl0grxRjvtgNuPSoP2SF87mIkhlLxhPWjoyuS9TIGW7D2k3u8"
          />
          <div className="absolute inset-0 bg-on-background/20 mix-blend-multiply"></div>
        </div>
        <div className="relative z-10 px-12 max-w-4xl pt-24">
          <h1 className="text-white text-7xl md:text-9xl font-bold tracking-tight mb-6 leading-none font-heading">Earther Clay</h1>
          <p className="text-white/90 text-xl md:text-2xl font-light mb-10 max-w-xl font-sans leading-relaxed">
            Premium natural cookware for the intentional kitchen. Crafted from raw earth, fired for the modern home.
          </p>
          <a className="inline-block bg-primary hover:bg-primary-container text-on-primary px-10 py-5 rounded-DEFAULT tracking-widest text-sm uppercase transition-all duration-500 transform hover:-translate-y-1 shadow-lg font-sans" href="#">
            Shop Collection
          </a>
        </div>
      </section>

      {/* Category Grid: Asymmetric Layout */}
      <section className="py-32 px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          <div className="md:col-span-7 group relative overflow-hidden cursor-pointer">
            <div className="aspect-[4/5] md:aspect-[16/10] overflow-hidden rounded-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                alt="Artisanal clay cooking pots" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQEdVipKQNECl6VmLPMcxRKjDUhlarcUJQje48y0gwYaiYYn3A7yXrgme24gnd1NI9JiqqtdfeQlz1jVuc20kNmUwYbg-g3kOVBOql6vZ9WGYPwUuoTfkltSYBsWqg3WBsUV9w9vj-fA5JWaW9aMXwtBs0JHZojVet0lF1AxP_C_r1CqqiYO9bAV63KB5Pjydzkldch_HBhkXI_WGnl8Ia82NYtpGf0gFSdNxiDzNsgsl8ALSbLanJldnBAbXmf12ZdXb9Ptz7fzg"
              />
            </div>
            <div className="mt-6">
              <span className="text-xs uppercase tracking-[0.3em] font-sans text-primary/60">Collection</span>
              <h3 className="text-3xl mt-2 font-heading">Cookware</h3>
            </div>
          </div>
          <div className="md:col-span-5 flex flex-col gap-8">
            <div className="group relative overflow-hidden flex-1 cursor-pointer">
              <div className="aspect-square overflow-hidden rounded-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  alt="Minimalist sand-glazed ceramic mugs" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJTeU4_jmBiq-PrYqcpv_cAnwWTRngyLs430pr2Y-uZztguiLzMbyZca7K6xREtXVUnsOqP1hRiqumLur5Tc3U9LB_IS6fmgOTqH0j8-WWb_vVI8pQUP8Xy1-coOsKyvVjaM0kaJ47vUrQv07Ebc23ht7eNwJMEQaaHY3kc5ON38KnvL6hfamzoxP3gH5LYdZpI3cE0r75BzwP3z8WLn8csN7AmuYtDWKUGGi10rsmWc8GI5Z2XZ3rEZ69eNC-CtuLzM423JLVMUg"
                />
              </div>
              <div className="mt-4">
                <span className="text-xs uppercase tracking-[0.3em] font-sans text-primary/60">Essentials</span>
                <h3 className="text-2xl mt-1 font-heading">Drinkware</h3>
              </div>
            </div>
            <div className="group relative overflow-hidden flex-1 cursor-pointer">
              <div className="aspect-square overflow-hidden rounded-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  alt="Elegant clay serving plates" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNn5S5JlxwQuiviZJPqj7wD1CHRi2p-8UqIowbZ-E1CVrIOL0QBx2k4_zRgV9Xou6Cm03c04J_WJ-rbtLdnDlUsRM1YpH9V0d1L59yG5x6uAAavbixkqsgCOceKHRqUyYyUJSD60xTdik0MoVKR6YF5ud1Q1Eol7sxLoO5X4sFhfuPdocr2FKE6DN2jNugQ9UW-ATW6D-VWTDOGYRjQn0AV8he9YBnpUGQCDsXVzE8RJWH-86dqulaZjAHmdDQY8arcngfh5d1SBY"
                />
              </div>
              <div className="mt-4">
                <span className="text-xs uppercase tracking-[0.3em] font-sans text-primary/60">Occasion</span>
                <h3 className="text-2xl mt-1 font-heading">Serveware</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Grid */}
      <section className="bg-surface-container-low py-32 px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-xs uppercase tracking-[0.4em] font-sans text-primary block mb-4">Curated Selection</span>
              <h2 className="text-4xl md:text-5xl font-heading">Featured Products</h2>
            </div>
            <a className="text-primary border-b border-primary/20 pb-1 text-sm uppercase tracking-widest hover:border-primary transition-all font-sans" href="#">View All</a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {/* Product 1 */}
            <div className="group cursor-pointer">
              <div className="aspect-[3/4] bg-surface-container-lowest p-6 mb-6 overflow-hidden relative rounded-md border border-outline-variant/20 shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" 
                  alt="Handcrafted terracotta biryani pot" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAgr0e5GQ0aU5Zu-kf8LdPikVbYQB5ApHPgYfniqmyxXZVURMioXVdeJgQ8JMLrCVIriZUkyeNC9P1fGMKcyEDqvl0XacF8Ex3IeqvplMkEoB6I68j-PqOW5Kx1U72tCY9Er3YQVY_ALMEfY4bo46WhIYIHIii_oWpsXQtat9IatrExGqIO-nDEIkh8ONYUIT6M0S5lvqGpb8T960gWN8lBF91AvYqd-gfqkVK9t1MTYdVd9-602wV_Ffx4gvIRX1hR1ScUIieoRc"
                />
                <div className="absolute bottom-4 right-4 bg-white/90 p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                  <span className="material-symbols-outlined text-primary">add_shopping_cart</span>
                </div>
              </div>
              <h4 className="text-lg font-sans font-medium mb-1">Terracotta Biryani Pot</h4>
              <p className="text-primary font-sans">$84.00</p>
            </div>
            {/* Product 2 */}
            <div className="group cursor-pointer">
              <div className="aspect-[3/4] bg-surface-container-lowest p-6 mb-6 overflow-hidden relative rounded-md border border-outline-variant/20 shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" 
                  alt="Sand-glazed ceramic teapot" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdEZS3pUyRUXMw1qsYk5yxoh-_wVnBf-KDUwYABuOeqklxEGiuEvC52Slc6iRNf_uSMDQy56vMwALmB9GiRLE8OKuUzdnCA6ZioKyMZ6k9SZAuBlhnnYI-WzX5glcygvF87l5-BRVn4EcmKqXwsLyd6EzBxloD5oBjVVwW-wy5xCiaN-PcL3Q4w4SfwcKwj-QLrt0wTQJSKdD5l38Lg51ak6pPKP3Odb-2vitiKZqDlXXKnhCJhINRI1MqfhExm6XQOfooFX7i0PE"
                />
                <div className="absolute bottom-4 right-4 bg-white/90 p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                  <span className="material-symbols-outlined text-primary">add_shopping_cart</span>
                </div>
              </div>
              <h4 className="text-lg font-sans font-medium mb-1">Sand-Glazed Teapot</h4>
              <p className="text-primary font-sans">$120.00</p>
            </div>
            {/* Product 3 */}
            <div className="group cursor-pointer">
              <div className="aspect-[3/4] bg-surface-container-lowest p-6 mb-6 overflow-hidden relative rounded-md border border-outline-variant/20 shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" 
                  alt="Handmade dinner plate" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxK8e-NLN6RCv67VOQN5svMw3shLqK_c5TH0_5ZefC5MsSaYzf6t3SLaNdqc644gkQCc2Wh3fqaGA7sPab6NS9OHin_L1mB1z6zbgxM-QA0WGE2hTvRldYBis3bmC9Q6kprwVUR7gM2VvHQQhxD8YOvpuIbyaeJ3Lx4bA-bsiVJ7Wr6URTCxaevgrr3xD5NHN4e9Nu7S092xqkfOjDWfHUQkr2Kdx2sUut_EQ8pQxP9qckAOsSgPEIBdrQWREx-pvNJocMOu73D9Y"
                />
                <div className="absolute bottom-4 right-4 bg-white/90 p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                  <span className="material-symbols-outlined text-primary">add_shopping_cart</span>
                </div>
              </div>
              <h4 className="text-lg font-sans font-medium mb-1">Forest-Rimmed Plate</h4>
              <p className="text-primary font-sans">$38.00</p>
            </div>
            {/* Product 4 */}
            <div className="group cursor-pointer">
              <div className="aspect-[3/4] bg-surface-container-lowest p-6 mb-6 overflow-hidden relative rounded-md border border-outline-variant/20 shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" 
                  alt="Rustic charcoal-toned clay water pitcher" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUZVizcdnQujYmt9cELozl5kRfKaWgDGpmfHJherc69kpB-DDeYgkVY6pFpam9Hpklfjo-41SfUVP414GC1Ll-SmS3BX3PCX_Bcr_iif5AjCWmkVdZYP64tQVzeVtnuS1arQYnrRBpWDYv_eIW-pWyMyrdYDWf9gBT-p4aCTWT3Y8jemszxZTuVcTN_blrj2hZWVVfU8TDO1T8LrIWQdo9HSeLxPUPT5ZFiUEyIWChyt2kSduE-dHLSWO6j9_5KogN9n7JXgM6vWk"
                />
                <div className="absolute bottom-4 right-4 bg-white/90 p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                  <span className="material-symbols-outlined text-primary">add_shopping_cart</span>
                </div>
              </div>
              <h4 className="text-lg font-sans font-medium mb-1">Charcoal Water Jug</h4>
              <p className="text-primary font-sans">$65.00</p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="py-32 px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              className="w-full h-[600px] object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-1000 shadow-2xl rounded-md" 
              alt="An artisan potter's hands" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAucPpvwS0HV-iznJw1mstrKK1NYZ0MTYtG8dDYhbrALdzFBQalT6tYMwSt6TI2b8o3dhbLSFM1GSi9lm0LJAPRjNSFWkDimAh-wqy8gUIY3NWD_C3QSFCAmWW8rIzm2Gcs3ffnnBanXkzSZxq29FuWng0nIJSkdApFr5UxrD4AOvlU3IzU9EwVImM3ZNxGrY-r6gy5j_h24P1laMlWcw2NhpAbeU0CjiOWL1kzQKQQnsZMREh4im36fZo1n7F78_zluGDdLhK0rNU"
            />
            <div className="absolute -bottom-10 -right-10 bg-surface-container-highest p-12 hidden lg:block rounded-md shadow-lg border border-outline-variant/20">
              <p className="font-heading italic text-2xl text-primary leading-snug">&quot;Clay is the breath <br/>of the earth.&quot;</p>
            </div>
          </div>
          <div>
            <span className="text-xs uppercase tracking-[0.4em] font-sans text-primary block mb-6">Our Legacy</span>
            <h2 className="text-5xl md:text-6xl mb-8 leading-[1.1] font-heading">Handcrafted Traditions for Modern Life</h2>
            <div className="space-y-6 text-on-surface-variant font-sans text-lg leading-relaxed max-w-lg">
              <p>Rooted in centuries of Indian craftsmanship, Earther Clay revives the ancient wisdom of cooking in unglazed earth. We believe that what we cook in matters as much as what we cook.</p>
              <p>Our terracotta and stone-glazed vessels aren&apos;t just cookware; they are living objects that breathe, alkalinity-neutralizing and heat-retaining, ensuring your food stays nutrient-dense and naturally flavorful.</p>
            </div>
            <div className="mt-12">
              <a className="inline-flex items-center gap-4 text-primary font-medium tracking-widest text-sm uppercase group font-sans" href="#">
                  Discover Our Process
                  <span className="w-12 h-px bg-primary/30 group-hover:w-16 transition-all duration-500"></span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Row */}
      <section className="bg-surface py-24 px-12 border-y border-outline-variant/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
          <div className="flex flex-col items-center">
            <span className="material-symbols-outlined text-5xl text-primary mb-6">eco</span>
            <h3 className="text-xl mb-3 uppercase tracking-widest text-sm font-semibold font-sans">Eco-friendly</h3>
            <p className="text-on-surface-variant text-sm max-w-[240px] font-sans">100% biodegradable and sourced from sustainable riverbed clay.</p>
          </div>
          <div className="flex flex-col items-center">
            <span className="material-symbols-outlined text-5xl text-primary mb-6">pan_tool</span>
            <h3 className="text-xl mb-3 uppercase tracking-widest text-sm font-semibold font-sans">Handmade</h3>
            <p className="text-on-surface-variant text-sm max-w-[240px] font-sans">Thrown on a wheel and finished by master artisans in Rajasthan.</p>
          </div>
          <div className="flex flex-col items-center">
            <span className="material-symbols-outlined text-5xl text-primary mb-6">restaurant</span>
            <h3 className="text-xl mb-3 uppercase tracking-widest text-sm font-semibold font-sans">Healthy Cooking</h3>
            <p className="text-on-surface-variant text-sm max-w-[240px] font-sans">Retains 100% of nutrients and naturally balances pH levels.</p>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-40 px-12 bg-surface">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl mb-6 font-heading">Stay Updated</h2>
          <p className="text-on-surface-variant mb-12 font-sans">Join our journal for seasonal recipes, artisan stories, and new collection launches.</p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input 
              type="email" 
              placeholder="Email Address" 
              className="flex-1 bg-surface-container-high border-none px-6 py-6 focus-visible:ring-1 focus-visible:ring-primary text-on-surface placeholder:text-on-surface/40 transition-all shadow-sm"
            />
            <Button type="submit" className="bg-primary text-on-primary px-10 py-6 uppercase tracking-[0.2em] text-xs font-bold hover:bg-primary-container transition-colors shadow-sm rounded-md">
                Join
            </Button>
          </form>
        </div>
      </section>
    </>
  );
}
