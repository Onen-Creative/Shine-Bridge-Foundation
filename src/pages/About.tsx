import { motion } from 'framer-motion'
import { Target, Eye, Heart, Shield, Users, Award, Zap } from 'lucide-react'

const About = () => {
  const values = [
    {
      title: 'Equity',
      description: 'Every child deserves an equal chance to succeed.',
      icon: Shield,
      color: 'bg-blue-500'
    },
    {
      title: 'Integrity',
      description: 'We act with honesty and accountability in all our work.',
      icon: Heart,
      color: 'bg-red-500'
    },
    {
      title: 'Empowerment',
      description: 'We strengthen children, families, and communities.',
      icon: Zap,
      color: 'bg-yellow-500'
    },
    {
      title: 'Collaboration',
      description: 'We partner with schools, communities, and donors to maximize impact.',
      icon: Users,
      color: 'bg-green-500'
    },
    {
      title: 'Excellence',
      description: 'We pursue the highest standards in education and mentorship.',
      icon: Award,
      color: 'bg-purple-500'
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative text-white py-20 overflow-hidden">
        <div className="absolute inset-0" style={{backgroundImage: 'url(/assets/assembly.jpg)', backgroundSize: 'cover', backgroundPosition: 'center'}}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-black/60"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-shadow"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About ShineBridge Foundation</h1>
            <p className="text-xl md:text-2xl max-w-4xl mx-auto">
              Dedicated to creating lasting change through education, mentorship, and community empowerment in Uganda.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <div className="flex items-center mb-6">
                <Target className="h-12 w-12 text-primary-600 mr-4" />
                <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                "To provide equitable access to quality education and mentorship for underprivileged children and urban refugees in Uganda."
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <div className="flex items-center mb-6">
                <Eye className="h-12 w-12 text-primary-600 mr-4" />
                <h2 className="text-3xl font-bold text-gray-900">Our Vision</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                "A Uganda where every child has the knowledge, resources, and support to build a brighter future."
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide our work and define our commitment to the children we serve.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-lg text-center"
              >
                <div className={`${value.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Approach</h2>
            <div className="bg-primary-50 p-8 rounded-lg max-w-4xl mx-auto">
              <p className="text-xl text-gray-700 leading-relaxed">
                "We identify children in need, provide them with education and mentorship, and track their progress to ensure life-changing results."
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="bg-primary-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Identify</h3>
              <p className="text-gray-600">We locate children and communities most in need of educational support and resources.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center"
            >
              <div className="bg-primary-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Provide</h3>
              <p className="text-gray-600">We deliver comprehensive education, mentorship, and essential resources to support learning.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-center"
            >
              <div className="bg-primary-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Track</h3>
              <p className="text-gray-600">We monitor progress and measure impact to ensure sustainable, life-changing results.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Introduction */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <Users className="h-16 w-16 text-primary-500 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Meet Our Team</h2>
            <p className="text-xl max-w-4xl mx-auto mb-8">
              Our team combines experience, passion, and dedication to give every child the opportunity to succeed.
            </p>
            <div className="bg-gray-800 p-8 rounded-lg max-w-4xl mx-auto">
              <p className="text-lg leading-relaxed">
                Led by passionate educators, community leaders, and development professionals, our team works tirelessly to break down barriers to education. We believe that when we invest in a child's education, we invest in Uganda's future.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default About