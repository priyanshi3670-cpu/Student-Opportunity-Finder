import { useState, useEffect } from 'react';
import ProfileHeader from '../components/profile/ProfileHeader';
import PersonalInfo from '../components/profile/PersonalInfo';
import SkillsInterests from '../components/profile/SkillsInterests';
import ResumeSection from '../components/profile/ResumeSection';
import InsightsPanel from '../components/profile/InsightsPanel';
import SettingsPanel from '../components/profile/SettingsPanel';
import api from '../services/api';

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await api.get('/profile');
      setUser(response.data);
    } catch (err) {
      console.error("Error fetching user profile:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handlePersonalInfoSave = async (updatedInfo) => {
    try {
      const response = await api.put('/profile', updatedInfo);
      setUser(response.data);
    } catch (err) {
      console.error("Error updating personal info:", err);
      alert(err.response?.data?.message || "Failed to update personal info.");
      throw err;
    }
  };

  const handleSkillsInterestsUpdate = async (updatedData) => {
    try {
      const response = await api.put('/profile', updatedData);
      setUser(response.data);
    } catch (err) {
      console.error("Error updating skills/interests:", err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <span className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        <span className="ml-3 text-dark-300">Loading profile data...</span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center py-20 text-dark-400">
        <p>Failed to load profile. Please verify your authentication state.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* 2-Column Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (Main Content) */}
        <div className="lg:col-span-2 space-y-6">
          <ProfileHeader user={user} />
          <PersonalInfo user={user} onSave={handlePersonalInfoSave} />
          <SkillsInterests user={user} onUpdate={handleSkillsInterestsUpdate} />
          <ResumeSection user={user} />
        </div>

        {/* Right Column (Sidebar) */}
        <div className="space-y-6">
          <InsightsPanel user={user} />
          <SettingsPanel />
        </div>

      </div>

    </div>
  );
};

export default ProfilePage;
