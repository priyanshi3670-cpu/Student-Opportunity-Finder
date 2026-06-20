import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiBell, FiLock, FiTrash2, FiAlertOctagon } from 'react-icons/fi';

const ToggleSwitch = ({ enabled, onChange }) => (
  <button
    type="button"
    onClick={() => onChange(!enabled)}
    className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-dark-900 ${
      enabled ? 'bg-primary-500' : 'bg-dark-600'
    }`}
  >
    <span className="sr-only">Toggle setting</span>
    <span
      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
        enabled ? 'translate-x-5' : 'translate-x-0'
      }`}
    />
  </button>
);

const SettingsPanel = () => {
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [marketingNotifs, setMarketingNotifs] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  return (
    <div className="glass rounded-[2rem] p-6 sm:p-8 space-y-8 mt-6">
      
      <div>
        <h2 className="text-xl font-bold text-white mb-4">Account Settings</h2>
      </div>

      {/* Preferences Line Items */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-start gap-3">
            <FiBell className="w-5 h-5 text-dark-300 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-white">Application Updates</p>
              <p className="text-xs text-dark-400">Emails about your tracker status.</p>
            </div>
          </div>
          <ToggleSwitch enabled={emailNotifs} onChange={setEmailNotifs} />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-start gap-3">
            <FiLock className="w-5 h-5 text-dark-300 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-white">Marketing Emails</p>
              <p className="text-xs text-dark-400">Receive new opportunity digests.</p>
            </div>
          </div>
          <ToggleSwitch enabled={marketingNotifs} onChange={setMarketingNotifs} />
        </div>
      </div>

      <div className="w-full h-px bg-white/5" />

      {/* Danger Zone */}
      <div>
        <h3 className="text-sm font-bold text-rose-400 uppercase tracking-wider mb-4">Danger Zone</h3>
        
        <AnimatePresence mode="wait">
          {!showDeleteConfirm ? (
            <motion.button
              key="delete-init"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDeleteConfirm(true)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-rose-500/20 text-rose-400 hover:bg-rose-500/10 transition-colors text-sm font-semibold"
            >
              <FiTrash2 className="w-4 h-4" /> Delete Account
            </motion.button>
          ) : (
            <motion.div
              key="delete-confirm"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-4"
            >
              <div className="flex items-start gap-3 mb-4">
                <FiAlertOctagon className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <p className="text-xs text-rose-300 leading-relaxed">
                  Are you absolutely sure? This action cannot be undone and will permanently delete your user profile, saved opportunities, and application tracker data.
                </p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 px-3 py-2 text-xs font-semibold text-dark-200 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button 
                  className="flex-1 px-3 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-500 rounded-lg shadow-lg shadow-rose-500/25 transition-colors"
                >
                  Confirm Deletion
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
};

export default SettingsPanel;
