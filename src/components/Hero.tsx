const Hero = () => {
    return (
        <div className="relative w-full h-screen">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src="/assets/hero-bg.jpg"
                    alt="Medical Team"
                    className="w-full h-full object-cover"
                />
                {/* Stronger Gradient Overlay to hide background text */}
                <div className="absolute inset-0 bg-gradient-to-r from-teal-500 via-teal-500/80 to-transparent/20 backdrop-blur-[2px]"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col justify-center h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
                <div className="max-w-xl">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-2xl">⚡</span>
                        <p className="font-medium text-lg">We Care from our hearts and dedication</p>
                    </div>

                    <h1 className="text-6xl font-bold leading-tight mb-6">
                        Nurturing Health <br />
                        Building Trust
                    </h1>

                    <p className="text-xl mb-8 opacity-90">
                        Patient-centered care, we specialize in family medicine, pediatrics, and women's health.
                    </p>

                    <button className="bg-white text-teal-700 px-8 py-3 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg">
                        Visit Us Today
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Hero;
