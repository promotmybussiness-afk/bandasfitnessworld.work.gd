export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="text-center py-20">
        <h1 className="text-5xl font-bold text-orange-500">Bandas Fitness World</h1>
        <p className="mt-4 text-xl">Transform Your Body. Build Your Confidence.</p>
        <button className="mt-6 bg-orange-500 px-6 py-3 rounded-lg">Join Now</button>
      </section>

      <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 p-6">
        <div className="border p-6 rounded-xl">
          <h2 className="text-2xl font-bold">Basic</h2>
          <p className="text-4xl mt-4">₹999</p>
        </div>
        <div className="border p-6 rounded-xl">
          <h2 className="text-2xl font-bold">Pro</h2>
          <p className="text-4xl mt-4">₹2499</p>
        </div>
        <div className="border p-6 rounded-xl">
          <h2 className="text-2xl font-bold">Elite</h2>
          <p className="text-4xl mt-4">₹7999</p>
        </div>
      </section>
    </main>
  )
}
