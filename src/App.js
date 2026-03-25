import React from 'react';
import { GoogleOAuthProvider } from '@react-oauth/google';
import Login from './Login';

function App() {
  return (
    <GoogleOAuthProvider clientId={process.env.REACT_APP_GOOGLE_CLIENT_ID}>
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4">
        <Login />
      </div>
    </GoogleOAuthProvider>
  );
}

export default App;
