const AppearanceSettings = () => {
  return (
    <div className="bg-gray-100 w-full h-screen flex justify-center items-center">
      <div className="bg-white rounded-xl p-6 w-80 shadow-lg">
        
        <div className="mb-4 pb-4 border-b border-gray-200">
          <div className="text-lg font-bold text-black mb-1">Appearance</div>
          <div className="text-gray-500 text-xs">Set or customize your preferences for the system</div>
        </div>

        <div className="mb-4 pb-4 border-b border-gray-200">
          <div className="text-black font-semibold mb-1 text-sm">Language</div>
          <div className="text-gray-500 text-xs mb-2">Select the language of the platform</div>
          <div className="border border-gray-200 rounded p-2 bg-white flex justify-between items-center">
            <div className="text-black text-sm">English</div>
            <div className="text-gray-400 text-sm">▼</div>
          </div>
        </div>

        <div className="mb-4 pb-4 border-b border-gray-200">
          <div className="text-black font-semibold mb-1 text-sm">Interface theme</div>
          <div className="text-gray-500 text-xs mb-3">Customize your application appearance</div>
          
          <div className="grid grid-cols-3 gap-3">
            <div className="cursor-pointer">
              <div className="border-2 border-purple-200 rounded p-2 bg-purple-50">
                <div className="bg-purple-200 h-6 rounded mb-1"></div>
                <div className="bg-purple-300 h-0.5 rounded mb-1"></div>
                <div className="bg-purple-300 h-0.5 rounded w-1/2"></div>
              </div>
              <div className="text-center text-xs text-gray-600 mt-1">Auto</div>
            </div>

            <div className="cursor-pointer">
              <div className="border-2 border-blue-400 rounded p-2 bg-white">
                <div className="bg-gray-100 h-6 rounded mb-1 relative">
                  <div className="absolute bottom-1 right-1 w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                </div>
                <div className="bg-gray-300 h-0.5 rounded mb-1"></div>
                <div className="bg-gray-300 h-0.5 rounded w-1/2"></div>
              </div>
              <div className="text-center text-xs text-blue-600 mt-1 font-medium">Light</div>
            </div>

            <div className="cursor-pointer">
              <div className="border-2 border-gray-300 rounded p-2 bg-gradient-to-br from-purple-600 to-blue-700">
                <div className="bg-purple-800 h-6 rounded mb-1"></div>
                <div className="bg-purple-400 h-0.5 rounded mb-1"></div>
                <div className="bg-purple-400 h-0.5 rounded w-1/2"></div>
              </div>
              <div className="text-center text-xs text-gray-600 mt-1">Dark</div>
            </div>
          </div>
        </div>

        <div className="mb-4 pb-4 border-b border-gray-200">
          <div className="text-black font-semibold mb-1 text-sm">Accent color</div>
          <div className="text-gray-500 text-xs mb-3">Pick your platform&apos;s main color</div>
          
          <div className="flex gap-2">
            <div className="w-5 h-5 bg-red-400 rounded-full cursor-pointer hover:scale-110 transition-transform"></div>
            <div className="w-5 h-5 bg-yellow-400 rounded-full cursor-pointer hover:scale-110 transition-transform"></div>
            <div className="w-5 h-5 bg-green-400 rounded-full cursor-pointer hover:scale-110 transition-transform"></div>
            <div className="w-5 h-5 bg-blue-600 rounded-full cursor-pointer hover:scale-110 transition-transform ring-2 ring-blue-200"></div>
            <div className="w-5 h-5 bg-pink-400 rounded-full cursor-pointer hover:scale-110 transition-transform"></div>
          </div>
        </div>

        <div className="mb-4 pb-4 border-b border-gray-200">
          <div className="flex justify-between items-center mb-3 pb-3 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <div className="text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" 
                     className="h-4 w-4" 
                     fill="none" 
                     viewBox="0 0 24 24" 
                     stroke="currentColor" 
                     strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4V2m0 20v-2m4.95-14.95l1.41-1.41M4.64 19.36l1.41-1.41M20 12h2M2 12h2m14.95 4.95l1.41 1.41M4.64 4.64l1.41 1.41M12 6a6 6 0 100 12 6 6 0 000-12z" />
                </svg>
              </div>
              <div className="text-black font-medium text-sm">Reduce motion</div>
            </div>
            <div className="w-9 h-5 bg-blue-600 rounded-full relative cursor-pointer">
              <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 right-0.5"></div>
            </div>
          </div>

          <div className="flex justify-between items-center mb-3 pb-3 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <div className="text-gray-400 text-sm">▶</div>
              <div className="text-black font-medium text-sm">Auto play</div>
            </div>
            <div className="w-9 h-5 bg-blue-600 rounded-full relative cursor-pointer">
              <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 right-0.5"></div>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="text-gray-400 text-sm">📷</div>
              <div className="text-black font-medium text-sm">High quality photo</div>
            </div>
            <div className="w-9 h-5 bg-gray-200 rounded-full relative cursor-pointer">
              <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 left-0.5"></div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <div className="flex gap-3 text-sm">
            <div className="text-gray-600 hover:text-gray-800 font-medium cursor-pointer">Reset to default</div>
            <div className="flex-1"></div>
            <div className="px-3 py-2 text-gray-600 hover:text-gray-800 font-medium cursor-pointer">Cancel</div>
            <div className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded cursor-pointer">Save Preferences</div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AppearanceSettings;