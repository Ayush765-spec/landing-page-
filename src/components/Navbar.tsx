import { useState, useEffect } from 'react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    {/* Logo - user uploaded favicon */}
                    <img src="/assets/favicon.jpg" alt="LifeLine Logo" className="h-10 w-10 rounded-full object-cover" />
                    <span className={`text-xl font-bold ${isScrolled ? 'text-gray-900' : 'text-white'}`}>LifeLine</span>
                </div>

                <div className="hidden md:flex items-center gap-4">
                    <a href="#" className={`text-sm font-medium hover:opacity-80 ${isScrolled ? 'text-gray-700' : 'text-white'}`}>About Us</a>
                    <a href="#" className={`text-sm font-medium hover:opacity-80 ${isScrolled ? 'text-gray-700' : 'text-white'}`}>Patients</a>
                    <a href="#" className={`text-sm font-medium hover:opacity-80 ${isScrolled ? 'text-gray-700' : 'text-white'}`}>Contact</a>

                    <div className="flex items-center gap-2 ml-4">
                        <button className="px-4 py-2 bg-white hover:bg-gray-100 text-black border border-black text-sm font-semibold rounded-full transition-colors cursor-pointer">
                            First Responders
                        </button>
                        <button className="px-4 py-2 bg-white hover:bg-gray-100 text-black border border-black text-sm font-semibold rounded-full transition-colors cursor-pointer">
                            Hospital Management
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
