import { Link } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import Button from '../components/Button'
import Card from '../components/Card'

const LandingPage = () => {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-500 to-secondary-600 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Play. Win. Give Back.
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-50">
              Submit your scores, win amazing prizes, and support charities that matter
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <Button variant="secondary" size="lg">
                  Subscribe Now
                </Button>
              </Link>
              <a href="#how-it-works">
                <Button variant="outline" size="lg" className="bg-white text-primary-600 border-white hover:bg-primary-50">
                  Learn More
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center animate-slide-up">
              <div className="text-5xl mb-4">📝</div>
              <h3 className="text-2xl font-bold mb-4">1. Subscribe</h3>
              <p className="text-gray-600">
                Choose monthly or yearly subscription. Simple, transparent pricing.
              </p>
            </Card>
            <Card className="text-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <div className="text-5xl mb-4">⛳</div>
              <h3 className="text-2xl font-bold mb-4">2. Submit Scores</h3>
              <p className="text-gray-600">
                Enter up to 5 scores each month. Every score is an entry into the draw.
              </p>
            </Card>
            <Card className="text-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="text-5xl mb-4">🏆</div>
              <h3 className="text-2xl font-bold mb-4">3. Win & Give</h3>
              <p className="text-gray-600">
                Monthly draws for cash prizes. Plus, support your chosen charity!
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Prizes Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Win Amazing Rewards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center bg-gradient-to-br from-yellow-50 to-yellow-100">
              <div className="text-6xl mb-4">🥇</div>
              <h3 className="text-3xl font-bold mb-2">$5,000</h3>
              <p className="text-gray-600">First Prize</p>
            </Card>
            <Card className="text-center bg-gradient-to-br from-gray-50 to-gray-100">
              <div className="text-6xl mb-4">🥈</div>
              <h3 className="text-3xl font-bold mb-2">$2,000</h3>
              <p className="text-gray-600">Second Prize</p>
            </Card>
            <Card className="text-center bg-gradient-to-br from-orange-50 to-orange-100">
              <div className="text-6xl mb-4">🥉</div>
              <h3 className="text-3xl font-bold mb-2">$1,000</h3>
              <p className="text-gray-600">Third Prize</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Charity Impact */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Make a Real Difference</h2>
              <p className="text-lg text-gray-600 mb-6">
                Every subscription contributes to amazing charities. Choose the cause that matters most to you.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <span className="text-gray-700">10% of all subscriptions go directly to charities</span>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <span className="text-gray-700">Choose from verified, impactful organizations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <span className="text-gray-700">Track your contribution impact</span>
                </li>
              </ul>
            </div>
            <Card className="bg-gradient-to-br from-primary-50 to-secondary-50 p-8">
              <div className="text-center">
                <div className="text-5xl mb-4">❤️</div>
                <h3 className="text-3xl font-bold mb-4">$250,000+</h3>
                <p className="text-gray-600 mb-6">Donated to charities this year</p>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-primary-600">5,000+</p>
                    <p className="text-sm text-gray-600">Active Members</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-secondary-600">12</p>
                    <p className="text-sm text-gray-600">Partner Charities</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Simple Pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="text-center p-8">
              <h3 className="text-2xl font-bold mb-4">Monthly</h3>
              <div className="text-5xl font-bold mb-4 text-primary-600">$10</div>
              <p className="text-gray-600 mb-6">per month</p>
              <ul className="text-left space-y-3 mb-8">
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  Submit up to 5 scores/month
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  Enter monthly draws
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  Support your chosen charity
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  Cancel anytime
                </li>
              </ul>
              <Link to="/signup">
                <Button variant="outline" fullWidth>
                  Get Started
                </Button>
              </Link>
            </Card>
            <Card className="text-center p-8 border-4 border-primary-500 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                Best Value
              </div>
              <h3 className="text-2xl font-bold mb-4">Yearly</h3>
              <div className="text-5xl font-bold mb-4 text-primary-600">$100</div>
              <p className="text-gray-600 mb-2">per year</p>
              <p className="text-sm text-green-600 font-semibold mb-6">Save $20!</p>
              <ul className="text-left space-y-3 mb-8">
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  Submit up to 5 scores/month
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  Enter monthly draws
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  Support your chosen charity
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  2 months free
                </li>
              </ul>
              <Link to="/signup">
                <Button variant="primary" fullWidth>
                  Get Started
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8">
            Join thousands of members playing, winning, and making a difference
          </p>
          <Link to="/signup">
            <Button variant="secondary" size="lg">
              Subscribe Now
            </Button>
          </Link>
        </div>
      </section>
    </MainLayout>
  )
}

export default LandingPage
