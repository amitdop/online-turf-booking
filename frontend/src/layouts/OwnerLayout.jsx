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
        <div className="flex min-h-screen bg-slate-50">
            <Sidebar role="owner" />
            <div className="flex-1 p-8 overflow-y-auto max-h-screen">
                <div className="max-w-7xl mx-auto">
                    <Outlet />
                </div>
            </div>
            <Toaster position="top-right" />
        </div>
    );
};

export default OwnerLayout;
