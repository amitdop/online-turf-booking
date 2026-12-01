import { Outlet } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { Toaster } from 'react-hot-toast';

const MainLayout = () => {
    return (
        <div className="flex min-h-screen flex-col bg-background">
            <Navbar />
            <main className="container mx-auto w-full flex-grow px-4 py-8 md:px-6">
                <Outlet />
            </main>
            <Footer />
            <Toaster position="top-right" />
        </div>
    );
};

export default MainLayout;
