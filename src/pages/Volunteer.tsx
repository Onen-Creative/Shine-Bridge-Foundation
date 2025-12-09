import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Users, Calendar, Building, MessageSquare, ArrowRight } from 'lucide-react'
import VolunteerForm from '../components/VolunteerForm'

const Volunteer = () => {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedRole, setSelectedRole] = useState('')
  const volunteerRoles = [
    {
      title: 'Mentorship & Tutoring',
      description: 'Provide one-on-one academic support and life guidance to students in need.',
      icon: Users,
      color: 'bg-blue-500',
      commitment: '4-6 hours per week',
      skills: ['Teaching experience', 'Patience', 'Communication skills']
    },
    {
      title: 'Event Organization',
      description: 'Help plan and execute fundraising events, educational workshops, and community gatherings.',
      icon: Calendar,
      color: 'bg-green-500',
      commitment: '8-10 hours per month',
      skills: ['Event planning', 'Project management', 'Creativity']
    },
    {
      title: 'Administrative Support',
      description: 'Assist with data entry, communications, grant writing, and organizational tasks.',
      icon: Building,
      color: 'bg-purple-500',
      commitment: '5-8 hours per week',
      skills: ['Computer literacy', 'Organization', 'Attention to detail']
    },
    {
      title: 'Community Outreach',
      description: 'Connect with local communities to identify children in need and build partnerships.',
      icon: MessageSquare,
      color: 'bg-orange-500',
      commitment: '6-8 hours per week',
      skills: ['Communication', 'Cultural sensitivity', 'Networking']
    }
  ]

  const benefits = [
    'Make a direct impact on children\'s lives',
    'Gain valuable experience in education and development',
    'Build meaningful connections with the community',
    'Develop leadership and professional skills',
    'Receive volunteer certificates and references',
    'Join a passionate community of changemakers'
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative text-white py-20 overflow-hidden">
        <div className="absolute inset-0" style={{backgroundImage: 'url(/assets/skills.jpg)', backgroundSize: 'cover', backgroundPosition: 'center'}}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-black/60"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-shadow"
          >
            <Heart className="h-16 w-16 text-secondary-500 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Be the Change a Child Needs</h1>
            <p className="text-xl md:text-2xl max-w-4xl mx-auto mb-8">
              Volunteers are the heartbeat of ShineBridge Foundation. Join us to mentor, teach, organize events, or support our programs.
            </p>
            <button 
              onClick={() => setIsFormOpen(true)}
              className="btn-secondary text-lg px-8 py-4"
            >
              Apply to Volunteer
            </button>
          </motion.div>
        </div>
      </section>

      {/* Volunteer Roles */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Volunteer Opportunities</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose a role that matches your skills and passion. Every contribution makes a difference.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {volunteerRoles.map((role, index) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-center mb-6">
                  <div className={`${role.color} w-16 h-16 rounded-lg flex items-center justify-center mr-4`}>
                    <role.icon className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{role.title}</h3>
                    <p className="text-primary-600 font-medium">{role.commitment}</p>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed">{role.description}</p>
                
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Skills Needed:</h4>
                  <div className="flex flex-wrap gap-2">
                    {role.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                <button 
                  onClick={() => {
                    setSelectedRole(role.title)
                    setIsFormOpen(true)
                  }}
                  className="btn-primary w-full"
                >
                  Apply for This Role
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Volunteer */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Why Volunteer With Us?</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Volunteering with ShineBridge Foundation is more than giving back—it's about being part of a transformative journey that changes lives, including your own.
              </p>
              
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-center"
                  >
                    <ArrowRight className="h-5 w-5 text-primary-600 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <div className="text-center mb-6">
                <Users className="h-16 w-16 text-primary-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900">Join Our Community</h3>
              </div>
              
              <div className="space-y-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600">120+</div>
                  <div className="text-gray-600">Active Volunteers</div>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600">500+</div>
                  <div className="text-gray-600">Volunteer Hours Monthly</div>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600">98%</div>
                  <div className="text-gray-600">Volunteer Satisfaction</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Volunteer Process */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How to Get Started</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Simple steps to begin your volunteer journey with ShineBridge Foundation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center"
            >
              <div className="bg-primary-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Apply Online</h3>
              <p className="text-gray-600">Fill out our volunteer application form and tell us about your interests and availability.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="bg-primary-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Interview & Training</h3>
              <p className="text-gray-600">Participate in a brief interview and attend our volunteer orientation and training session.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center"
            >
              <div className="bg-primary-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Start Volunteering</h3>
              <p className="text-gray-600">Begin your volunteer work and start making a positive impact in children's lives.</p>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Change Lives?</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Take the first step towards making a meaningful difference. Your time and skills can transform a child's future.
            </p>
            <button 
              onClick={() => setIsFormOpen(true)}
              className="btn-secondary text-lg px-8 py-4"
            >
              Apply to Volunteer Today
            </button>
          </motion.div>
        </div>
      </section>

      <VolunteerForm 
        isOpen={isFormOpen} 
        onClose={() => {
          setIsFormOpen(false)
          setSelectedRole('')
        }} 
        selectedRole={selectedRole}
      />
    </div>
  )
}

export default Volunteer