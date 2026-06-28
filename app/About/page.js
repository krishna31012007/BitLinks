/* Full Code from AI */

import Link from "next/link";
export default function About() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-bold text-green-700 mb-6">
          About BitLink
        </h1>

        <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-8">
          BitLink is a fast, secure, and reliable URL shortening platform
          designed to make sharing links easier than ever. Whether you're
          sharing websites on social media, sending links to friends, or
          managing business campaigns, BitLink helps you create clean and
          memorable URLs in just one click.
        </p>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold text-center text-green-700 mb-12">
          Why Choose BitLink?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-xl transition">
            <div className="text-5xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold mb-3">
              Lightning Fast
            </h3>
            <p className="text-gray-600">
              Generate short links instantly with our optimized platform.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-xl transition">
            <div className="text-5xl mb-4">🔒</div>
            <h3 className="text-xl font-semibold mb-3">
              Secure
            </h3>
            <p className="text-gray-600">
              Your links are stored securely with reliable database support.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-xl transition">
            <div className="text-5xl mb-4">🌍</div>
            <h3 className="text-xl font-semibold mb-3">
              Accessible Anywhere
            </h3>
            <p className="text-gray-600">
              Share shortened URLs across websites, emails, and social media
              effortlessly.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-green-700 mb-6">
          Our Mission
        </h2>

        <p className="text-gray-700 text-lg leading-8">
          Our mission is to simplify the way people share links. We believe
          long, complicated URLs shouldn't get in the way of communication.
          BitLink provides a clean, fast, and user-friendly experience while
          ensuring reliability and security for every shortened URL.
        </p>
      </section>

      {/* CTA */}
      <section className="bg-green-700 py-16 text-center text-white">
        <h2 className="text-4xl font-bold mb-4">
          Ready to Shorten Your Links?
        </h2>

        <p className="text-lg mb-8">
          Create beautiful, short, and shareable URLs in seconds.
        </p>
        
        <Link href={"/Shorten"}>
        <button className="bg-white text-green-700 px-8 py-3 rounded-full font-semibold hover:bg-green-100 transition">
          Get Started
        </button>
        </Link>
      </section>
    </main>
  );
}