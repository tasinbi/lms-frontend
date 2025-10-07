import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Button } from '../components/ui/Button';

export const HomePage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();

  return (
    <div className="bg-gray-900">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-white mb-6">
                Ace Your <span className="text-red-500">University Admission</span> with Confidence
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                Prepare for your dream university with our <span className="font-semibold">expert-led courses</span> covering all major subjects - completely <span className="text-green-400 font-semibold">FREE</span>
              </p>
              <div className="flex items-center gap-4 mb-8">
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500 border-2 border-gray-900"></div>
                  <div className="w-10 h-10 rounded-full bg-green-500 border-2 border-gray-900"></div>
                  <div className="w-10 h-10 rounded-full bg-purple-500 border-2 border-gray-900"></div>
                  <div className="w-10 h-10 rounded-full bg-red-500 border-2 border-gray-900 flex items-center justify-center text-white text-xs font-bold">
                    +8k
                  </div>
                </div>
                <p className="text-gray-300">
                  <span className="font-bold text-white">15,000+</span> students got admitted using our platform
                </p>
              </div>
              <div className="flex gap-4">
                <Button size="lg" onClick={() => navigate('/login')} className="bg-red-600 hover:bg-red-700">
                  START PREPARING NOW
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate('/courses')} className="text-white border-white hover:bg-gray-800">
                  Browse Courses
                </Button>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="flex items-start gap-2">
                  <div className="text-green-400 mt-1">✓</div>
                  <div>
                    <p className="text-white font-semibold">Expert Faculty</p>
                    <p className="text-gray-400 text-sm">Learn from top university graduates</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="text-green-400 mt-1">✓</div>
                  <div>
                    <p className="text-white font-semibold">Previous Year Questions</p>
                    <p className="text-gray-400 text-sm">Practice with actual admission tests</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="text-green-400 mt-1">✓</div>
                  <div>
                    <p className="text-white font-semibold">Live Mock Tests</p>
                    <p className="text-gray-400 text-sm">Real exam simulation experience</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="text-green-400 mt-1">✓</div>
                  <div>
                    <p className="text-white font-semibold">Performance Analysis</p>
                    <p className="text-gray-400 text-sm">Track your preparation progress</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Progress Card */}
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <div className="bg-yellow-400 text-gray-900 rounded-lg px-4 py-2 inline-block mb-6 font-semibold">
                Top Performer
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Your Progress</h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700 font-medium">Physics</span>
                    <span className="text-blue-600 font-semibold">92%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-blue-500 h-3 rounded-full" style={{ width: '92%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700 font-medium">Chemistry</span>
                    <span className="text-green-600 font-semibold">88%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-green-500 h-3 rounded-full" style={{ width: '88%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700 font-medium">Mathematics</span>
                    <span className="text-orange-600 font-semibold">85%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-orange-500 h-3 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700 font-medium">English</span>
                    <span className="text-purple-600 font-semibold">90%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-purple-500 h-3 rounded-full" style={{ width: '90%' }}></div>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-red-50 rounded-lg flex items-start gap-3">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">!</span>
                </div>
                <div>
                  <p className="text-gray-900 font-semibold text-sm">Recommendation</p>
                  <p className="text-gray-600 text-xs mt-1">Focus more on Math concepts. Practice 20 more questions daily.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Why Choose Rethink?
            </h2>
            <p className="text-xl text-gray-400">
              Everything you need for successful university admission
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 hover:border-blue-500 transition">
              <div className="w-14 h-14 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Previous Year Questions
              </h3>
              <p className="text-gray-400">
                Access 10+ years of actual university admission test questions with detailed solutions
              </p>
            </div>

            <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 hover:border-orange-500 transition">
              <div className="w-14 h-14 bg-orange-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Expert Instructors
              </h3>
              <p className="text-gray-400">
                Learn from graduates of top universities like BUET, DU Medical, and IBA
              </p>
            </div>

            <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 hover:border-green-500 transition">
              <div className="w-14 h-14 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Performance Analytics
              </h3>
              <p className="text-gray-400">
                Track your preparation with detailed analytics and identify weak areas
              </p>
            </div>

            <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 hover:border-purple-500 transition">
              <div className="w-14 h-14 bg-purple-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Live Mock Tests
              </h3>
              <p className="text-gray-400">
                Experience real exam environment with timed mock tests every week
              </p>
            </div>

            <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 hover:border-pink-500 transition">
              <div className="w-14 h-14 bg-pink-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                100% FREE Access
              </h3>
              <p className="text-gray-400">
                All courses and materials are completely free for students
              </p>
            </div>

            <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 hover:border-red-500 transition">
              <div className="w-14 h-14 bg-red-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Proven Success Rate
              </h3>
              <p className="text-gray-400">
                85% of our students get admitted to their desired universities
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Courses */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-4">
            <p className="text-red-500 font-semibold mb-2">FRESH CONTENT DAILY</p>
            <h2 className="text-4xl font-bold text-white mb-4">
              Popular Admission Courses
            </h2>
            <p className="text-xl text-gray-400">
              Prepare for your target university with our specialized courses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              { title: 'Medical Admission 2025', category: 'MEDICAL ADMISSION', color: 'purple', desc: 'Complete preparation for MBBS/BDS admission - Physics, Chemistry, Biology' },
              { title: 'BUET Admission 2025', category: 'ENGINEERING ADMISSION', color: 'blue', desc: 'Complete preparation for engineering universities - Math, Physics, Chemistry' },
              { title: "DU 'Ka' Unit 2025", category: 'UNIVERSITY ADMISSION', color: 'green', desc: 'Dhaka University admission preparation - Bangla, English, General Knowledge' },
              { title: 'IBA MBA/BBA 2025', category: 'BUSINESS ADMISSION', color: 'red', desc: 'Complete IBA preparation - Math, English, Analytical ability' },
            ].map((course, index) => (
              <div 
                key={index}
                onClick={() => navigate('/courses')}
                className={`bg-${course.color}-600 rounded-xl p-6 text-white relative overflow-hidden group hover:shadow-2xl transition cursor-pointer`}
              >
                <div className={`absolute top-4 right-4 bg-white text-${course.color}-600 px-3 py-1 rounded-full text-xs font-bold`}>
                  NEW
                </div>
                <div className="mb-4">
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <p className="text-sm opacity-90 mb-2">{course.category}</p>
                  <h3 className="text-xl font-bold mb-3">{course.title}</h3>
                  <p className="text-sm opacity-90 mb-4">{course.desc}</p>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    <span>150+ Lessons</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span>5000+ MCQs</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    <span>Weekly Mock Tests</span>
                  </div>
                </div>
                <button className="mt-6 w-full bg-white text-purple-600 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition">
                  Start Practice →
                </button>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button 
              onClick={() => navigate('/courses')}
              className="bg-gray-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-700 transition"
            >
              View All Courses →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};