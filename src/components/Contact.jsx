import React , { useState }  from 'react'
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa"

const Contact = () => {

   const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "",
    budget: "",
    details: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // WhatsApp phone number (international format, no spaces)
    const phoneNumber = "237696951042"; // Cameroon code example (+237)
    const message = `Hello! 👋
My name is ${formData.name}.
Email: ${formData.email}
Company: ${formData.company}
Project Type: ${formData.projectType}
Budget: ${formData.budget}

Project Details:
${formData.details}`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <section className="py-20 bg-white">
      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-extrabold text-gray-800">
          Let's <span className="text-blue-500">Work</span>{" "}
          <span className="text-orange-400">Together</span>
        </h2>
        <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
          Ready to transform your ideas into digital reality? Get in touch and
          let's discuss your project.
        </p>
      </div>

      {/* Contact Section */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-6">
        {/* Left Info Panel */}
        <div className="space-y-10">
          <h3 className="text-2xl font-bold text-gray-800">Get in Touch</h3>

          <div className="flex items-start gap-4">
            <div className="bg-gradient-to-r from-blue-500 to-orange-400 text-white p-3 rounded-xl">
              <FaEnvelope size={20} />
            </div>
            <div>
              <p className="font-semibold">Email Us</p>
              <p className="text-gray-600">hello@geniustech.com</p>
              <p className="text-gray-600">projects@geniustech.com</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-gradient-to-r from-blue-500 to-orange-400 text-white p-3 rounded-xl">
              <FaPhoneAlt size={20} />
            </div>
            <div>
              <p className="font-semibold">Call Us</p>
              <p className="text-gray-600">+1 (555) 123-4567</p>
              <p className="text-gray-600">+1 (555) 987-6543</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-gradient-to-r from-blue-500 to-orange-400 text-white p-3 rounded-xl">
              <FaMapMarkerAlt size={20} />
            </div>
            <div>
              <p className="font-semibold">Visit Us</p>
              <p className="text-gray-600">123 Innovation Drive</p>
              <p className="text-gray-600">Tech Valley, CA 94025</p>
            </div>
          </div>

          <div>
            <p className="font-semibold mt-8">Follow Us</p>
            <div className="flex gap-4 mt-2 text-gray-600">
              {/* Replace with your social links */}
              <a href="#" className="hover:text-blue-500">Facebook</a>
              <a href="#" className="hover:text-blue-500">LinkedIn</a>
              <a href="#" className="hover:text-blue-500">Twitter</a>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="bg-gray-50 p-8 rounded-3xl shadow-sm">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">
            Start Your Project
          </h3>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <div>
                <label className="block font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
            </div>

            <div>
              <label className="block font-medium text-gray-700 mb-2">
                Company Name
              </label>
              <input
                type="text"
                name="company"
                placeholder="Your Company"
                value={formData.company}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block font-medium text-gray-700 mb-2">
                  Project Type *
                </label>
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="">Select Project Type</option>
                  <option value="Mobile App">Mobile App</option>
                  <option value="Web App">Web App</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="E-commerce">E-commerce</option>
                </select>
              </div>

              <div>
                <label className="block font-medium text-gray-700 mb-2">
                  Budget Range
                </label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="">Select Budget</option>
                  <option value="$1,000 - $5,000">$1,000 - $5,000</option>
                  <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                  <option value="$10,000+">$10,000+</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-medium text-gray-700 mb-2">
                Project Details *
              </label>
              <textarea
                name="details"
                placeholder="Tell us about your project, goals, and requirements..."
                maxLength={500}
                required
                value={formData.details}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-3 h-32 focus:outline-none focus:ring-2 focus:ring-blue-400"
              ></textarea>
              <p className="text-right text-sm text-gray-400">
                {formData.details.length}/500 characters
              </p>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-orange-400 text-white py-3 rounded-xl font-semibold hover:opacity-90 transition-all duration-200"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact
