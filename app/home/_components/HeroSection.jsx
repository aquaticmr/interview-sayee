import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Inter, Roboto_Slab } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], display: 'swap' });
const robotoSlab = Roboto_Slab({ subsets: ['latin'], display: 'swap' });

const HeroSection = () => {
    const [changingColor, setChangingColor] = useState(false);
    const [interviewLoading, setInterviewLoading] = useState(false);

    useEffect(() => {
        let timer;
        if (changingColor) {
            timer = setTimeout(() => {
                setChangingColor(false);
            }, 2000);
        }
        return () => clearTimeout(timer);
    }, [changingColor]);

    const handleThemeChange = () => {
        setChangingColor(true);
    };

    const handleStartInterview = () => {
        setInterviewLoading(true);
        setTimeout(() => {
            setInterviewLoading(false);
            window.location.href = '/interview/practice'; // Redirect to the interview page
        }, 2000); // Simulate loading time
    };


    const textVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                delay: 0.3,
                ease: "easeOut"
            }
        }
    };

    const imageVariants = {
        hidden: { opacity: 0, x: 50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut"
            }
        }
    };

    return (
        <motion.div
            className="relative bg-white overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

                {/* Left Column: Text Content */}
                <motion.div className="text-left relative z-10" variants={textVariants} initial="hidden" animate="visible">
                    <h1 className={`text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight font-cursive ${robotoSlab.className}`} style={{ fontFamily: 'Roboto Slab, serif' }}>
                        Ace Your Next Interview <br /> With AI.
                    </h1>
                    <p className={`mt-4 text-base md:text-lg text-gray-500 ${inter.className}`} style={{ fontFamily: 'Inter, sans-serif' }}>
                        Prepare for any role with our AI-powered interview simulation.<br/> Get personalized feedback and improve your performance.
                    </p>
                    <div className="mt-8">
                        <button
                            className={`bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold py-3 px-6 rounded-md shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer ${inter.className}`}
                            onClick={handleStartInterview}
                            disabled={interviewLoading}
                            style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                            {interviewLoading ? "Preparing Interview..." : "Start Mock Interview"}
                        </button>
                        <button className={`ml-4 text-gray-700 font-semibold py-3 px-6 rounded-md hover:bg-gray-100 transition-all duration-200 cursor-pointer ${inter.className}`} style={{ fontFamily: 'Inter, sans-serif' }}>
                            Learn More
                        </button>
                    </div>

                    <div className="mt-8">
                        <span className={`text-sm text-gray-500 ${inter.className}`} style={{ fontFamily: 'Inter, sans-serif' }}>
                            Trusted by candidates preparing for FAANG, startups,<br/> and everything in between.
                        </span>
                    </div>
                </motion.div>

                {/* Right Column: Image and UI Elements */}
                <motion.div className="relative lg:block hidden" variants={imageVariants} initial="hidden" animate="visible">
                    {/* Abstract Sphere Image */}
                    <div className="relative w-full h-0" style={{ paddingBottom: '100%', width: '100vh', height: "100vh", zIndex: 10 }}>
                        <Image
                            src="/hero-section-image.avif"  // Replace with your AI interview image
                            alt="AI Interview Simulation"
                            layout="fill"
                            objectFit="contain"
                            style={{ objectPosition: 'center' }}
                            priority // Add priority for faster initial load
                        />
                    </div>

                    {/* UI Elements */}
                    <div className="absolute top-1/4 right-0 bg-white rounded-lg shadow-md p-4 opacity-60">
                        <div className={`text-gray-700 flex items-center space-x-1 ${inter.className}`} style={{ fontFamily: 'Inter, sans-serif' }}>Difficulty <span className="inline-block w-2.5 h-2.5 rounded-full bg-yellow-500"></span></div>
                        <div className={`text-gray-700 flex items-center space-x-1 ${inter.className}`} style={{ fontFamily: 'Inter, sans-serif' }}>Job Type <span className="inline-block w-2.5 h-2.5 rounded-full bg-green-500"></span></div>
                    </div>

                    <button
                        className="absolute bottom-1/4 left-0 bg-white rounded-full shadow-md p-3 cursor-pointer hover:shadow-lg transition-shadow duration-200 flex items-center opacity-70"
                        onClick={handleThemeChange}
                        style={{ cursor: 'pointer', zIndex: 10 }}
                    >
                        <img src="https://randomuser.me/api/portraits/men/1.jpg" alt="User Avatar" className="w-6 h-6 rounded-full mr-2 opacity-90" />
                        <span className={`text-sm text-gray-700 ${inter.className}`} style={{ fontFamily: 'Inter, sans-serif' }}>Customized Experience</span>
                    </button>

                    <AnimatePresence>
                        {changingColor ? (
                            <motion.div
                                className="absolute bottom-1/4 right-0 bg-white rounded-full shadow-md p-3"
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.5 }}
                                transition={{ duration: 0.3 }}
                            >
                                <span className={`flex items-center animate-pulse text-purple-500 text-sm ${inter.className}`} style={{ fontFamily: 'Inter, sans-serif' }}>
                                    Customizing...
                                </span>
                            </motion.div>
                        ) : (
                            <motion.div
                                className="absolute bottom-1/4 right-0 bg-white rounded-full shadow-md p-3"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                transition={{ duration: 0.3 }}
                            >
                                <span className={`flex items-center text-sm text-gray-700 ${inter.className}`} style={{ fontFamily: 'Inter, sans-serif' }}>
                                    AI Analyzing
                                </span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
                {/* Mobile Image (behind text) */}
                <div className="lg:hidden absolute inset-0 opacity-40 z-0 pointer-events-none">
                    <Image
                        src="/hero-section-image.avif"  // Replace with your AI interview image
                        alt="AI Interview Simulation"
                        layout="fill"
                        objectFit="cover"
                        objectPosition="center"
                        priority
                    />
                </div>
            </div>
        </motion.div>
    );
};

export default HeroSection;