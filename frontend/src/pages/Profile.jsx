import React from "react";
import { User, Mail, Phone, MapPin, Edit, Shield } from "lucide-react";

const Profile = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Profile</h1>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        {/* Banner */}
        <div className="h-32 sm:h-40 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
        
        {/* Profile Info */}
        <div className="px-5 sm:px-8 pb-8 relative">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 -mt-12 sm:-mt-16 mb-6">
            <div className="relative inline-block self-start">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=4&w=256&h=256&q=80"
                alt="User profile"
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white dark:border-slate-900 bg-white shadow-md object-cover"
              />
              <button className="absolute bottom-0 right-0 sm:bottom-2 sm:right-2 p-1.5 sm:p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full transition-colors border-2 border-white dark:border-slate-900 shadow-sm">
                <Edit className="w-4 h-4" />
              </button>
            </div>
            <button className="w-full sm:w-auto bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 px-5 py-2.5 rounded-xl font-medium text-sm transition-colors shadow-sm">
              Edit Profile
            </button>
          </div>

          <div className="space-y-6 sm:space-y-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                Rahul User
                <Shield className="w-5 h-5 text-indigo-500" />
              </h2>
              <p className="text-slate-500 dark:text-slate-400 mt-1">Software Developer • Premium Member</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <div className="flex items-center text-slate-600 dark:text-slate-300 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-transparent dark:border-slate-700/50">
                <Mail className="w-5 h-5 text-slate-400 mr-3 shrink-0" />
                <span className="truncate">rahul@example.com</span>
              </div>
              <div className="flex items-center text-slate-600 dark:text-slate-300 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-transparent dark:border-slate-700/50">
                <Phone className="w-5 h-5 text-slate-400 mr-3 shrink-0" />
                <span className="truncate">+1 (555) 000-0000</span>
              </div>
              <div className="flex items-center text-slate-600 dark:text-slate-300 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-transparent dark:border-slate-700/50">
                <MapPin className="w-5 h-5 text-slate-400 mr-3 shrink-0" />
                <span className="truncate">New York, USA</span>
              </div>
              <div className="flex items-center text-slate-600 dark:text-slate-300 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-transparent dark:border-slate-700/50">
                <User className="w-5 h-5 text-slate-400 mr-3 shrink-0" />
                <span className="truncate">Joined January 2024</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
