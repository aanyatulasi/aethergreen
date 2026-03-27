import { Brain, Plug, Clock, Globe, Sparkles, ArrowRight, Check } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-green-500/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-24 sm:pb-32">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 mb-6">
              Make Sustainability
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
                Effortless
              </span>
            </h1>
            <p className="mt-6 text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto">
              The AI-powered sustainability platform that works with everything you own. From setup to impact in 60 seconds.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="#features"
                className="inline-flex items-center px-8 py-4 rounded-full bg-emerald-600 text-white font-semibold text-lg hover:bg-emerald-700 transition-colors shadow-lg hover:shadow-xl"
              >
                Explore Features
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a
                href="#campaign"
                className="inline-flex items-center px-8 py-4 rounded-full border-2 border-emerald-600 text-emerald-600 font-semibold text-lg hover:bg-emerald-50 transition-colors"
              >
                Back on Kickstarter
              </a>
            </div>
            <div className="mt-8 text-sm text-gray-500">
              <p className="font-medium">🌱 Already helping beta users save an average of 35% on energy costs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              5 Wow Features
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Revolutionary features that transform how you approach sustainability
            </p>
          </div>

          {/* Feature 1: AI Carbon Oracle */}
          <div className="mb-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 font-semibold mb-4">
                  <Brain className="h-5 w-5" />
                  Feature 1
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                  AI Carbon Oracle 🧠
                </h3>
                <p className="text-xl text-emerald-600 font-semibold mb-6">
                  "Your Personal Sustainability Genius"
                </p>
                <ul className="space-y-4 mb-6">
                  <li className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Real-time AI analysis of energy consumption patterns across all connected devices</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Natural language queries: "Why did my carbon footprint spike last Tuesday?"</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Proactive alerts with actionable recommendations</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Visual impact projections (e.g., "This saves 3 trees per month")</span>
                  </li>
                </ul>
                <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded">
                  <p className="text-sm text-gray-700">
                    <strong>Wow Factor:</strong> Goes beyond simple dashboards—it's like having an environmental consultant in your pocket
                  </p>
                </div>
              </div>
              <div className="bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl p-8 h-96 flex items-center justify-center">
                <div className="text-center">
                  <Brain className="h-32 w-32 text-emerald-600 mx-auto mb-4" />
                  <p className="text-gray-600 italic">Video concept: AI answering questions while home adjusts automatically</p>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 2: Universal Hardware Harmony */}
          <div className="mb-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-2xl p-8 h-96 flex items-center justify-center">
                <div className="text-center">
                  <Plug className="h-32 w-32 text-teal-600 mx-auto mb-4" />
                  <p className="text-gray-600 italic">Video concept: Multiple devices from different brands appearing in one interface</p>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-100 text-teal-700 font-semibold mb-4">
                  <Plug className="h-5 w-5" />
                  Feature 2
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                  Universal Hardware Harmony 🔌
                </h3>
                <p className="text-xl text-teal-600 font-semibold mb-6">
                  "One Platform, Every Device"
                </p>
                <ul className="space-y-4 mb-6">
                  <li className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-teal-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Plug-and-play integration with 500+ devices</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-teal-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Zero-config onboarding: scan QR code or auto-detect</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-teal-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Works with Tesla Powerwall, Nest, Ecobee, Sense, and more</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-teal-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Cross-device intelligence: solar triggers EV charging when optimal</span>
                  </li>
                </ul>
                <div className="bg-teal-50 border-l-4 border-teal-600 p-4 rounded">
                  <p className="text-sm text-gray-700">
                    <strong>Wow Factor:</strong> Eliminates the "app hell" of managing multiple sustainability devices
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 3: Time-Travel Impact History */}
          <div className="mb-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold mb-4">
                  <Clock className="h-5 w-5" />
                  Feature 3
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                  Time-Travel Impact History ⏰
                </h3>
                <p className="text-xl text-blue-600 font-semibold mb-6">
                  "Every Action, Every Impact, Instantly Searchable"
                </p>
                <ul className="space-y-4 mb-6">
                  <li className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Semantic search through your entire sustainability history</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">AI-powered pattern recognition identifies biggest impacts</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Visual timeline with weather, occupancy, and device correlations</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Export reports for tax credits and ESG compliance</span>
                  </li>
                </ul>
                <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
                  <p className="text-sm text-gray-700">
                    <strong>Wow Factor:</strong> Not just data—it's storytelling with your environmental journey
                  </p>
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl p-8 h-96 flex items-center justify-center">
                <div className="text-center">
                  <Clock className="h-32 w-32 text-blue-600 mx-auto mb-4" />
                  <p className="text-gray-600 italic">Video concept: User scrubbing through beautiful timeline with AI insights</p>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 4: Impact Multiplier Network */}
          <div className="mb-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-8 h-96 flex items-center justify-center">
                <div className="text-center">
                  <Globe className="h-32 w-32 text-purple-600 mx-auto mb-4" />
                  <p className="text-gray-600 italic">Video concept: Energy-saving strategies spreading like ripples across map</p>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 text-purple-700 font-semibold mb-4">
                  <Globe className="h-5 w-5" />
                  Feature 4
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                  Impact Multiplier Network 🌍
                </h3>
                <p className="text-xl text-purple-600 font-semibold mb-6">
                  "Your Sustainability Ripples Outward"
                </p>
                <ul className="space-y-4 mb-6">
                  <li className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-purple-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Community-powered solution sharing with proven optimizations</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-purple-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">AI matches you with similar users and suggests strategies</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-purple-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Gamified challenges and collective impact goals</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-purple-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Marketplace for green energy trading and carbon offsets</span>
                  </li>
                </ul>
                <div className="bg-purple-50 border-l-4 border-purple-600 p-4 rounded">
                  <p className="text-sm text-gray-700">
                    <strong>Wow Factor:</strong> Transforms individual action into collective movement
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 5: Zero-Friction Onboarding */}
          <div className="mb-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-700 font-semibold mb-4">
                  <Sparkles className="h-5 w-5" />
                  Feature 5
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                  Zero-Friction Onboarding Magic ✨
                </h3>
                <p className="text-xl text-amber-600 font-semibold mb-6">
                  "From Download to Impact in 60 Seconds"
                </p>
                <ul className="space-y-4 mb-6">
                  <li className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-amber-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">AI-guided setup with just 3 simple questions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-amber-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Computer vision: point camera at devices to identify them</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-amber-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Smart defaults based on location, climate, and building type</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-amber-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Voice-guided setup option for accessibility</span>
                  </li>
                </ul>
                <div className="bg-amber-50 border-l-4 border-amber-600 p-4 rounded">
                  <p className="text-sm text-gray-700">
                    <strong>Wow Factor:</strong> Eliminates the #1 barrier to adoption—complexity
                  </p>
                </div>
              </div>
              <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl p-8 h-96 flex items-center justify-center">
                <div className="text-center">
                  <Sparkles className="h-32 w-32 text-amber-600 mx-auto mb-4" />
                  <p className="text-gray-600 italic">Video concept: Side-by-side comparison of complex vs. magical setup</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Product Roadmap
            </h2>
            <p className="text-xl text-gray-600">Our journey to making sustainability effortless</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="text-emerald-600 font-bold text-sm mb-2">PHASE 1: MONTHS 1-6</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Launch</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Core 5 features</li>
                <li>• iOS and Android apps</li>
                <li>• Web dashboard</li>
                <li>• 200+ device integrations</li>
                <li>• Community beta program</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="text-teal-600 font-bold text-sm mb-2">PHASE 2: MONTHS 7-12</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Advanced AI</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Predictive maintenance</li>
                <li>• Advanced automation</li>
                <li>• Energy trading marketplace</li>
                <li>• Enterprise features</li>
                <li>• API access</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="text-blue-600 font-bold text-sm mb-2">PHASE 3: MONTHS 13-18</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Ecosystem Expansion</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• 500+ device integrations</li>
                <li>• International expansion</li>
                <li>• Carbon offset marketplace</li>
                <li>• Utility integrations</li>
                <li>• White-label solutions</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stretch Goals */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Stretch Goals
            </h2>
            <p className="text-xl text-gray-600">Help us reach further together</p>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg p-6 border-l-4 border-emerald-600">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-2xl text-gray-900">$100K</div>
                  <div className="text-gray-700">Mobile app polish + 50 additional device integrations</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-lg p-6 border-l-4 border-teal-600">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-2xl text-gray-900">$250K</div>
                  <div className="text-gray-700">Voice assistant integration (Alexa, Google Home)</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border-l-4 border-blue-600">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-2xl text-gray-900">$500K</div>
                  <div className="text-gray-700">Enterprise dashboard + API access</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border-l-4 border-purple-600">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-2xl text-gray-900">$750K</div>
                  <div className="text-gray-700">Hardware bundle (custom energy monitor)</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-pink-50 to-amber-50 rounded-lg p-6 border-l-4 border-pink-600">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-2xl text-gray-900">$1M</div>
                  <div className="text-gray-700">International launch (EU, Canada, Australia)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="campaign" className="py-24 bg-gradient-to-br from-emerald-600 to-teal-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Join the Movement
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Early birds get lifetime AI premium features + exclusive hardware bundle
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#"
              className="inline-flex items-center px-8 py-4 rounded-full bg-white text-emerald-600 font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Back on Kickstarter
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center px-8 py-4 rounded-full border-2 border-white text-white font-semibold text-lg hover:bg-white/10 transition-colors"
            >
              Learn More
            </a>
          </div>
          <p className="mt-8 text-sm opacity-75">
            Campaign launching soon • Be the first to know
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">AetherGreen</h3>
            <p className="mb-4">Making sustainability effortless, intelligent, and impactful for everyone.</p>
            <p className="text-sm text-gray-500">© 2026 AetherGreen. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
