import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Mission */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img src="/assets/Minimalist Logo - Shine Bridge Foundation.png" alt="ShineBridge Foundation" className="h-10 w-10" />
              <span className="text-xl font-bold">ShineBridge Foundation</span>
            </div>
            <p className="text-gray-300 mb-4">
              Empowering every child to learn, dream, and succeed through quality education and mentorship in Uganda.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-6 w-6 text-gray-400 hover:text-primary-500 cursor-pointer transition-colors" />
              <Instagram className="h-6 w-6 text-gray-400 hover:text-primary-500 cursor-pointer transition-colors" />
              <Twitter className="h-6 w-6 text-gray-400 hover:text-primary-500 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/programs" className="text-gray-300 hover:text-white transition-colors">Programs</Link></li>
              <li><Link to="/impact" className="text-gray-300 hover:text-white transition-colors">Impact</Link></li>
              <li><Link to="/volunteer" className="text-gray-300 hover:text-white transition-colors">Volunteer</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-primary-500" />
                <span className="text-gray-300">Kasayi Village, Mukono District, Uganda</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-primary-500" />
                <span className="text-gray-300">+256 760264393</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-primary-500" />
                <span className="text-gray-300">onendavid23@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 md:mb-0">
              © 2025 ShineBridge Foundation. All rights reserved. Built with ❤️ for children's education.
            </p>
            <div className="flex items-center space-x-2 text-gray-400">
              <span className="text-sm">Developed by</span>
              <img src="/assets/Onen Creative Logo.png" alt="Onen Creative" className="h-6 w-6" />
              <span className="text-sm font-medium">Onen Creative</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer