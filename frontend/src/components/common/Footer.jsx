const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 py-8 mt-auto">
            <div className="container mx-auto px-4 text-center">
                <p>&copy; {new Date().getFullYear()} Online Turf Booking. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
