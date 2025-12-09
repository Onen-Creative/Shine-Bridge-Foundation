import { motion } from 'framer-motion'
import { ArrowRight, Users, BookOpen, Heart, GraduationCap, Globe, Lightbulb, Gift, MessageCircle, UserCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

const Home = () => {
  const stats = [
    { number: '300+', label: 'Students Sponsored', icon: Users },
    { number: '5,000+', label: 'Textbooks Distributed', icon: BookOpen },
    { number: '150+', label: 'Refugees Trained', icon: Globe },
    { number: '120+', label: 'Volunteers Engaged', icon: Heart },
  ]

  const programs = [
    {
      title: 'Secondary Education Support',
      description: 'Scholarships, school uniforms, and meals to ensure uninterrupted learning.',
      icon: GraduationCap,
      color: 'bg-blue-500'
    },
    {
      title: 'Urban Refugee Training',
      description: 'Language courses, vocational skills, and mentorship for refugee children.',
      icon: Globe,
      color: 'bg-green-500'
    },
    {
      title: 'Sciences & Language Facilitation',
      description: 'STEM labs, language classes, and teacher workshops to enhance learning outcomes.',
      icon: Lightbulb,
      color: 'bg-purple-500'
    },
    {
      title: 'School Supplies & Materials',
      description: 'Textbooks, guides, and stationery to equip classrooms for success.',
      icon: Gift,
      color: 'bg-orange-500'
    },
    {
      title: 'Guidance & Counselling Services',
      description: 'Mentorship, career guidance, and psychosocial support.',
      icon: MessageCircle,
      color: 'bg-pink-500'
    },
    {
      title: 'Scholarships & Sponsorships',
      description: 'Connect donors with children to provide personalized support.',
      icon: UserCheck,
      color: 'bg-indigo-500'
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0" style={{backgroundImage: 'url(/assets/learners.jpg)', backgroundSize: 'cover', backgroundPosition: 'center'}}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-black/60"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold mb-6 text-shadow"
            >
              Empowering Every Child to Learn, Dream, and Succeed
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto text-shadow"
            >
              We provide education, mentorship, and resources to underprivileged children and urban refugees across Uganda, transforming dreams into reality.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link to="/volunteer" className="btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary-600 text-center">
                Volunteer
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Impact Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center bg-white p-6 rounded-lg shadow-lg"
              >
                <stat.icon className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Programs</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive support systems designed to break barriers and create opportunities for every child.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className={`${program.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <program.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{program.title}</h3>
                <p className="text-gray-600 mb-4">{program.description}</p>
                <Link to="/programs" className="text-primary-600 font-medium flex items-center hover:text-primary-700">
                  Learn More <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Story Section */}
      <section className="py-16 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Success Stories</h2>
            <div className="bg-white p-8 rounded-lg shadow-lg max-w-4xl mx-auto">
              <div className="text-6xl text-primary-600 mb-4">"</div>
              <p className="text-xl md:text-2xl text-gray-700 mb-6 italic">
                Thanks to ShineBridge Foundation, I returned to school and now dream of becoming a doctor.
              </p>
              <div className="flex items-center justify-center">
                <div className="text-center">
                  <p className="font-semibold text-gray-900">Sarah</p>
                  <p className="text-gray-600">Scholarship Beneficiary</p>
                </div>
              </div>
            </div>
            <div className="mt-8">
              <Link to="/impact" className="btn-primary">
                Read More Stories
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Make a Difference?</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Join us in transforming lives through education. Every contribution, no matter how small, creates ripples of change.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/volunteer" className="btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-gray-900 text-center">
                Become a Volunteer
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home