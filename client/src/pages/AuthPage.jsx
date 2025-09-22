import React, { useState } from 'react';
import Login from '../components/Login';
import Signup from '../components/Signup';
import img from '../assets/image/about-img.jpg'
function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-cover bg-center flex items-center mt-10 justify-center relative p-4"
      style={{
        backgroundImage: `url('/assets/auth-bg.jpg')`, // Update with your correct path
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-[#F3F3F7]/90 z-0" />

      {/* Main Auth Container */}
      <div className="relative w-full max-w-4xl mx-auto z-10">
        <div className="bg-white/80 backdrop-blur-2xl rounded-3xl shadow-2xl overflow-hidden border border-[#ABABAB]/20">
          <div className="flex flex-col lg:flex-row min-h-[600px]">

            {/* Left Panel */}
            <div
  className="hidden lg:flex lg:w-1/2 text-white p-8 lg:p-12 flex-col justify-center relative"
  style={{
    backgroundImage: `url(${img})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  }}
>
  {/* Optional overlay for darkening */}
  <div className="absolute inset-0 bg-black/50" />

  <div className="relative z-10">
    <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
      {isLogin ? "Welcome Back!" : "Join Us Today!"}
    </h1>
    <p className="text-lg opacity-90 mb-8">
      {isLogin
        ? "Sign in to continue your journey and access all features."
        : "Create your account and explore new possibilities!"}
    </p>
    <div className="flex gap-3 items-center">
      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
        <div className="w-6 h-6 bg-white rounded-full"></div>
      </div>
      <div className="w-8 h-8 bg-white/15 rounded-full flex items-center justify-center backdrop-blur-sm">
        <div className="w-4 h-4 bg-white rounded-full"></div>
      </div>
      <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
        <div className="w-5 h-5 bg-white rounded-full"></div>
      </div>
    </div>
  </div>
</div>

            {/* Right Panel */}
            <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center bg-white/70">
              <div className="max-w-sm mx-auto w-full">

                {/* Toggle Buttons */}
                <div className="flex bg-[#F3F3F7] rounded-xl p-1 mb-8 border border-[#ABABAB]/40">
                  <button
                    onClick={() => setIsLogin(true)}
                    className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-300 ${
                      isLogin
                        ? 'bg-white text-black shadow-sm'
                        : 'text-[#4D4D4D] hover:text-black'
                    }`}
                  >
                    Login
                  </button>
                  <button
                    onClick={() => setIsLogin(false)}
                    className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-300 ${
                      !isLogin
                        ? 'bg-white text-black shadow-sm'
                        : 'text-[#4D4D4D] hover:text-black'
                    }`}
                  >
                    Sign Up
                  </button>
                </div>

                {/* Form Render */}
                <div className="relative overflow-hidden">
                  <div className={`transition-all duration-500 ease-in-out ${isLogin ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0 absolute inset-0'}`}>
                    <Login />
                  </div>
                  <div className={`transition-all duration-500 ease-in-out ${!isLogin ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 absolute inset-0'}`}>
                    <Signup />
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
