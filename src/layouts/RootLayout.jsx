import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/Header';

const RootLayout = () => {
    return (
        <div className="min-h-screen w-full relative overflow-hidden bg-space-blue text-white selection:bg-math-pink selection:text-white">
            {/* Background Ambience */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-math-purple/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-math-pink/20 rounded-full blur-[100px]" />

                {/* Simple stars/dust effect */}
                <div className="absolute top-20 left-1/4 w-2 h-2 bg-white rounded-full animate-pulse-slow" />
                <div className="absolute top-40 right-1/3 w-3 h-3 bg-math-orange rounded-full animate-pulse-slow delay-75" />
                <div className="absolute bottom-32 left-10 w-2 h-2 bg-math-pink rounded-full animate-pulse-slow delay-150" />
            </div>

            <Header />

            <main className="relative z-10 pt-20 h-full">
                <Outlet />
            </main>
        </div>
    );
};

export default RootLayout;
