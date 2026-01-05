import React, { useEffect, useState, ChangeEvent } from 'react';
import api from '../utils/api';
import { useNavigate } from 'react-router-dom';

interface User {
  name: string;
  email: string;
  profile_image_key?: string;
}

const Profile: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const MEDIA_BASE_URL = import.meta.env.VITE_MEDIA_BASE_URL;

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/user/profile');
        setUser(res.data);
      } catch (err) {
        console.error(err);
        navigate('/login');
      }
    };
    fetchProfile();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const formData = new FormData();
      formData.append('profileImage', file);

      setIsUploading(true);
      setUploadProgress(0);
      setMessage('');

      try {
        const res = await api.post('/user/upload-profile', formData, {
          onUploadProgress: (progressEvent) => {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / (progressEvent.total || 100)
            );
            setUploadProgress(percentCompleted);
          },
        });

        // Add a small delay to show 100% completion before refreshing
        setTimeout(() => {
          setUser((prev) => (prev ? { ...prev, profile_image_key: res.data.profile_image_key } : null));
          setMessage('Profile photo updated!');
          setIsUploading(false);
          setUploadProgress(0);
        }, 800);

      } catch (err: any) {
        console.error(err);
        setMessage('Failed to upload image.');
        setIsUploading(false);
      }
    }
  };

  if (!user) return (
    <div className="flex justify-center items-center h-screen bg-zinc-950">
      <div className="animate-pulse flex flex-col items-center">
        <div className="h-12 w-12 bg-zinc-800 rounded-full mb-4"></div>
        <div className="h-4 w-32 bg-zinc-800 rounded"></div>
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-2xl animate-fade-in p-4">
      {/* Navbar / Header */}
      <nav className="flex justify-between items-center mb-8 px-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-8 bg-white rounded-full"></div>
          <h1 className="text-xl font-bold tracking-tight text-white">Profile</h1>
        </div>
        <button
          onClick={handleLogout}
          className="text-zinc-400 hover:text-white text-sm font-medium transition-colors px-4 py-2 hover:bg-zinc-900 rounded-lg"
        >
          Sign Out
        </button>
      </nav>

      {/* Main Card */}
      <div className="glass-panel rounded-3xl p-8 md:p-12 relative overflow-hidden">
        {/* Background Decorative Gradient */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-zinc-700/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start relative z-10">

          {/* Avatar Section */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative group">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-zinc-900 bg-zinc-800 overflow-hidden shadow-xl ring-1 ring-zinc-700">
                {user.profile_image_key ? (
                  <img
                    src={`${MEDIA_BASE_URL}/${user.profile_image_key}`}
                    alt="Profile"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-zinc-500 bg-zinc-900">
                    <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Upload Button */}
              <label className="absolute bottom-0 right-0 bg-white text-zinc-900 p-3 rounded-full shadow-lg cursor-pointer hover:bg-zinc-200 transition-transform active:scale-95 border-4 border-zinc-900">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
              </label>
            </div>

            {/* Progress Bar */}
            {isUploading && (
              <div className="w-full max-w-[160px] animate-fade-in">
                <div className="flex justify-between text-xs text-zinc-400 mb-1">
                  <span>Uploading...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white transition-all duration-300 ease-out"
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
              </div>
            )}

            {message && !isUploading && (
              <span className="text-xs text-emerald-400 font-medium animate-slide-up">{message}</span>
            )}
          </div>

          {/* Details Section */}
          <div className="flex-1 w-full text-center md:text-left space-y-6 pt-2">
            <div>
              <h2 className="text-3xl font-bold text-white mb-1">{user.name}</h2>
              <p className="text-zinc-500 font-medium">{user.email}</p>
            </div>

            <div className="grid gap-4 w-full">
              <div className="p-4 rounded-xl bg-zinc-800/50 border border-zinc-800/50 flex flex-col gap-1 hover:bg-zinc-800 transition-colors">
                <span className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">Account Type</span>
                <span className="text-zinc-200 font-medium">Intern</span>
              </div>
              <div className="p-4 rounded-xl bg-zinc-800/50 border border-zinc-800/50 flex flex-col gap-1 hover:bg-zinc-800 transition-colors">
                <span className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">Member Since</span>
                <span className="text-zinc-200 font-medium">January 2026</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;
