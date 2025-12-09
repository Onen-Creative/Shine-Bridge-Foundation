import { motion } from 'framer-motion'
import { Quote, Star, Heart, TrendingUp, Users, BookOpen, Award } from 'lucide-react'
import { Link } from 'react-router-dom'

const Impact = () => {
  const stories = [
    {
      name: 'Michael',
      role: 'Student',
      story: 'I used to miss school because of lack of books. Now I have all the materials I need and my grades have improved.',
      image: '/assets/library.jpg',
      program: 'School Supplies Program'
    },
    {
      name: 'Sarah',
      role: 'Scholarship Beneficiary',
      story: 'Thanks to ShineBridge Foundation, I returned to school and now dream of becoming a doctor.',
      image: '/assets/graduation.jpg',
      program: 'Secondary Education Support'
    },
    {
      name: 'Maria',
      role: 'Donor',
      story: 'Sponsoring a child has been one of the most fulfilling experiences of my life. Seeing her progress is inspiring.',
      image: '/assets/discussion.jpg',
      program: 'Sponsorship Program'
    },
    {
      name: 'James',
      role: 'Refugee Student',
      story: 'The language classes helped me integrate into my new school. I now feel confident speaking English.',
      image: '/assets/skills.jpg',
      program: 'Urban Refugee Training'
    }
  ]

  const impactMetrics = [
    {
      icon: Users,
      number: '300+',
      label: 'Lives Transformed',
      description: 'Students who have benefited from our programs'
    },
    {
      icon: BookOpen,
      number: '5,000+',
      label: 'Books Distributed',
      description: 'Educational materials provided to schools'
    },
    {
      icon: Award,
      number: '95%',
      label: 'Success Rate',
      description: 'Students who improved their grades'
    },
    {
      icon: TrendingUp,
      number: '150+',
      label: 'Skills Trained',
      description: 'Refugees equipped with new abilities'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative text-white py-20 overflow-hidden">
        <div className="absolute inset-0" style={{backgroundImage: 'url(/assets/graduation.jpg)', backgroundSize: 'cover', backgroundPosition: 'center'}}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-black/60"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-shadow"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Changing Lives Through Education</h1>
            <p className="text-xl md:text-2xl max-w-4xl mx-auto">
              ShineBridge Foundation has reached hundreds of children, providing education, mentorship, and essential resources. Every success story represents a life transformed.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Impact by Numbers</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Measurable results that demonstrate the real difference we're making in communities across Uganda.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactMetrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-lg text-center"
              >
                <metric.icon className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-gray-900 mb-2">{metric.number}</div>
                <div className="text-lg font-semibold text-gray-900 mb-2">{metric.label}</div>
                <div className="text-gray-600 text-sm">{metric.description}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real stories from the children, families, and donors whose lives have been touched by our work.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {stories.map((story, index) => (
              <motion.div
                key={story.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-lg"
              >
                <div className="flex items-start mb-6">
                  <Quote className="h-8 w-8 text-primary-600 mr-4 flex-shrink-0 mt-1" />
                  <p className="text-lg text-gray-700 italic leading-relaxed">"{story.story}"</p>
                </div>
                
                <div className="flex items-center">
                  <img src={story.image} alt={story.name} className="w-12 h-12 rounded-full object-cover mr-4" />
                  <div>
                    <div className="font-semibold text-gray-900">{story.name}</div>
                    <div className="text-gray-600 text-sm">{story.role}</div>
                    <div className="text-primary-600 text-sm font-medium">{story.program}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Before and After Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Transformation in Action</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See the remarkable changes in academic performance and life outcomes for our beneficiaries.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-red-50 p-8 rounded-lg"
            >
              <h3 className="text-2xl font-bold text-red-800 mb-6">Before Our Intervention</h3>
              <ul className="space-y-4">
                <li className="flex items-center text-red-700">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                  High dropout rates due to financial constraints
                </li>
                <li className="flex items-center text-red-700">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                  Limited access to educational materials
                </li>
                <li className="flex items-center text-red-700">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                  Poor academic performance
                </li>
                <li className="flex items-center text-red-700">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                  Lack of career guidance and mentorship
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-green-50 p-8 rounded-lg"
            >
              <h3 className="text-2xl font-bold text-green-800 mb-6">After Our Support</h3>
              <ul className="space-y-4">
                <li className="flex items-center text-green-700">
                  <Star className="w-5 h-5 text-green-500 mr-3" />
                  95% student retention rate
                </li>
                <li className="flex items-center text-green-700">
                  <Star className="w-5 h-5 text-green-500 mr-3" />
                  Full access to quality educational resources
                </li>
                <li className="flex items-center text-green-700">
                  <Star className="w-5 h-5 text-green-500 mr-3" />
                  85% improvement in academic grades
                </li>
                <li className="flex items-center text-green-700">
                  <Star className="w-5 h-5 text-green-500 mr-3" />
                  Comprehensive mentorship and career planning
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">See How You Can Make an Impact</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Join our community of changemakers and help us write more success stories. Every contribution creates a ripple effect of positive change.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/volunteer" className="btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary-600 text-center">
                Volunteer With Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Impact