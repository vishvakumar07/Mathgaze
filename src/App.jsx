import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import { useUserStore } from './store/userStore';


const LandingPage = () => (
  <div className="h-screen flex flex-col items-center justify-center p-4">
    <h2 className="text-title text-center mb-8 animate-float">Welcome to Mathgaze</h2>
    <p className="text-xl text-white/80 mb-12 max-w-lg text-center">
      Embark on a magical journey through the galaxy of numbers!
    </p>
    <button className="btn-primary">Get Started</button>
  </div>
);

import OnboardingContainer from './features/onboarding/OnboardingContainer';
import DashboardContainer from './features/dashboard/DashboardContainer';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import ProgressPage from './pages/ProgressPage';
import FeedbackPage from './pages/FeedbackPage';

import Level1 from './features/levels/Level1';
import Level2 from './features/levels/Level2';
import Level3 from './features/levels/Level3';
import Level4 from './features/levels/Level4';
import Level5 from './features/levels/Level5';
import Level6 from './features/levels/Level6';
import Level7 from './features/levels/Level7';
import Level8 from './features/levels/Level8';
import Level9 from './features/levels/Level9';
import Level10 from './features/levels/Level10';
import Level11 from './features/levels/Level11';
import Level12 from './features/levels/Level12';

const App = () => {
  const fetchUserData = useUserStore(state => state.fetchUserData);

  useEffect(() => {
    fetchUserData();
  }, [fetchUserData]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<OnboardingContainer />} />
          <Route path="home" element={<HomePage />} />
          <Route path="dashboard" element={<DashboardContainer />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="progress" element={<ProgressPage />} />
          <Route path="feedback" element={<FeedbackPage />} />
          <Route path="level/1" element={<Level1 />} />
          <Route path="level/2" element={<Level2 />} />
          <Route path="level/3" element={<Level3 />} />
          <Route path="level/4" element={<Level4 />} />
          <Route path="level/5" element={<Level5 />} />
          <Route path="level/6" element={<Level6 />} />
          <Route path="level/7" element={<Level7 />} />
          <Route path="level/8" element={<Level8 />} />
          <Route path="level/9" element={<Level9 />} />
          <Route path="level/10" element={<Level10 />} />
          <Route path="level/11" element={<Level11 />} />
          <Route path="level/12" element={<Level12 />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
