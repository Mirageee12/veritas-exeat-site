import { Search, ChevronDown, CreditCard, AlertCircle, CheckCircle } from 'lucide-react';

function Debts() {
  return (
    <div className="pb-6   bg-gray-100 min-h-screen">
      <div className="mx-4 mt-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">My Debts</h1>
        <p className="text-lg text-gray-500 mb-6">
          Manage your exeat-related debts
        </p>

        <div className="grid grid-cols-1 gap-4 mb-6">
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm px-5 py-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-700 font-medium">Total Debts</span>
              <CreditCard className="w-5 h-5 text-gray-400" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">0</div>
            <div className="text-sm text-gray-500">All debt records</div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 shadow-sm px-5 py-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-700 font-medium">Unpaid</span>
              <AlertCircle className="w-5 h-5 text-red-500" />
            </div>
            <div className="text-3xl font-bold text-red-600 mb-1">0</div>
            <div className="text-sm text-gray-500">Require payment</div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 shadow-sm px-5 py-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-700 font-medium">Paid</span>
              <CheckCircle className="w-5 h-5 text-yellow-500" />
            </div>
            <div className="text-3xl font-bold text-yellow-500 mb-1">0</div>
            <div className="text-sm text-gray-500">Pending verification</div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
            <div className="flex items-center justify-between mb-5">
              <span className="text-sm text-gray-700 font-medium">Total Amount</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">₦0.00</div>
            <div className="text-sm text-gray-500">All debts combined</div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5 mb-4">
          <div className="flex items-center gap-3 mb-4">
            <Search className="w-5 h-5 text-gray-900" />
            <h2 className="text-2xl font-bold text-gray-900">Search & Filter</h2>
          </div>

          <div className="space-y-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by reason or amount..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white"
              />
            </div>

            <div className="relative">
              <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm appearance-none bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent font-medium">
                <option>All Statuses</option>
                <option>Unpaid</option>
                <option>Paid</option>
                <option>Verified</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-5">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Debt Records</h2>
          <p className="text-md text-gray-500 mb-8">0 of 0 debt records</p>

          <div className="flex flex-col items-center justify-center py-8">
            <div className="w-16 h-16rounded-lg flex items-center justify-center mb-4">
              <CreditCard className="w-12 h-12 text-gray-500" />
            </div>

            <h3 className="text-lg font-bold text-gray-900 mb-2">No debts found</h3>
            <p className="text-base text-gray-500 text-center max-w-xs">
              You have no debt records at this time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Debts;