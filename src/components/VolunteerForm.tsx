import { useForm } from 'react-hook-form'
import { X, Send } from 'lucide-react'

interface VolunteerFormData {
  name: string
  email: string
  phone: string
  role: string
  experience: string
  availability: string
  motivation: string
}

interface VolunteerFormProps {
  isOpen: boolean
  onClose: () => void
  selectedRole?: string
}

const VolunteerForm = ({ isOpen, onClose, selectedRole = '' }: VolunteerFormProps) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<VolunteerFormData>()

  const onSubmit = (data: VolunteerFormData) => {
    const subject = encodeURIComponent(`Volunteer Application - ${data.role}`)
    const body = encodeURIComponent(
      `Dear ShineBridge Foundation,

I am interested in volunteering with your organization.

Application Details:
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Preferred Role: ${data.role}
Experience: ${data.experience}
Availability: ${data.availability}

Motivation:
${data.motivation}

Thank you for considering my application.

Best regards,
${data.name}`
    )
    
    window.location.href = `mailto:onendavid23@gmail.com?subject=${subject}&body=${body}`
    reset()
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">Volunteer Application</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                {...register('name', { required: 'Name is required' })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Your full name"
              />
              {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                {...register('email', { 
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address'
                  }
                })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="your.email@example.com"
              />
              {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                {...register('phone', { required: 'Phone number is required' })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="+256 XXX XXX XXX"
              />
              {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Preferred Role *
              </label>
              <select
                {...register('role', { required: 'Please select a role' })}
                defaultValue={selectedRole}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="">Select a role</option>
                <option value="Mentorship & Tutoring">Mentorship & Tutoring</option>
                <option value="Event Organization">Event Organization</option>
                <option value="Administrative Support">Administrative Support</option>
                <option value="Community Outreach">Community Outreach</option>
              </select>
              {errors.role && <p className="mt-1 text-sm text-red-600">{errors.role.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Relevant Experience
            </label>
            <textarea
              {...register('experience')}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Tell us about your relevant experience, skills, or qualifications..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Availability *
            </label>
            <input
              type="text"
              {...register('availability', { required: 'Please specify your availability' })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="e.g., Weekends, 4-6 hours per week, flexible schedule"
            />
            {errors.availability && <p className="mt-1 text-sm text-red-600">{errors.availability.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Why do you want to volunteer with us? *
            </label>
            <textarea
              {...register('motivation', { required: 'Please tell us your motivation' })}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Share your motivation for volunteering with ShineBridge Foundation..."
            />
            {errors.motivation && <p className="mt-1 text-sm text-red-600">{errors.motivation.message}</p>}
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 btn-primary flex items-center justify-center"
            >
              <Send className="h-5 w-5 mr-2" />
              Submit Application
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default VolunteerForm