export default function MinimalHeroPlaceholder() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-5xl font-bold text-white mb-6">
          Welcome to{" "}
          <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            Otter Cybertech
          </span>
        </h1>
        <p className="text-xl text-slate-300 mb-8">
          Cybersecurity Made Simple for Growing Businesses
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
          Get Started
        </button>
      </div>
    </div>
  );
}
