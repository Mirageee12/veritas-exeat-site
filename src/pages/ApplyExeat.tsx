import { useState } from 'react';
import { X, FileText, ChevronDown, Calendar, ChevronLeft } from 'lucide-react';

interface ApplyExeatProps {
  onClose: () => void;
}

function ApplyExeat({ onClose }: ApplyExeatProps) {
  const [category, setCategory] = useState('');
  const [contactMethod, setContactMethod] = useState('');
  const [reason, setReason] = useState('');
  const [destination, setDestination] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ category, contactMethod, reason, destination, departureDate, returnDate });
  };

  return (
    <div className="pb-6 max-w-2xl mx-auto bg-gray-50 min-h-screen">
      {/* Header Section - Outside container */}
      <div className="px-6 py-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <button onClick={onClose} className="p-1 text-gray-700 hover:text-gray-900">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Apply for Exeat</h1>
              <p className="text-sm text-gray-600">Submit a new exeat request</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-gray-700 hover:text-gray-900">
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* White Form Container */}
      <div className="bg-white rounded-t-3xl shadow-sm px-6 pt-8 pb-8">
        <div className="max-w-xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-6 h-6 text-gray-900" />
            <h2 className="text-xl font-bold text-gray-900">Exeat Request Form</h2>
          </div>
          <p className="text-sm text-orange-600 mb-6">Fill in all required fields</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-base font-semibold text-gray-900 mb-3">Exeat Category</label>
              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3.5 border border-gray-300 rounded-lg text-base appearance-none bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                >
                  <option value="">Select Category</option>
                  <option value="medical">Medical</option>
                  <option value="family">Family Event</option>
                  <option value="academic">Academic</option>
                  <option value="other">Other</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-base font-semibold text-gray-900 mb-3">
                Preferred Contact Method (How can we contact your parent/guardian?)
              </label>
              <div className="relative">
                <select
                  value={contactMethod}
                  onChange={(e) => setContactMethod(e.target.value)}
                  className="w-full px-4 py-3.5 border border-gray-300 rounded-lg text-base appearance-none bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                >
                  <option value="">Phone Call</option>
                  <option value="phone">Phone Call</option>
                  <option value="email">Email</option>
                  <option value="sms">SMS</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-base font-semibold text-gray-900 mb-3">Reason for Exeat</label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Please provide a detailed reason for your exeat request"
                rows={5}
                className="w-full px-4 py-3.5 border border-gray-300 rounded-lg text-base resize-none focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent placeholder-gray-400"
                required
              />
            </div>

            <div>
              <label className="block text-base font-semibold text-gray-900 mb-3">Destination</label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Where are you going?"
                className="w-full px-4 py-3.5 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent placeholder-gray-400"
                required
              />
            </div>

            <div>
              <label className="block text-base font-semibold text-gray-900 mb-3">Departure Date</label>
              <div className="relative">
                <input
                  type="text"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  placeholder="Pick a date"
                  className="w-full px-4 py-3.5 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent placeholder-gray-400"
                  required
                />
                <Calendar className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
              <p className="text-sm text-gray-500 mt-2">
                Note: Departure date must be at least 1 day from today. Earliest allowed date: Jan 31, 2026
              </p>
            </div>

            <div>
              <label className="block text-base font-semibold text-gray-900 mb-3">Return Date</label>
              <div className="relative">
                <input
                  type="text"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  placeholder="Pick a date"
                  className="w-full px-4 py-3.5 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent placeholder-gray-400"
                />
                <Calendar className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full bg-teal-700 hover:bg-teal-800 text-white font-semibold py-4 rounded-lg transition-colors text-base"
            >
              Submit Exeat Request
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ApplyExeat;