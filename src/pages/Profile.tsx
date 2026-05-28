import { Mail, CreditCard, User, Heart, Phone, Award } from 'lucide-react';
import Separator from './ui/Separator';
import frank from '../frank.jpg';

function Profile() {
  return (
    <div className="pb-6 bg-[#f5f7f6] min-h-screen mx-6">
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm mx-4 mt-6 p-6">
        <div className="flex justify-center mb-4">
          <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-200">
            <img
              src={frank}
              alt="Student"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
          UDUAK FRANK AKPAN
        </h1>

        <div className="space-y-2 text-lg">
          <div className="flex items-center justify-center gap-2 text-gray-600">
            <Mail className="w-4 h-4" />
            <span>vug/sen/24/11921@nas.veritas.edu.ng</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-gray-600">
            <CreditCard className="w-4 h-4" />
            <span>Matric No: VUG/SEN/24/11921</span>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg shadow-sm mx-4 mt-8 p-5">
        <div className="flex items-center gap-2 mb-4">
          <User className="w-5 h-5 text-gray-700" />
          <h2 className="text-lg font-semibold text-gray-900">Personal Information</h2>
        </div>

        <div className="space-y-2 text-lg mx-4">
          <div className="flex justify-between py-1">
            <span className="text-gray-600">Gender</span>
            <span className="text-gray-900">Male</span>
          </div>
          <Separator className='border- w-full border-[#dae6e3]'/>
          <div className="flex justify-between py-1">
            <span className="text-gray-600">Date of Birth</span>
            <span className="text-gray-900">January 19th, 2007</span>
          </div>
          <Separator className='border- w-full border-[#dae6e3]'/>
          <div className="flex justify-between py-1">
            <span className="text-gray-600">Marital Status</span>
            <span className="text-gray-900">Single</span>
          </div>
          <Separator className='border- w-full border-[#dae6e3]'/>
          <div className="flex justify-between py-1">
            <span className="text-gray-600">LGA</span>
            <span className="text-gray-900">Ibesikpo Asutan</span>
          </div>
          <Separator className='border- w-full border-[#dae6e3]'/>
          <div className="flex justify-between py-1">
            <span className="text-gray-600">City</span>
            <span className="text-gray-500 italic">Not provided</span>
          </div>
          <Separator className='border- w-full border-[#dae6e3]'/>
          <div className="flex justify-between items-start py-1">
            <span className="text-gray-600">Address</span>
            <span className="text-gray-900 font-medium text-right max-w-[60%]">
              867 olanyinka olukoya street, crd city, lugbe, abuja
            </span>
          </div>
          <Separator className='border- w-full border-[#dae6e3]'/>
          <div className="flex justify-between py-1">
            <span className="text-gray-600">Phone</span>
            <span className="text-gray-900">08142701825</span>
          </div>
          <Separator className='border- w-full border-[#dae6e3]'/>
          <div className="flex justify-between items-start py-1">
            <span className="text-gray-600">Username</span>
            <span className="text-gray-900 font-medium text-right break-all max-w-[60%]">
              vug/sen/24/11921@nas.veritas.edu.ng
            </span>
          </div>
          <Separator className='border- w-full border-[#dae6e3]'/>
          <div className="flex justify-between py-1">
            <span className="text-gray-600">Hobbies</span>
            <span className="text-gray-500 italic">Not provided</span>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg shadow-sm mx-4 mt-4 p-5">
        <div className="flex items-center gap-2 mb-4">
          <Phone className="w-5 h-5 text-gray-700" />
          <h2 className="text-lg font-semibold text-gray-900">Sponsor/Contact Information</h2>
        </div>

        <div className="space-y-2 mx-4 text-lg">
          <div className="flex justify-between py-1">
            <span className="text-gray-600">Title</span>
            <span className="text-gray-900">Pastor</span>
          </div>
          <Separator className='border- w-full border-[#dae6e3]'/>
          <div className="flex justify-between py-1">
            <span className="text-gray-600">Full Name</span>
            <span className="text-gray-900">N/A Dr Samuel Edet</span>
          </div>
          <Separator className='border- w-full border-[#dae6e3]'/>
          <div className="flex justify-between py-1">
            <span className="text-gray-600">Relationship</span>
            <span className="text-gray-900">Father</span>
          </div>
          <Separator className='border- w-full border-[#dae6e3]'/>
          <div className="flex justify-between py-1">
            <span className="text-gray-600">Phone</span>
            <span className="text-gray-900">09025607957</span>
          </div>
          <Separator className='border- w-full border-[#dae6e3]'/>
          <div className="flex justify-between py-1">
            <span className="text-gray-600">Alternative Phone</span>
            <span className="text-gray-900">N/A</span>
          </div>
          <Separator className='border- w-full border-[#dae6e3]'/>
          <div className="flex justify-between items-start py-1">
            <span className="text-gray-600">Email</span>
            <span className="text-gray-900 font-medium text-right break-all max-w-[60%]">
              samedet2002@yahoo.co.i
            </span>
          </div>
          <Separator className='border- w-full border-[#dae6e3]'/>
          <div className="flex justify-between py-1">
            <span className="text-gray-600">Alternative Email</span>
            <span className="text-gray-900">N/A</span>
          </div>
          <Separator className='border- w-full border-[#dae6e3]'/>
          <div className="flex justify-between items-start py-1">
            <span className="text-gray-600">Address</span>
            <span className="text-gray-900 font-medium text-right max-w-[60%]">
              867 olanyinka olukoya street, crd city, lugbe, abuja
            </span>
          </div>
          <Separator className='border- w-full border-[#dae6e3]'/>
          <div className="flex justify-between py-1">
            <span className="text-gray-600">Location</span>
            <span className="text-gray-900">N/A, N/A</span>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg shadow-sm mx-4 mt-4 p-5">
        <div className="flex items-center gap-2 mb-4">
          <Heart className="w-5 h-5 text-gray-700" />
          <h2 className="text-lg font-semibold text-gray-900">Medical Information</h2>
        </div>

        <div className="space-y-2 mx-4 text-lg">
          <div className="flex justify-between py-1">
            <span className="text-gray-600">Physical</span>
            <span className="text-gray-900">Normal</span>
          </div>
          <Separator className='border- w-full border-[#dae6e3]'/>
          <div className="flex justify-between py-1">
            <span className="text-gray-600">Blood Group</span>
            <span className="text-gray-900">A+</span>
          </div>
          <Separator className='border- w-full border-[#dae6e3]'/>
          <div className="flex justify-between py-1">
            <span className="text-gray-600">Genotype</span>
            <span className="text-gray-900">AS</span>
          </div>
          <Separator className='border- w-full border-[#dae6e3]'/>
          <div className="flex justify-between py-1">
            <span className="text-gray-600">Medical Condition</span>
            <span className="text-gray-900">N/A</span>
          </div>
          <Separator className='border- w-full border-[#dae6e3]'/>
          <div className="flex justify-between py-1">
            <span className="text-gray-600">Allergies</span>
            <span className="text-gray-900">Cold</span>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg shadow-sm mx-4 mt-4 p-5 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 text-gray-700" />
          <h2 className="text-lg font-semibold text-gray-900">Academic Information</h2>
        </div>

        <div className="space-y-2 mx-4 text-lg">
          <div className="flex justify-between py-1">
            <span className="text-gray-600">Matriculation No</span>
            <span className="text-gray-800 font-semibold">VUG/SEN/24/11921</span>
          </div>
          <Separator className='border- w-full border-[#dae6e3]'/>
          <div className="flex justify-between py-1">
            <span className="text-gray-600">Current Level</span>
            <span className="text-gray-900">200</span>
          </div>
          <Separator className='border- w-full border-[#dae6e3]'/>
          <div className="flex justify-between py-1">
            <span className="text-gray-600">JAMB Number</span>
            <span className="text-gray-900">202440035805D</span>
          </div>
          <Separator className='border- w-full border-[#dae6e3]'/>
          <div className="flex justify-between py-1">
            <span className="text-gray-600">JAMB Score</span>
            <span className="text-gray-900">0</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;