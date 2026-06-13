const About = () => {
    return (
        <div className="py-12 max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-slate-800 mb-8 text-center">About Us</h1>
            
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100 mb-12">
                <h2 className="text-2xl font-bold text-slate-800 mb-4">Our Mission</h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                    Online Turf Booking System was created with a simple mission: to seamlessly connect sports enthusiasts with premium local facilities. We believe that booking a sports ground should be as easy as booking a movie ticket—no more endless phone calls or double bookings.
                </p>

                <h2 className="text-2xl font-bold text-slate-800 mb-4">For Players</h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                    Whether you are planning a casual weekend game with friends or organizing a serious local tournament, our platform helps you find the right turf, check real-time availability, and secure your slot instantly.
                </p>

                <h2 className="text-2xl font-bold text-slate-800 mb-4">For Turf Owners</h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                    We empower turf owners by providing a comprehensive dashboard to manage their listings, track bookings, and monitor revenue all in one place. Focus on maintaining a great facility, and let us handle the scheduling.
                </p>
            </div>
            
            <div className="text-center text-gray-500">
                <p>© {new Date().getFullYear()} Online Turf Booking System. All rights reserved.</p>
            </div>
        </div>
    );
};

export default About;
