const Footer = () => {
    return (
        <footer className="mt-auto bg-[#103c25] py-8 text-emerald-50/80">
            <div className="container mx-auto flex flex-col items-center justify-between gap-3 px-4 text-center sm:flex-row sm:text-left">
                <p className="font-bold text-white">Online Turf Booking</p>
                <p className="text-sm">&copy; {new Date().getFullYear()} Online Turf Booking. Play more, plan less.</p>
            </div>
        </footer>
    );
};

export default Footer;
