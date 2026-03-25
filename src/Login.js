import React from 'react';
import { GoogleLogin } from '@react-oauth/google';
import axios from 'axios';

const Login = () => {
  const handleSuccess = async (response) => {
    try {
      const res = await axios.post('http://localhost:5000/api/auth/google', {
        tokenId: response.credential
      });
      alert(`✅ Login Success!\nName: ${res.data.user.name}\nEmail: ${res.data.user.email}`);
    } catch (error) {
      alert('❌ ' + error.response?.data?.error);
    }
  };

  return (
    <div className="max-w-md w-full bg-gray-800/80 backdrop-blur-xl p-12 rounded-3xl shadow-2xl border border-white/20">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-4">
          Zone E Firaq
        </h1>
        <p className="text-xl text-gray-300">Discord Server Portal</p>
      </div>
      
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => alert('Google login failed')}
        theme="filled_blue"
        size="large"
        text="signin_with"
        shape="rectangular"
        width="100%"
        logo_alignment="left"
      />
    </div>
  );
};

export default Login;
