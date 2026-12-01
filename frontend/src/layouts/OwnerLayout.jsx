import { Outlet, Navigate } from 'react-router-dom';
import Sidebar from '../components/common/Sidebar';
import { useSelector } from 'react-redux';
import { Toaster } from 'react-hot-toast';

const OwnerLayout = () => {
    const { userInfo } = useSelector((state) => state.auth);

    if (!userInfo || userInfo.role !== 'owner') {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="flex min-h-screen bg-background">
            <Sidebar role="owner" />
            <main className="max-h-screen flex-1 overflow-y-auto p-4 md:p-8">
                <div className="max-w-7xl mx-auto">
                    <Outlet />
                </div>
            </main>
            <Toaster position="top-right" />
        </div>
    );
};

export default OwnerLayout;
