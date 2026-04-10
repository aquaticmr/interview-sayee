// app/login/page.jsx
'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Sparkles, KeyRound, Mail } from 'lucide-react';
import Link from 'next/link';

const InputField = ({ icon: Icon, ...props }) => (
    <div className="relative">
        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
            {...props}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all"
        />
    </div>
);

const LoginPage = () => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="relative min-h-screen w-full bg-slate-50 flex items-center justify-center p-4 overflow-hidden">
            {/* Animated background shapes */}
            <div className="absolute inset-0 -z-0">
                <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-rose-100 rounded-full filter blur-3xl opacity-50 animate-blob"></div>
                <div className="absolute bottom-0 -left-40 w-[600px] h-[600px] bg-violet-100 rounded-full filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="relative z-10 w-full max-w-md p-8 space-y-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl shadow-slate-200/50"
            >
                <div className="text-center">
                    <Link href="/" className="inline-block mb-4">
                        <Sparkles className="w-12 h-12 text-white bg-gradient-to-br from-violet-500 to-rose-500 p-2.5 rounded-full" />
                    </Link>
                    <h1 className="text-3xl font-bold text-slate-800">Welcome Back!</h1>
                    <p className="mt-2 text-slate-500">Log in to continue your journey.</p>
                </div>
                
                <form className="space-y-4">
                    <InputField icon={Mail} type="email" placeholder="Email Address" required />
                    <div className="relative">
                        <InputField icon={KeyRound} type={showPassword ? 'text' : 'password'} placeholder="Password" required />
                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                           <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 rounded border-gray-300 text-violet-600 focus:ring-violet-500" />
                           <label htmlFor="remember-me" className="text-slate-600">Remember me</label>
                        </div>
                        <a href="#" className="font-medium text-violet-600 hover:text-violet-800">
                            Forgot password?
                        </a>
                    </div>

                    <button type="submit" className="w-full py-3 bg-violet-600 text-white font-bold rounded-lg hover:bg-violet-700 transition-all shadow-lg shadow-violet-500/30">
                        Log In
                    </button>
                </form>

                <div className="relative flex items-center">
                    <div className="flex-grow border-t border-slate-300"></div>
                    <span className="flex-shrink mx-4 text-sm text-slate-400">Or continue with</span>
                    <div className="flex-grow border-t border-slate-300"></div>
                </div>

                {/* Social Logins */}
                <div className="grid grid-cols-2 gap-4">
                     <button className="flex items-center justify-center gap-2 w-full py-2.5 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">
                        <svg className="w-5 h-5" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238C42.022,35.244,44,30.036,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path></svg>
                        <span className="text-sm font-medium text-slate-700">Google</span>
                    </button>
                    <button className="flex items-center justify-center gap-2 w-full py-2.5 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">
                        <svg className="w-5 h-5 text-slate-800" viewBox="0 0 16 16"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"></path></svg>
                        <span className="text-sm font-medium text-slate-700">GitHub</span>
                    </button>
                </div>

                {/* --- THIS IS THE NEWLY ADDED SECTION --- */}
                <p className="text-center text-sm text-slate-500 pt-4">
                    Don't have an account?{' '}
                    <Link href="/auth/signup" className="font-medium text-violet-600 hover:text-violet-800 hover:underline">
                        Create one
                    </Link>
                </p>
                {/* --- END OF NEWLY ADDED SECTION --- */}

            </motion.div>
        </div>
    );
};

export default LoginPage;