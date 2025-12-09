import { motion } from 'framer-motion'
import { GraduationCap, Globe, Lightbulb, Gift, MessageCircle, UserCheck, ArrowRight } from 'lucide-react'

const Programs = () => {
  const programs = [
    {
      title: 'Secondary Education Support',
      description: 'We provide scholarships, school supplies, uniforms, and meals to underprivileged secondary school students, ensuring they continue their education without interruption.',
      icon: GraduationCap,
      color: 'bg-blue-500',
      features: ['Full and partial scholarships', 'School uniforms and supplies', 'Daily nutritious meals', 'Transportation support']
    },
    {
      title: 'Urban Refugee Training',
      description: 'Refugee children and youth receive language classes, vocational training, and mentorship to integrate successfully into schools and communities.',
      icon: Globe,
      color: 'bg-green-500',
      features: ['English and local language classes', 'Vocational skills training', 'Cultural integration support', 'Mentorship programs']
    },
    {
      title: 'Sciences & Language Facilitation',
      description: 'We strengthen STEM and language learning through teacher support, labs, and workshops that ignite curiosity and skills.',
      icon: Lightbulb,
      color: 'bg-purple-500',
      features: ['STEM laboratory equipment', 'Teacher training workshops', 'Science fair competitions', 'Language immersion programs']
    },
    {
      title: 'School Supplies & Materials',
      description: 'We supply textbooks, learning guides, and materials to enhance classroom learning and student outcomes.',
      icon: Gift,
      color: 'bg-orange-500',
      features: ['Textbooks and workbooks', 'Digital learning resources', 'Classroom furniture', 'Educational technology']
    },
    {
      title: 'Guidance & Counselling Services',
      description: 'Students receive mentorship, career guidance, and psychosocial support to navigate academic and life challenges.',
      icon: MessageCircle,
      color: 'bg-pink-500',
      features: ['One-on-one counseling', 'Career guidance sessions', 'Mental health support', 'Life skills training']
    },
    {
      title: 'Scholarships & Sponsorships',
      description: 'Donors are matched with students in need, providing full or partial financial support and tracking academic progress to see the tangible impact.',
      icon: UserCheck,
      color: 'bg-indigo-500',
      features: ['Direct donor-student matching', 'Progress tracking system', 'Regular updates and reports', 'Long-term relationship building']
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative text-white py-20 overflow-hidden">
        <div className="absolute inset-0" style={{backgroundImage: 'url(/assets/discussion.jpg)', backgroundSize: 'cover', backgroundPosition: 'center'}}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-black/60"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-shadow"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Programs</h1>
            <p className="text-xl md:text-2xl max-w-4xl mx-auto">
              Comprehensive educational support designed to break barriers and create opportunities for every child in Uganda.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {programs.map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="p-8">
                  <div className="flex items-center mb-6">
                    <div className={`${program.color} w-16 h-16 rounded-lg flex items-center justify-center mr-4`}>
                      <program.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{program.title}</h3>
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">{program.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {program.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-gray-600">
                          <ArrowRight className="h-4 w-4 text-primary-600 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Program Impact</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how our programs are making a real difference in the lives of children across Uganda.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white p-6 rounded-lg shadow-lg text-center"
            >
              <div className="text-3xl font-bold text-primary-600 mb-2">95%</div>
              <div className="text-gray-600">Student Retention Rate</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-6 rounded-lg shadow-lg text-center"
            >
              <div className="text-3xl font-bold text-primary-600 mb-2">85%</div>
              <div className="text-gray-600">Grade Improvement</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white p-6 rounded-lg shadow-lg text-center"
            >
              <div className="text-3xl font-bold text-primary-600 mb-2">200+</div>
              <div className="text-gray-600">Active Scholarships</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white p-6 rounded-lg shadow-lg text-center"
            >
              <div className="text-3xl font-bold text-primary-600 mb-2">50+</div>
              <div className="text-gray-600">Partner Schools</div>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Support Our Programs?</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Choose a program that resonates with you and help us create lasting change in a child's life.
            </p>

          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Programs