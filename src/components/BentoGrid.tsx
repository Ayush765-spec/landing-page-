const BentoGrid = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-20">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-auto md:h-96">

                {/* Large Card: Operation Room/Team */}
                <div className="md:col-span-1 relative overflow-hidden rounded-3xl shadow-lg group">
                    <img src="/assets/surgeon-2.jpg" alt="Surgery Team" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
                        <p className="text-white font-medium text-lg">We care about the elders and outpatients</p>
                    </div>
                </div>

                {/* Medium Card: Specialist/Pediatrics */}
                <div className="md:col-span-1 relative overflow-hidden rounded-3xl shadow-lg group bg-white">
                    {/* If surgeon image is portrait it fits nicely here */}
                    <img src="/assets/surgeon-1.jpg" alt="Pediatrics" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
                        <h3 className="text-white font-bold text-2xl">Pediatrics</h3>
                        <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full">
                            <span className="text-white text-xl">↗</span>
                        </div>
                    </div>
                </div>



                {/* Last Card: Expert Surgeon with Mock Data */}
                <div className="md:col-span-1 relative overflow-hidden rounded-3xl shadow-lg group">
                    <img src="/assets/surgeon-2.jpg" alt="Expert Surgeon" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-teal-900/90 to-transparent flex flex-col justify-end p-6">
                        <div className="mb-4 space-y-2">
                            <div className="flex items-center justify-between text-white/90 text-sm border-b border-white/20 pb-1">
                                <span>Experience</span>
                                <span className="font-bold">15+ Years</span>
                            </div>
                            <div className="flex items-center justify-between text-white/90 text-sm border-b border-white/20 pb-1">
                                <span>Successful Surgeries</span>
                                <span className="font-bold">5,000+</span>
                            </div>
                            <div className="flex items-center justify-between text-white/90 text-sm">
                                <span>Patient Rating</span>
                                <span className="font-bold">4.9/5.0</span>
                            </div>
                        </div>
                        <p className="text-white font-medium text-lg leading-snug">Physicians that cares about you</p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default BentoGrid;
