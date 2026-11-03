import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { CheckCircle2, Users, Target, Lightbulb, TrendingUp, Calendar, Award, ArrowRight, ChevronDown, ChevronUp, MessageCircle, Brain, Quote, X } from 'lucide-react';
import { MastermindFloatingButton } from '@/components/MastermindFloatingButton';
import { MastermindInterestForm } from '@/components/MastermindInterestForm';

const Mastermind = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-64 bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 text-white overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1920&q=80"
            alt="Business meeting"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Geometric Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-500 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-500 rounded-full blur-3xl"></div>
        </div>

        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>

        <div className="container max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-blue-500/20 text-blue-300 border-blue-400/30 hover:bg-blue-500/30 transition-all duration-300 px-4 py-1.5">
              12-month Mastermind Groups
            </Badge>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Your Inner Circle for <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Outer Impact</span>
            </h1>

            <p className="text-xl md:text-2xl mb-12 text-gray-300 leading-relaxed max-w-3xl mx-auto">
              We bring together courageous professionals, innovators, and changemakers who want to grow. Our Mastermind Groups are small, diverse, and designed for real transformation in both business and life.
            </p>

            {/* Trust Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              <div className="flex items-center justify-center gap-3">
                <Award className="w-5 h-5 text-blue-300" />
                <div>
                  <div className="text-white font-semibold text-sm">EDUQUA Certified</div>
                  <div className="text-xs text-gray-400">Swiss Quality</div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Users className="w-5 h-5 text-indigo-300" />
                <div>
                  <div className="text-white font-semibold text-sm">6 Seats</div>
                  <div className="text-xs text-gray-400">Per Group</div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Calendar className="w-5 h-5 text-purple-300" />
                <div>
                  <div className="text-white font-semibold text-sm">TBA</div>
                  <div className="text-xs text-gray-400">Start Date</div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-3">
                <TrendingUp className="w-5 h-5 text-amber-300" />
                <div>
                  <div className="text-white font-semibold text-sm">12 Months</div>
                  <div className="text-xs text-gray-400">Transformation</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0" style={{ marginBottom: '-1px' }}>
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="rgb(249, 250, 251)"/>
          </svg>
        </div>
      </section>

      {/* PROBLEM SECTION - Asymmetric Split Layout */}
      <section className="py-24 bg-gray-50 relative" style={{ marginTop: '-1px' }}>
        <div className="container max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Testimonial */}
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-72 h-72 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-12 shadow-2xl">
                <Quote className="w-16 h-16 text-blue-400 mb-6" />
                <blockquote className="text-2xl text-white font-medium leading-relaxed mb-6">
                  "Breakthroughs don't happen in isolation. They happen when diverse perspectives come together in a space built for honesty"
                </blockquote>
                <div className="flex items-center gap-4">
                  <img src="/assets/elisabeth.png" alt="Elisabeth Drzaic-Lang" className="w-16 h-16 rounded-full object-cover border-2 border-blue-400" />
                  <div>
                    <div className="text-white font-semibold">Elisabeth Drzaic-Lang</div>
                    <div className="text-gray-400">Head of the Academy and Chair</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Content Column */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">
                A Trusted Space for Real Leadership Growth
              </h2>

              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Users className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">Safe, Confidential Environment</h3>
                    <p className="text-gray-600 leading-relaxed text-lg">
                      A space for open dialogue, reflection, and real problem-solving. You meet regularly over 12 months, guided by experienced Chairs who know what it means to lead through change.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Target className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">Work Through Real Challenges</h3>
                    <p className="text-gray-600 leading-relaxed text-lg">
                      Gain insights and accountability from your peers. Reflect deeply, get challenged constructively, and grow sustainably with leaders facing similar complexities.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Lightbulb className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">Individual Coaching Support</h3>
                    <p className="text-gray-600 leading-relaxed text-lg">
                      Between group sessions, your Chair offers individual coaching to help you apply your learnings directly to your leadership and business.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 p-6 bg-white rounded-2xl border-l-4 border-blue-500 shadow-lg">
                <p className="text-xl text-gray-700 font-medium italic">
                  Growth happens together. Join a circle designed for transformation, personally and professionally.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT NUMBERS SECTION - Sophisticated Design */}
      <section className="py-20 bg-white relative">
        <div className="container max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-6xl font-bold text-gray-900 mb-2">12</div>
              <div className="text-sm uppercase tracking-wider text-gray-500 font-semibold">Group Sessions</div>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold text-gray-900 mb-2">24</div>
              <div className="text-sm uppercase tracking-wider text-gray-500 font-semibold">Hours of 1:1 Coaching</div>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold text-gray-900 mb-2">∞</div>
              <div className="text-sm uppercase tracking-wider text-gray-500 font-semibold">Alumni Network Access</div>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTION SECTION - Bento Grid Layout */}
      <section className="py-24 bg-gray-50">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              A Circle That Fits You. A Year That Transforms You.
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Mastermind Groups bring together 6 carefully matched professionals for 12 months of deep peer learning.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Large Card - Monthly Sessions */}
            <div className="lg:col-span-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-6">
                  <Users className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold mb-3">Monthly Mastermind Workshop</h3>
                <p className="text-xl text-blue-100 mb-6">1 session per month</p>
                <ul className="space-y-3 text-lg">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 mt-0.5 flex-shrink-0" />
                    <span>Work through your real challenges with your peer group</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 mt-0.5 flex-shrink-0" />
                    <span>Get constructive feedback and fresh perspectives</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 mt-0.5 flex-shrink-0" />
                    <span>Structured problem-solving with accountability</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Tall Card - 1:1 Coaching */}
            <div className="lg:row-span-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
              <div className="relative h-full flex flex-col">
                <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-6">
                  <MessageCircle className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold mb-3">1:1 Chair Coaching</h3>
                <p className="text-xl text-indigo-100 mb-6">2 hours per month</p>
                <ul className="space-y-3 text-lg flex-grow">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 mt-0.5 flex-shrink-0" />
                    <span>Personal guidance before & after sessions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 mt-0.5 flex-shrink-0" />
                    <span>Confidential space for leadership challenges</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 mt-0.5 flex-shrink-0" />
                    <span>Direct support applying insights</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Expert Sessions */}
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl p-10 text-white shadow-2xl">
              <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-6">
                <Brain className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold mb-3">Expert Sessions</h3>
              <p className="text-xl text-purple-100 mb-4">Quarterly</p>
              <p className="text-lg leading-relaxed">
                Learn from global innovators and thought leaders with cutting-edge frameworks.
              </p>
            </div>

            {/* Alumni Network */}
            <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-3xl p-10 text-white shadow-2xl">
              <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-6">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold mb-3">Alumni Network</h3>
              <p className="text-xl text-amber-100 mb-4">Lifelong</p>
              <p className="text-lg leading-relaxed">
                Join 200+ Academy Alumni with permanent network access.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DIFFERENTIATION SECTION - Comparison Table */}
      <section className="py-24 bg-white">
        <div className="container max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What Makes Our Mastermind Groups Different
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We've engineered every element for maximum impact
            </p>
          </div>

          {/* Comparison Table */}
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-slate-900 to-gray-900">
                    <th className="px-8 py-6 text-left text-white font-bold text-lg">Feature</th>
                    <th className="px-8 py-6 text-center text-white font-bold text-lg">Generic Programs</th>
                    <th className="px-8 py-6 text-center bg-blue-600 text-white font-bold text-lg">ISA Mastermind</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="font-semibold text-gray-900 mb-1">Scientific Group Matching</div>
                      <div className="text-sm text-gray-600">Using <span className="font-semibold text-blue-600">Principles You</span> (Ray Dalio) & Adam Grant research. We also match participants at similar points in their professional journey based on best practices</div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <X className="w-6 h-6 text-red-500 mx-auto" />
                    </td>
                    <td className="px-8 py-6 text-center bg-blue-50">
                      <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto" />
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="font-semibold text-gray-900 mb-1">Innovation-Specific Focus</div>
                      <div className="text-sm text-gray-600">Dedicated to innovation challenges, not generic leadership</div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <X className="w-6 h-6 text-red-500 mx-auto" />
                    </td>
                    <td className="px-8 py-6 text-center bg-blue-50">
                      <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto" />
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="font-semibold text-gray-900 mb-1">Practitioner-Led Chairs</div>
                      <div className="text-sm text-gray-600">Former C-suite executives & entrepreneurs, not consultants</div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <div className="text-gray-400 text-sm">Sometimes</div>
                    </td>
                    <td className="px-8 py-6 text-center bg-blue-50">
                      <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto" />
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="font-semibold text-gray-900 mb-1">Individual 1:1 Coaching</div>
                      <div className="text-sm text-gray-600">24 hours of personal coaching included</div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <X className="w-6 h-6 text-red-500 mx-auto" />
                    </td>
                    <td className="px-8 py-6 text-center bg-blue-50">
                      <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto" />
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="font-semibold text-gray-900 mb-1">Psychological Safety Protocol</div>
                      <div className="text-sm text-gray-600">Structured confidentiality & trust-building process</div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <div className="text-gray-400 text-sm">Basic</div>
                    </td>
                    <td className="px-8 py-6 text-center bg-blue-50">
                      <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto" />
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="font-semibold text-gray-900 mb-1">EDUQUA Certification</div>
                      <div className="text-sm text-gray-600">Swiss quality standard with recognized diploma</div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <X className="w-6 h-6 text-red-500 mx-auto" />
                    </td>
                    <td className="px-8 py-6 text-center bg-blue-50">
                      <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto" />
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="font-semibold text-gray-900 mb-1">Lifelong Alumni Network</div>
                      <div className="text-sm text-gray-600">200+ leaders, permanent access</div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <div className="text-gray-400 text-sm">Limited</div>
                    </td>
                    <td className="px-8 py-6 text-center bg-blue-50">
                      <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Principles You Callout */}
          <div className="mt-12 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-10 border-2 border-blue-200">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center flex-shrink-0">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Scientific Matching Process</h3>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  We match participants at similar stages in their professional journey to ensure shared context and relevant peer insights.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Using <span className="font-bold text-blue-600">Principles You</span> and Adam Grant's research, we create groups with complementary thinking styles and aligned values.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPEED FRAMEWORK SECTION */}
      <section className="py-24 bg-gray-50">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              The SPEED Framework
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Everything we do in our Mastermind Groups is built around five interconnected principles that drive real growth.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {/* S - Safe Space */}
            <div className="bg-blue-600 rounded-2xl p-8 text-white flex flex-col items-center text-center shadow-xl">
              <div className="text-6xl font-bold mb-6 opacity-90">S</div>
              <h3 className="text-xl font-bold mb-4">Safe Space</h3>
              <p className="text-blue-100 leading-relaxed text-sm">
                The environment where honest thinking happens.
              </p>
            </div>

            {/* P - Peers */}
            <div className="bg-blue-600 rounded-2xl p-8 text-white flex flex-col items-center text-center shadow-xl">
              <div className="text-6xl font-bold mb-6 opacity-90">P</div>
              <h3 className="text-xl font-bold mb-4">Peers</h3>
              <p className="text-blue-100 leading-relaxed text-sm">
                Like-minded leaders who challenge your assumptions.
              </p>
            </div>

            {/* E - Experiences */}
            <div className="bg-blue-600 rounded-2xl p-8 text-white flex flex-col items-center text-center shadow-xl">
              <div className="text-6xl font-bold mb-6 opacity-90">E</div>
              <h3 className="text-xl font-bold mb-4">Experiences</h3>
              <p className="text-blue-100 leading-relaxed text-sm">
                Challenging situations paired with structured reflection.
              </p>
            </div>

            {/* E - Exploring */}
            <div className="bg-blue-600 rounded-2xl p-8 text-white flex flex-col items-center text-center shadow-xl">
              <div className="text-6xl font-bold mb-6 opacity-90">E</div>
              <h3 className="text-xl font-bold mb-4">Exploring</h3>
              <p className="text-blue-100 leading-relaxed text-sm">
                The deliberate work of becoming a better leader.
              </p>
            </div>

            {/* D - Dedicated */}
            <div className="col-span-2 md:col-span-1 bg-blue-600 rounded-2xl p-8 text-white flex flex-col items-center text-center shadow-xl">
              <div className="text-6xl font-bold mb-6 opacity-90">D</div>
              <h3 className="text-xl font-bold mb-4">Dedicated</h3>
              <p className="text-blue-100 leading-relaxed text-sm">
                Partners committed to the journey over time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* JOURNEY TIMELINE - Linear Horizontal */}
      <section className="py-24 bg-gray-50 relative">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-5">
          <img
            src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1920&q=80"
            alt="Professional growth"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Your Path from Application to Alumni
            </h2>
          </div>

          {/* Linear Timeline */}
          <div className="relative max-w-6xl mx-auto">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-12 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 via-purple-500 to-amber-500"></div>

            <div className="grid md:grid-cols-4 gap-8 relative">
              {/* Step 1 */}
              <div className="relative text-center">
                <div className="bg-white rounded-2xl p-6 border-2 border-blue-500 shadow-xl mb-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-500 flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                    1
                  </div>
                  <div className="text-4xl mb-3">📝</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Apply</h3>
                  <p className="text-gray-600 text-sm">
                    Submit your application
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="relative text-center">
                <div className="bg-white rounded-2xl p-6 border-2 border-indigo-500 shadow-xl mb-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500 flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                    2
                  </div>
                  <div className="text-4xl mb-3">👥</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Match</h3>
                  <p className="text-gray-600 text-sm">
                    Scientific group matching
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative text-center">
                <div className="bg-white rounded-2xl p-6 border-2 border-purple-500 shadow-xl mb-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500 flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                    3
                  </div>
                  <div className="text-4xl mb-3">🤝</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Transform</h3>
                  <p className="text-gray-600 text-sm">
                    12-month journey
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="relative text-center">
                <div className="bg-white rounded-2xl p-6 border-2 border-amber-500 shadow-xl mb-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                    4
                  </div>
                  <div className="text-4xl mb-3">🎓</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Graduate</h3>
                  <p className="text-gray-600 text-sm">
                    EDUQUA diploma & Alumni
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* WHO THIS IS FOR - Split Layout */}
      <section className="py-24 bg-white">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left - Headline & Benefits */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">
                What You'll Experience
              </h2>

              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 shadow-lg border-l-4 border-blue-500">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <Users className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">A Safe, Confidential Space</h3>
                      <p className="text-gray-600">
                        Share your real challenges without judgment. What's discussed in your Mastermind stays in your Mastermind, creating trust and psychological safety for honest, vulnerable conversations.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg border-l-4 border-indigo-500">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center flex-shrink-0">
                      <MessageCircle className="w-6 h-6 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Speak Freely About Work Challenges</h3>
                      <p className="text-gray-600">
                        Talk openly about the pressures, doubts, and tough decisions that come with leadership, without the politics or pretense that often exist in your organization.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg border-l-4 border-purple-500">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Peer Accountability That Works</h3>
                      <p className="text-gray-600">
                        Get constructive challenges and follow-through support from peers who genuinely care about your success, not performance reviews, but real accountability from trusted equals.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg border-l-4 border-amber-500">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
                      <Lightbulb className="w-6 h-6 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Diverse Perspectives You Can Trust</h3>
                      <p className="text-gray-600">
                        Benefit from the collective wisdom of leaders from different industries, functions, and backgrounds, all carefully matched to complement your thinking style and challenge your blind spots.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Who It's For */}
            <div className="lg:mt-20">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl p-10 text-white shadow-2xl">
                <h3 className="text-3xl font-bold mb-8">Who It's For</h3>
                <p className="text-xl text-blue-100 mb-6">Leaders, founders, and innovators of all company sizes who:</p>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 mt-1 flex-shrink-0" />
                    <span className="text-lg">Are navigating change and complexity</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 mt-1 flex-shrink-0" />
                    <span className="text-lg">Want to move from ideas to implementation</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 mt-1 flex-shrink-0" />
                    <span className="text-lg">Seek accountability, reflection, and connection</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 mt-1 flex-shrink-0" />
                    <span className="text-lg">Believe growth happens together</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAIRS SECTION - Image Grid */}
      <section className="py-16 bg-gray-50 relative">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-5">
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&q=80"
            alt="Leadership"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Meet Your Guides
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our Chairs are carefully selected former executives and entrepreneurs who are motivated by giving back.
            </p>
          </div>

          <div className="space-y-8">
            {/* Carousel - Full Width */}
            <div className="relative h-[500px] flex items-center justify-center overflow-hidden">
              {/* Curved horizon line */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 1200 500" preserveAspectRatio="none">
                <path
                  d="M-200 250 Q 600 350, 1400 250"
                  stroke="rgba(59, 130, 246, 0.3)"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>

              {/* First image - leftmost */}
              <div className="absolute left-0 w-48 h-48 rounded-3xl overflow-hidden shadow-2xl z-10 transform -rotate-6">
                <img src="/assets/frank.png" alt="Chair" className="w-full h-full object-cover" />
              </div>

              {/* Second image - left-center */}
              <div className="absolute left-32 w-56 h-56 rounded-3xl overflow-hidden shadow-2xl z-20 transform -rotate-3">
                <img src="/assets/costas.png" alt="Chair" className="w-full h-full object-cover" />
              </div>

              {/* Third image - center, largest (featured) */}
              <div className="absolute left-1/2 -translate-x-1/2 w-72 h-72 rounded-3xl overflow-hidden shadow-2xl z-30">
                <img src="/assets/elisabeth.png" alt="Chair" className="w-full h-full object-cover" />
              </div>

              {/* Fourth image - right-center */}
              <div className="absolute right-32 w-56 h-56 rounded-3xl overflow-hidden shadow-2xl z-20 transform rotate-3">
                <img src="/assets/guenther.png" alt="Chair" className="w-full h-full object-cover" />
              </div>

              {/* Fifth image - rightmost */}
              <div className="absolute right-0 w-48 h-48 rounded-3xl overflow-hidden shadow-2xl z-10 transform rotate-6">
                <img src="/assets/uli.png" alt="Chair" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Content Below */}
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-3xl p-10 border-2 border-gray-200 shadow-xl">
                <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Expert Leadership from Those Who've Been There</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-700 text-lg">Former C-suite executives and board members</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-700 text-lg">Successful entrepreneurs with exit experience</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-700 text-lg">Deep expertise in innovation and transformation</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-700 text-lg">Motivated by giving back and creating impact</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 bg-gray-50">
        <div className="container max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Common Questions
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "How much time commitment is required?",
                a: "6 hours per month minimum: 4 hours for group sessions (typically half-day format), 2 hours for 1:1 coaching. Plus informal homework and reflection between sessions."
              },
              {
                q: "How are groups matched?",
                a: "We use a multi-factor approach combining psychometric assessment (Principles You), innovation mindset evaluation, professional background, and a personal conversation with a Chair. Our goal is complementary thinking styles and aligned commitment."
              },
              {
                q: "What if I can't attend a session?",
                a: "Attendance is expected for all sessions—commitment is critical to group dynamics. In exceptional circumstances, we offer makeup sessions or remote participation options."
              },
              {
                q: "Is this confidential?",
                a: "Absolutely. What's shared in Mastermind Groups stays in Mastermind Groups. This is a foundational principle that enables honest, vulnerable conversations."
              },
              {
                q: "What language are sessions conducted in?",
                a: "We offer both English and German groups, plus bilingual options depending on group composition and preference."
              },
              {
                q: "How is this different from executive coaching?",
                a: "Executive coaching is 1:1 with a coach. Mastermind Groups add the power of peer learning—you benefit from multiple perspectives, diverse experiences, and mutual accountability. Plus you get 1:1 coaching alongside the group work."
              },
              {
                q: "What's the ROI?",
                a: "Members typically report: clearer strategic direction, faster decision-making, stronger leadership presence, reduced isolation, and concrete innovation outcomes. The real value is both tangible (better decisions, new initiatives) and intangible (confidence, perspective, network)."
              },
              {
                q: "When does the next cohort start?",
                a: "We launch two cohorts annually. The start date for the next cohort is TBA, with spots limited to 20 participants across 3 groups."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl border-2 border-gray-100 overflow-hidden">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-8 py-6 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="text-lg font-semibold text-gray-900 text-left">{faq.q}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-6 h-6 text-blue-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-8 pb-6 bg-gray-50">
                    <p className="text-gray-600 leading-relaxed text-lg">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=1920&q=80"
            alt="Success"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="container max-w-5xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8">
            Ready to Stop Leading Alone?
          </h2>
          <p className="text-2xl md:text-3xl mb-12 text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Applications close May 31, 2026. Your transformation starts with a conversation.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100 px-12 py-8 text-2xl font-bold shadow-2xl transition-all duration-300 group"
              onClick={() => window.open('https://docs.google.com/forms/d/e/1FAIpQLSfOBFVAeOR1LOH8W7gii5E0V8fv_myycPkSLizkTrEN5N_wPA/viewform?usp=dialog', '_blank')}
            >
              Apply for the Next Cohort
              <ArrowRight className="ml-3 w-7 h-7" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 text-white border-2 border-white/30 hover:bg-white/20 px-12 py-8 text-2xl font-semibold backdrop-blur-sm"
              onClick={() => setIsFormOpen(true)}
            >
              <MessageCircle className="mr-3 w-7 h-7" />
              Request more information
            </Button>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-8 text-blue-100 mb-8">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6" />
              <span className="text-lg">No obligation</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6" />
              <span className="text-lg">48-hour response</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6" />
              <span className="text-lg">Rolling admissions</span>
            </div>
          </div>

          <p className="text-lg text-blue-100">
            Or email us at <a href="mailto:office@innovators-serendipity.com" className="text-white font-semibold underline hover:text-blue-200 transition-colors">office@innovators-serendipity.com</a> to get all your questions answered.
          </p>
        </div>
      </section>

      {/* CLOSING */}
      <section className="py-24 bg-white">
        <div className="container max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
            Ready to Join?
          </h2>
          <p className="text-2xl text-gray-600 leading-relaxed mb-6">
            Spots are limited — because depth requires space.
          </p>
          <p className="text-2xl font-semibold text-gray-900 mb-12">
            Commit for one year. Transform forever.
          </p>
          <div className="inline-block px-8 py-4 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl border-2 border-blue-200">
            <p className="text-xl text-gray-900 font-semibold">
              You'll have a community that continues to challenge and support you long after the program ends.
            </p>
          </div>
        </div>
      </section>

      {/* Interest Form Modal */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="sr-only">Register Your Interest</DialogTitle>
          </DialogHeader>
          <MastermindInterestForm language="en" />
        </DialogContent>
      </Dialog>

      {/* Floating Apply Button */}
      <MastermindFloatingButton language="en" />

      <Footer />
    </div>
  );
};

export default Mastermind;
