import { Clock, AlertCircle, Users, Home, CheckCircle, LogOut, Zap, X, Phone, MapPin, Mail, CreditCard } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Separator from './ui/Separator';
import frank from '../frank.jpg';

function Dashboard({ onNavigate }: { onNavigate: (page: string, requestId?: string) => void }) {
  const statusCards = [
    { label: 'Active Requests', count: 0, icon: Clock, color: 'blue', description: 'Currently in process' },
    { label: 'Pending Review', count: 0, icon: AlertCircle, color: 'yellow', description: 'Under staff review' },
    { label: 'Parent Consent', count: 0, icon: Users, color: 'purple', description: 'Awaiting parent approval' },
    { label: 'Hostel Process', count: 0, icon: Home, color: 'orange', description: 'Sign in/out pending' },
    { label: 'Approved', count: 0, icon: CheckCircle, color: 'green', description: 'Ready for departure' },
    { label: 'Currently Out', count: 0, icon: LogOut, color: 'cyan', description: 'Student away from school' },
    { label: 'Completed', count: 1, icon: Zap, color: 'emerald', description: 'Successfully returned' },
    { label: 'Rejected', count: 0, icon: X, color: 'red', description: 'Not approved' },
  ];

  const getColorClasses = (color: string) => {
    const colors: { [key: string]: { bg: string; text: string; border: string; iconBg: string } } = {
      blue: { bg: 'bg-white', text: 'text-gray-900', border: 'border-l-blue-400', iconBg: 'bg-blue-50' },
      yellow: { bg: 'bg-white', text: 'text-gray-900', border: 'border-l-yellow-400', iconBg: 'bg-yellow-50' },
      purple: { bg: 'bg-white', text: 'text-gray-900', border: 'border-l-purple-400', iconBg: 'bg-purple-50' },
      orange: { bg: 'bg-white', text: 'text-gray-900', border: 'border-l-orange-400', iconBg: 'bg-orange-50' },
      green: { bg: 'bg-white', text: 'text-gray-900', border: 'border-l-green-400', iconBg: 'bg-green-50' },
      cyan: { bg: 'bg-white', text: 'text-gray-900', border: 'border-l-cyan-400', iconBg: 'bg-cyan-50' },
      emerald: { bg: 'bg-white', text: 'text-gray-900', border: 'border-l-emerald-400', iconBg: 'bg-emerald-50' },
      red: { bg: 'bg-white', text: 'text-gray-900', border: 'border-l-red-400', iconBg: 'bg-red-50' },
    };
    return colors[color] || colors.blue;
  };

  const getIconColor = (color: string) => {
    const colors: { [key: string]: string } = {
      blue: 'text-blue-600',
      yellow: 'text-yellow-600',
      purple: 'text-purple-600',
      orange: 'text-orange-600',
      green: 'text-green-600',
      cyan: 'text-cyan-600',
      emerald: 'text-emerald-600',
      red: 'text-red-600',
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="pb-8 max-w-lg bg-gray-50 min-h-screen">
      {/* Welcome Section */}
      <div className="bg-white rounded-lg border-2 border-[#dae6e3] shadow-xs mx-4 mt-6 p-5">
        <div className="flex items-center gap-3 mb-3">
          <img className='rounded-lg max-w-[72px]' src={frank} alt="Profile" />
        </div>
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-gray-900">Welcome back, Frank! 👋</h1>
          <p className="text-[#526661] text-lg font-normal mt-1">Here's an overview of your exeat requests and important information</p>
        </div>
        <Button className="w-full bg-[#004d3f] text-xl text-white font-medium py-2 rounded-lg flex items-center justify-center gap-2">
          <span className="text-white text-2xl">+</span> New Exeat Request
        </Button>
      </div>

      {/* Status Cards Grid */}
      <div className="mx-4 mt-6">
        <div className="grid grid-cols-1 gap-4">
          {statusCards.map((card) => {
            const colors = getColorClasses(card.color);
            const Icon = card.icon;
            return (
              <Card key={card.label} className={`${colors.bg} border-2 border-l-4 ${colors.border} shadow-sm`}>
                <div className="flex items-start justify-between ">
                  <div className="flex flex-col justify-between gap-4">
                    <p className="text-black font-normal text-md mb-2">{card.label}</p>
                    <div>
                      <p className={`${colors.text} text-3xl font-bold mb-1`}>{card.count}</p>
                      <p className="text-gray-600 text-sm">{card.description}</p>
                    </div>
                    
                  </div>
                  <div className={` p-2 rounded-lg`}>
                    <Icon className={`w-4 h-4`} />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* No Active Exeat Section */}
      <div className="bg-white border-2 rounded-lg shadow-sm mx-4 mt-6 py-5 px-9">
        <h2 className="text-xl font-medium text-gray-900 mb-2">No Active Exeat</h2>
        <p className="text-gray-600 text-lg mb-4">You have no active exeat at the moment.</p>
        <div className="flex flex-col gap-3">
          <Button className="max-w-fit bg-[#004f41] text-white font-medium  rounded-lg flex items-center justify-center gap-2">
            <span className='text-lg'>+</span> Apply for Exeat
          </Button>
          <Button variant="outline" className="max-w-fit border border-gray-300 text-gray-700 font-medium  rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50">
            <span><Clock className='w-4 h-4'/></span> View History
          </Button>
        </div>
      </div>

      {/* Your Information Section */}
      <div className="bg-white rounded-lg border-2 shadow-sm mx-5 mt-6 py-8 px-9">
        <h2 className="text-lg font-medium text-gray-900 mb-2">Your Information</h2>
        <p className="text-gray-600 text-lg mb-4">Essential academic and contact details</p>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <CreditCard className="w-5 h-5 text-gray-600" />
            <div>
              <p className="text-gray-700 font-medium text-md">VUG/SEN/24/11921</p>
              <p className="text-gray-600 text-sm">Matric Number</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-gray-600" />
            <div>
              <p className="text-gray-700 font-medium text-md">08142701825</p>
              <p className="text-gray-600 text-sm">Contact</p>
            </div>
          </div>

          <Separator className='border-2 border-gray-300'/>

          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-gray-600" />
            <div>
              <p className="text-gray-700 font-medium text-md">867 olanyinka olukoya street...</p>
              <p className="text-gray-600 text-sm">Address</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-gray-600" />
            <div>
              <p className="text-gray-700 font-medium text-md">vug/sen/24/11921@nas.veritas.edu.ng</p>
              <p className="text-gray-600 text-sm">Email</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Requests Section */}
      <div className="bg-white rounded-lg border-2 border-gray-200 shadow-sm mx-5 mt-6 py-8 px-4">
        <h2 className="text-xl ml-4 font-semibold text-gray-900 mb-1">Recent Requests</h2>
        <p className="text-gray-600 ml-4 text-xl mb-4">Latest applications and status</p>

        <div className="space-y-3">
          <div className="flex items-start justify-between">
            <div 
              className="flex-1 border-2 rounded-lg border-gray-200 p-6 cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => onNavigate('request-detail', 'holiday')}
            >
              <div className="flex items-center justify-between mb-1">
                <p className="font-semibold text-lg text-gray-900">Holiday</p>
                <span className="border border-emerald-200 text-emerald-700 px-2 py-1 rounded-xl text-sm font-medium whitespace-nowrap ml-2">Request Completed</span>
              </div>
              <p className="text-gray-500 text-sm font-medium mb-1">Dec 9, 2025</p>
              <p className="text-gray-500 text-sm font-medium mb-1">Christmas break</p>
              <div className='flex gap-4'>
                <p className="text-gray-500 font-[24px] text-sm">Home(Apo, Abuja)</p>
                <p className="text-gray-500 font-medium text-sm">Dec 12 - Jan 11 </p>
                <p className="text-gray-500 font-medium text-sm">Phone_call</p>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-3 pt-5">
          <div className="flex items-start justify-between">
            <div 
              className="flex-1 border-2 rounded-lg border-gray-200 p-6 cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => onNavigate('request-detail', 'family')}
            >
              <div className="flex items-center justify-between mb-1">
                <p className="font-semibold text-lg text-gray-900">Family</p>
                <span className="border border-emerald-200 text-emerald-700 px-2 py-1 rounded-xl text-sm font-medium whitespace-nowrap ml-2">Request Completed</span>
              </div>
              <p className="text-gray-500 text-sm font-medium mb-1">Feb 22, 2025</p>
              <p className="text-gray-500 text-sm font-medium mb-1">Parents Request</p>
              <div className='flex gap-4'>
                <p className="text-gray-500 font-[24px] text-sm">Home(Apo, Abuja)</p>
                <p className="text-gray-500 font-medium text-sm">Feb 22 - March 1 </p>
                <p className="text-gray-500 font-medium text-sm">Phone_call</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;