const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <img src="/assets/favicon.jpg" alt="LifeLine Logo" className="h-8 w-8 rounded-full" />
                            <span className="text-lg font-bold">LifeLine</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                            Providing world-class healthcare with a focus on patient comfort and advanced medical technology.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-4">Services</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><a href="#" className="hover:text-teal-400">Emergency Care</a></li>
                            <li><a href="#" className="hover:text-teal-400">Pediatrics</a></li>
                            <li><a href="#" className="hover:text-teal-400">Surgery</a></li>
                            <li><a href="#" className="hover:text-teal-400">Women's Health</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-4">Company</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><a href="#" className="hover:text-teal-400">About Us</a></li>
                            <li><a href="#" className="hover:text-teal-400">Careers</a></li>
                            <li><a href="#" className="hover:text-teal-400">Contact</a></li>
                            <li><a href="#" className="hover:text-teal-400">Privacy Policy</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-4">Contact Us</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li>123 Medical Center Dr.</li>
                            <li>Cityville, ST 12345</li>
                            <li>(555) 123-4567</li>
                            <li>info@lifeline.com</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
                    &copy; {new Date().getFullYear()} LifeLine Health. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
