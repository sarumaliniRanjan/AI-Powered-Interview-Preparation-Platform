import React, { useState } from 'react';
import { ComputerDesktopIcon, CpuChipIcon, ClockIcon, DocumentTextIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const SystemSettings = () => {
  const [systemSettings, setSystemSettings] = useState({
    performance: 'balanced',
    cacheSize: '100',
    sessionTimeout: '30',
    debugMode: false,
    analytics: true,
    errorReporting: true,
  });

  const handleSave = () => {
    toast.success('System settings saved');
  };

  const handleReset = () => {
    setSystemSettings({
      performance: 'balanced',
      cacheSize: '100',
      sessionTimeout: '30',
      debugMode: false,
      analytics: true,
      errorReporting: true,
    });
    toast.success('Settings reset to defaults');
  };

  const clearCache = () => {
    localStorage.clear();
    toast.success('Cache cleared successfully');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h1 className="text-2xl font-bold text-gray-900">System Settings</h1>
          <p className="text-gray-600 mt-1">Configure system performance and behavior</p>
        </div>

        <div className="p-6 space-y-6">
          {/* Performance */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
              <CpuChipIcon className="h-5 w-5 mr-2" />
              Performance
            </h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Performance Mode</label>
                <select
                  value={systemSettings.performance}
                  onChange={(e) => setSystemSettings(prev => ({ ...prev, performance: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="power-saver">Power Saver</option>
                  <option value="balanced">Balanced</option>
                  <option value="high-performance">High Performance</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Cache Size (MB)</label>
                <input
                  type="number"
                  value={systemSettings.cacheSize}
                  onChange={(e) => setSystemSettings(prev => ({ ...prev, cacheSize: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  min="50"
                  max="500"
                />
              </div>
            </div>
          </div>

          {/* Session */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
              <ClockIcon className="h-5 w-5 mr-2" />
              Session Management
            </h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Session Timeout (minutes)</label>
                <input
                  type="number"
                  value={systemSettings.sessionTimeout}
                  onChange={(e) => setSystemSettings(prev => ({ ...prev, sessionTimeout: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  min="5"
                  max="120"
                />
              </div>
            </div>
          </div>

          {/* Debug & Analytics */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
              <DocumentTextIcon className="h-5 w-5 mr-2" />
              Debug & Analytics
            </h3>
            <div className="space-y-3">
              {[
                { key: 'debugMode', label: 'Debug Mode', desc: 'Enable detailed logging for troubleshooting' },
                { key: 'analytics', label: 'Usage Analytics', desc: 'Help improve the platform by sharing usage data' },
                { key: 'errorReporting', label: 'Error Reporting', desc: 'Automatically report errors to help fix issues' },
              ].map(({ key, label, desc }) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-700">{label}</p>
                    <p className="text-sm text-gray-500">{desc}</p>
                  </div>
                  <button
                    onClick={() => setSystemSettings(prev => ({ ...prev, [key]: !prev[key] }))}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      systemSettings[key] ? 'bg-blue-600' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        systemSettings[key] ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="border-t pt-6">
            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Save Settings
              </button>
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
              >
                Reset to Defaults
              </button>
              <button
                onClick={clearCache}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Clear Cache
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemSettings;