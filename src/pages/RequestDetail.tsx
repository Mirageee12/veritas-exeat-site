import {
  ArrowLeft, FileText, MapPin, Calendar, Activity,
  Clock, Building2, Users, Shield, LogIn, LogOut, Check, UserX
} from 'lucide-react';

type StepStatus = 'completed' | 'current' | 'pending';

interface TimelineItem {
  title: string;
  description: string;
  status: StepStatus;
  timestamp?: string;
  icon: React.ElementType;
  secondaryBadge?: string;
  actor?: string;
  note?: string;
}

interface RequestData {
  info: { reason: string; destination: string; preferredContact: string };
  dates: { requestedOn: string; departureDate: string; expectedReturn: string; lastUpdated: string };
  timeline: TimelineItem[];
  showAwaitingReturn: boolean;
}

interface RequestDetailProps {
  requestId: string;
  onNavigate: (page: string) => void;
}

const RequestDetail = ({ requestId, onNavigate }: RequestDetailProps) => {
  const requestData: Record<string, RequestData> = {
    holiday: {
      info: { reason: 'To go home', destination: 'Abuja', preferredContact: 'Text' },
      dates: {
        requestedOn: 'December 21st, 2025',
        departureDate: 'December 12th, 2025',
        expectedReturn: 'January 11th, 2026',
        lastUpdated: 'January 11th, 2026',
      },
      showAwaitingReturn: true,
      timeline: [
        {
          title: 'Request Submitted',
          description: 'Exeat request has been submitted',
          status: 'completed',
          timestamp: 'Dec 21, 2025, 10:31 PM',
          icon: FileText,
        },
        {
          title: 'Secretary Review',
          description: 'Secretary approval received',
          status: 'completed',
          icon: UserX,
          secondaryBadge: 'pending',
          actor: 'System',
        },
        {
          title: 'Parent Consent',
          description: 'Parent/Guardian consent received',
          status: 'completed',
          icon: Users,
        },
        {
          title: 'Dean/Deputy Dean Review',
          description: 'Dean final approval received',
          status: 'completed',
          timestamp: 'Dec 21, 2025, 10:31 PM',
          icon: Building2,
          secondaryBadge: 'pending',
          actor: 'System',
        },
        {
          title: 'Security Sign Out',
          description: 'Security clearance granted - departure authorized',
          status: 'completed',
          timestamp: 'Jan 11, 2026, 8:10 PM',
          icon: Shield,
          secondaryBadge: 'approved',
          actor: 'GATE SECURITY',
          note: 'Fast-track sign in',
        },
        {
          title: 'Departed School',
          description: 'Student has successfully left school premises',
          status: 'completed',
          timestamp: 'Jan 11, 2026, 8:10 PM',
          icon: MapPin,
          secondaryBadge: 'approved',
          actor: 'GATE SECURITY',
          note: 'Fast-track sign in',
        },
        {
          title: 'Return & Sign In',
          description: 'Student has returned and signed back in',
          status: 'completed',
          icon: LogIn,
        },
      ],
    },
    family: {
      info: { reason: 'Parents Request', destination: 'Home(Apo,Abuja)', preferredContact: 'Phone Call' },
      dates: {
        requestedOn: 'February 19th, 2026',
        departureDate: 'February 22nd, 2026',
        expectedReturn: 'March 1st, 2026',
        lastUpdated: 'February 20th, 2026',
      },
      showAwaitingReturn: true,
      timeline: [
        {
          title: 'Request Submitted',
          description: 'Exeat request has been submitted',
          status: 'completed',
          timestamp: 'Feb 20, 2026, 4:14 PM',
          icon: FileText,
        },
        {
          title: 'Secretary Review',
          description: 'Secretary approval received',
          status: 'completed',
          timestamp: 'Feb 20, 2026, 4:14 PM',
          icon: UserX,
          secondaryBadge: 'pending',
          actor: 'System',
        },
        {
          title: 'Parent Consent',
          description: 'Parent/Guardian consent received',
          status: 'completed',
          icon: Users,
        },
        {
          title: 'Dean/Deputy Dean Review',
          description: 'Dean final approval received',
          status: 'completed',
          timestamp: 'Feb 20, 2026, 4:54 PM',
          icon: Building2,
          secondaryBadge: 'approved',
          actor: 'MICHAEL MARY AKIGWE',
        },
        {
          title: 'Security Sign Out',
          description: 'Security clearance granted - departure authorized',
          status: 'completed',
          timestamp: 'Feb 22, 2026, 11:47 AM',
          icon: Shield,
          secondaryBadge: 'approved',
          actor: 'GATE SECURITY',
          note: 'Fast-track sign in',
        },
        {
          title: 'Departed School',
          description: 'Student has successfully left school premises',
          status: 'completed',
          timestamp: 'Feb 22, 2026,11:47 AM',
          icon: MapPin,
          secondaryBadge: 'approved',
          actor: 'GATE SECURITY',
          note: 'Fast-track sign in',
        },
        {
          title: 'Return & Sign In',
          description: 'Return to school and security sign-in required',
          status: 'pending',
          icon: LogIn,
        },
      ],
    },
  };

  const request = requestData[requestId] ?? requestData.holiday;

  const getCircleClasses = (status: StepStatus) => {
    if (status === 'completed') return 'bg-emerald-500';
    if (status === 'current') return 'bg-blue-500';
    return 'bg-white border-2 border-gray-300';
  };

  const getLineClasses = (status: StepStatus) => {
    if (status === 'completed') return 'bg-emerald-400';
    if (status === 'current') return 'bg-blue-300';
    return 'bg-gray-200';
  };

  const getCardClasses = (status: StepStatus) => {
    if (status === 'completed') return 'bg-emerald-50 border border-emerald-100';
    if (status === 'current') return 'bg-blue-50 border border-blue-100';
    return 'bg-white border border-gray-100';
  };

  const getSecondaryBadgeClasses = (badge: string) => {
    if (badge === 'approved') return 'bg-emerald-100 text-emerald-700';
    return 'bg-gray-100 text-gray-500';
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-1 text-gray-700 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-medium">Back</span>
        </button>
        <h1 className="flex-1 text-center font-bold text-gray-900 text-base pr-12">
          Exeat Request Details
        </h1>
      </div>

      {/* Request Information */}
      <div className="mx-4 mt-4 bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-gray-700" />
            <h2 className="font-bold text-gray-900 text-base">Request Information</h2>
          </div>
          <div className="w-px h-5 bg-gray-300" />
        </div>
        <div className="px-4 py-4 space-y-4">
          <div>
            <p className="text-gray-500 text-sm">Reason</p>
            <p className="text-gray-900 font-medium mt-0.5">{request.info.reason}</p>
          </div>
          <div>
            <p className="text-gray-500 text-sm">Destination</p>
            <div className="flex items-center gap-1 mt-0.5">
              <MapPin className="w-4 h-4 text-gray-600 flex-shrink-0" />
              <p className="text-gray-900 font-medium">{request.info.destination}</p>
            </div>
          </div>
          <div>
            <p className="text-gray-500 text-sm">Preferred Contact</p>
            <p className="text-gray-900 font-medium mt-0.5">{request.info.preferredContact}</p>
          </div>
        </div>
      </div>

      {/* Timeline (dates) */}
      <div className="mx-4 mt-4 bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-gray-700" />
            <h2 className="font-bold text-gray-900 text-base">Timeline</h2>
          </div>
          <div className="w-px h-5 bg-gray-300" />
        </div>
        <div className="px-4 py-4 space-y-4">
          <div>
            <p className="text-gray-500 text-sm">Requested On</p>
            <p className="text-gray-900 font-medium mt-0.5">{request.dates.requestedOn}</p>
          </div>
          <div>
            <p className="text-gray-500 text-sm">Departure Date</p>
            <p className="text-gray-900 font-medium mt-0.5">{request.dates.departureDate}</p>
          </div>
          <div>
            <p className="text-gray-500 text-sm">Expected Return</p>
            <p className="text-gray-900 font-medium mt-0.5">{request.dates.expectedReturn}</p>
          </div>
          <div>
            <p className="text-gray-500 text-sm">Last Updated</p>
            <p className="text-gray-900 font-medium mt-0.5">{request.dates.lastUpdated}</p>
          </div>
        </div>
      </div>

      {/* Request Timeline */}
      <div className="mx-4 mt-4 bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="px-4 pt-5 pb-4">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-600" />
            <h2 className="font-bold text-teal-800 text-base">Request Timeline</h2>
          </div>
          <p className="text-gray-500 text-sm mt-1">
            Track the progress of your exeat request through the approval workflow
          </p>
        </div>
        <div className="border-t border-gray-100 px-4 pt-4 pb-4">
          {request.timeline.map((item, index) => {
            const Icon = item.icon;
            const isLast = index === request.timeline.length - 1;

            return (
              <div key={index} className="flex gap-3">
                {/* Circle + Line */}
                <div className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      getCircleClasses(item.status)
                    }`}
                  >
                    {item.status === 'completed' && <Check className="w-4 h-4 text-white" />}
                    {item.status === 'current' && <Activity className="w-4 h-4 text-white" />}
                    {item.status === 'pending' && <Clock className="w-4 h-4 text-gray-400" />}
                  </div>
                  {!isLast && (
                    <div
                      className={`w-0.5 flex-1 my-1 min-h-[20px] ${getLineClasses(item.status)}`}
                    />
                  )}
                </div>

                {/* Card */}
                <div className={`flex-1 mb-3 rounded-xl p-3 ${getCardClasses(item.status)}`}>
                  <h4 className="font-bold text-gray-900 text-sm">{item.title}</h4>
                  <div className="flex items-start gap-1.5 mt-1">
                    <Icon className="w-3.5 h-3.5 text-gray-500 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-600 text-xs leading-snug">{item.description}</p>
                  </div>

                  {/* Primary status badge */}
                  {(item.status === 'completed' || item.status === 'current') && (
                    <div className="mt-2">
                      {item.status === 'completed' && (
                        <span className="bg-emerald-100 text-emerald-700 text-xs px-2.5 py-0.5 rounded-full font-medium">
                          completed
                        </span>
                      )}
                      {item.status === 'current' && (
                        <span className="bg-blue-100 text-blue-700 text-xs px-2.5 py-0.5 rounded-full font-medium">
                          Current
                        </span>
                      )}
                    </div>
                  )}

                  {/* Secondary badge + actor */}
                  {item.secondaryBadge && item.actor && (
                    <div className="flex items-center gap-2 mt-2">
                      <span
                        className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                          getSecondaryBadgeClasses(item.secondaryBadge)
                        }`}
                      >
                        {item.secondaryBadge}
                      </span>
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        by {item.actor}
                      </span>
                    </div>
                  )}

                  {/* Note/quote */}
                  {item.note && (
                    <p className="text-gray-500 text-xs italic mt-1.5">"{item.note}"</p>
                  )}

                  {/* Timestamp */}
                  {item.timestamp && (
                    <div className="flex items-center gap-1 mt-1.5">
                      <Clock className="w-3 h-3 text-gray-400" />
                      <span className="text-xs text-gray-500">{item.timestamp}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Awaiting Return */}
          {request.showAwaitingReturn && (
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 flex flex-col items-center mt-1">
              <div className="w-10 h-10 rounded-full border-2 border-blue-300 flex items-center justify-center mb-2">
                <LogOut className="w-5 h-5 text-blue-400" />
              </div>
              <span className="text-blue-500 text-sm font-medium">Awaiting Return</span>
            </div>
          )}
        </div>
      </div>

      {/* Parent/Guardian Contact */}
      <div className="mx-4 mt-4 bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-gray-700" />
            <h2 className="font-bold text-gray-900 text-base">Parent/Guardian Contact</h2>
          </div>
          <div className="w-px h-5 bg-gray-300" />
        </div>
        <div className="px-4 py-4 space-y-4">
          <div>
            <p className="text-gray-500 text-sm">Full Name</p>
            <p className="text-gray-900 font-medium mt-0.5">Dr Samuel Edet N/A</p>
          </div>
          <div>
            <p className="text-gray-500 text-sm">Email</p>
            <p className="text-gray-900 font-medium mt-0.5">samedet2002@yahoo.com</p>
          </div>
          <div>
            <p className="text-gray-500 text-sm">Primary Phone</p>
            <p className="text-gray-900 font-medium mt-0.5">09025607957</p>
          </div>
          <div>
            <p className="text-gray-500 text-sm">Secondary Phone</p>
            <p className="text-gray-900 font-medium mt-0.5">N/A</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestDetail;
