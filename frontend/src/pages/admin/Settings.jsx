import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { useSelector } from 'react-redux';

const Settings = () => {
    const { userInfo } = useSelector((state) => state.auth);

    return (
        <div className="max-w-3xl">
            <h1 className="text-3xl font-bold text-slate-800 mb-8">Settings</h1>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">
                <h2 className="text-xl font-bold text-slate-800 mb-6">Profile Settings</h2>
                <div className="space-y-4">
                    <Input label="Full Name" defaultValue={userInfo?.name} />
                    <Input label="Email Address" defaultValue={userInfo?.email} disabled />
                    <Button className="mt-4">Update Profile</Button>
                </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-slate-800 mb-6">Change Password</h2>
                <div className="space-y-4">
                    <Input label="Current Password" type="password" />
                    <Input label="New Password" type="password" />
                    <Input label="Confirm New Password" type="password" />
                    <Button className="mt-4 bg-slate-800 hover:bg-slate-700">Change Password</Button>
                </div>
            </div>
        </div>
    );
};

export default Settings;
