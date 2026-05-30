import React from 'react';
import { useUserStore } from '../../store/userStore';
import { AnimatePresence, motion } from 'framer-motion';
import WelcomeStep from './components/WelcomeStep';
import NameStep from './components/NameStep';
import GenderStep from './components/GenderStep';
import DobStep from './components/DobStep';
import AvatarStep from './components/AvatarStep';
import { Navigate } from 'react-router-dom';

const OnboardingContainer = () => {
    const { onboardingStatus } = useUserStore();

    if (onboardingStatus === 'COMPLETED') {
        return <Navigate to="/dashboard" replace />;
    }

    if (onboardingStatus === 'HOME') {
        return <Navigate to="/home" replace />;
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] w-full max-w-4xl mx-auto px-4 relative z-20">
            <AnimatePresence mode="wait">
                {onboardingStatus === 'WELCOME' && <WelcomeStep key="welcome" />}
                {onboardingStatus === 'NAME' && <NameStep key="name" />}
                {onboardingStatus === 'GENDER' && <GenderStep key="gender" />}
                {onboardingStatus === 'DOB' && <DobStep key="dob" />}
                {onboardingStatus === 'AVATAR' && <AvatarStep key="avatar" />}
            </AnimatePresence>
        </div>
    );
};

export default OnboardingContainer;
