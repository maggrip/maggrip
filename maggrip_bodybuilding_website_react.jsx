export default function MagGripWebsite() {
  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black opacity-95"></div>

        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block bg-red-600/20 border border-red-500 text-red-400 px-5 py-2 rounded-full text-sm font-bold tracking-widest mb-6">
              NEW GENERATION GYM ACCESSORY
            </div>

            <h1 className="text-6xl md:text-8xl font-black leading-none mb-8">
              MAGGRIP
              <span className="block text-red-500">GYM</span>
            </h1>

            <p className="text-xl text-gray-300 leading-9 mb-10 max-w-xl">
              The all-in-one gym organizer designed for athletes. Carry your
              phone, AirPods, and water bottle together while creating content
              and training smarter.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-red-600 hover:bg-red-700 transition px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl">
                BUY NOW
              </button>

              <button className="border border-zinc-700 hover:border-red-500 transition px-8 py-4 rounded-2xl font-bold text-lg">
                WATCH DEMO
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-14">
              <div>
                <h3 className="text-4xl font-black text-red-500">3-IN-1</h3>
                <p className="text-gray-400 mt-2">Smart Carry System</p>
              </div>

              <div>
                <h3 className="text-4xl font-black text-red-500">GYM</h3>
                <p className="text-gray-400 mt-2">Content Friendly</p>
              </div>

              <div>
                <h3 className="text-4xl font-black text-red-500">PRO</h3>
                <p className="text-gray-400 mt-2">Minimal Design</p>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute w-96 h-96 bg-red-600 rounded-full blur-[120px] opacity-20"></div>

            <img
              src="/mnt/data/WhatsApp Image 2026-04-12 at 22.35.15.jpeg"
              alt="MagGrip Gym Product"
              className="relative z-10 rounded-[40px] shadow-2xl border border-zinc-800 max-h-[750px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-28 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black mb-6">
              WHY MAGGRIP?
            </h2>

            <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-8">
              Designed to simplify your gym life and keep everything you need in
              one premium setup.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-black border border-zinc-800 rounded-[32px] p-10 hover:border-red-500 transition duration-300">
              <div className="text-5xl mb-6">📱</div>
              <h3 className="text-3xl font-black mb-4">PHONE HOLDER</h3>
              <p className="text-gray-400 leading-8 text-lg">
                Keep your smartphone safe and accessible while training or
                recording workout content.
              </p>
            </div>

            <div className="bg-black border border-zinc-800 rounded-[32px] p-10 hover:border-red-500 transition duration-300">
              <div className="text-5xl mb-6">🎧</div>
              <h3 className="text-3xl font-black mb-4">AIRPODS SPACE</h3>
              <p className="text-gray-400 leading-8 text-lg">
                Dedicated compartment for your wireless earbuds for quick and
                practical access.
              </p>
            </div>

            <div className="bg-black border border-zinc-800 rounded-[32px] p-10 hover:border-red-500 transition duration-300">
              <div className="text-5xl mb-6">💧</div>
              <h3 className="text-3xl font-black mb-4">BOTTLE SUPPORT</h3>
              <p className="text-gray-400 leading-8 text-lg">
                Carry your water bottle comfortably while keeping your hands free
                during workouts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lifestyle Section */}
      <section className="py-28 px-6 bg-black">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <img
              src="/mnt/data/WhatsApp Image 2026-04-12 at 22.35.15.jpeg"
              alt="MagGrip Product"
              className="rounded-[40px] shadow-2xl border border-zinc-800"
            />
          </div>

          <div>
            <h2 className="text-5xl md:text-6xl font-black leading-tight mb-8">
              TRAIN.
              <span className="block text-red-500">CREATE.</span>
              ORGANIZE.
            </h2>

            <p className="text-gray-400 text-xl leading-9 mb-8">
              MagGrip is built for modern athletes and fitness creators. Whether
              you are lifting, filming gym content, or staying organized between
              sets, MagGrip keeps your essentials together.
            </p>

            <div className="space-y-5 text-lg">
              <div className="flex items-center gap-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <p>Minimal premium design</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <p>Perfect for gym influencers</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <p>Easy to carry anywhere</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <p>Modern and durable structure</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 px-6 bg-zinc-950 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-6xl font-black mb-8">
            GRIP YOUR
            <span className="block text-red-500">WORKOUT LIFE</span>
          </h2>

          <p className="text-gray-400 text-xl leading-9 mb-10">
            Upgrade your gym experience with the smartest fitness organizer made
            for athletes and creators.
          </p>

          <button className="bg-red-600 hover:bg-red-700 transition px-10 py-5 rounded-2xl text-xl font-black shadow-2xl">
            ORDER MAGGRIP
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-10 text-center text-gray-500 bg-black">
        <h3 className="text-3xl font-black text-white mb-3">MAGGRIP</h3>
        <p>© 2026 MAGGRIP • Smart Gym Accessories</p>
      </footer>
    </div>
  );
}
