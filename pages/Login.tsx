
import React, { useState } from 'react';

interface LoginProps {
  onLogin: (email: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email || "guest@moodie.com");
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-8 animate-fadeIn">
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <h2 className="serif text-5xl mb-4">{isSignUp ? "Join Moodie" : "Welcome Back"}</h2>
          <p className="text-[10px] tracking-[0.2em] uppercase opacity-50 italic">Enter the world of editorial cinema.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1">
            <label className="text-[8px] tracking-[0.3em] uppercase opacity-40">Email Address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-transparent border-b border-black/10 py-3 text-sm focus:outline-none focus:border-black transition-colors"
              placeholder="curator@example.com"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[8px] tracking-[0.3em] uppercase opacity-40">Password</label>
            <input 
              type="password" 
              required
              className="w-full bg-transparent border-b border-black/10 py-3 text-sm focus:outline-none focus:border-black transition-colors"
              placeholder="••••••••"
            />
          </div>

          {isSignUp && (
            <>
              <div className="space-y-1">
                <label className="text-[8px] tracking-[0.3em] uppercase opacity-40">Full Name</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-black/10 py-3 text-sm focus:outline-none focus:border-black transition-colors"
                  placeholder="Julian Sculpture"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[8px] tracking-[0.3em] uppercase opacity-40">Phone Number</label>
                <input 
                  type="tel" 
                  className="w-full bg-transparent border-b border-black/10 py-3 text-sm focus:outline-none focus:border-black transition-colors"
                  placeholder="+82 010-0000-0000"
                />
              </div>
            </>
          )}

          <button type="submit" className="w-full bg-black text-[#D8D5CF] py-5 uppercase text-[10px] tracking-[0.4em] mt-8 hover:bg-black/90 transition-colors active:scale-[0.98]">
            {isSignUp ? "Create Account" : "Enter Gallery"}
          </button>
        </form>

        <div className="mt-12 space-y-4">
          <p className="text-[8px] tracking-[0.3em] uppercase opacity-30 text-center">Social Entry</p>
          <div className="flex gap-4">
            <button className="flex-1 border border-black/10 py-3 text-[8px] tracking-[0.2em] uppercase hover:bg-black/5">Google</button>
            <button className="flex-1 border border-black/10 py-3 text-[8px] tracking-[0.2em] uppercase hover:bg-black/5">Apple</button>
          </div>
        </div>

        <button 
          onClick={() => setIsSignUp(!isSignUp)}
          className="w-full mt-10 text-[9px] tracking-[0.3em] uppercase opacity-40 hover:opacity-100 transition-opacity"
        >
          {isSignUp ? "Already a curator? Log in" : "New observer? Sign up"}
        </button>
      </div>
    </div>
  );
};

export default Login;
