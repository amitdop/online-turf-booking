import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';

const OwnerTurfs = () => {
    const [turfs, setTurfs] = useState([]);

    useEffect(() => {
        const fetchTurfs = async () => {
            try {
                const { data } = await api.get('/turfs/owner/my-turfs');
                setTurfs(data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchTurfs();
    }, []);

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-slate-800">My Turfs</h1>
                <Link to="/owner/turfs/create" className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-hover transition">
                    Add New Turf
                </Link>
            </div>
            
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50 border-b border-gray-100">
                            <th className="p-4 font-semibold text-gray-600">Turf Name</th>
                            <th className="p-4 font-semibold text-gray-600">Location</th>
                            <th className="p-4 font-semibold text-gray-600">Rating</th>
                            <th className="p-4 font-semibold text-gray-600">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {turfs.map(turf => (
                            <tr key={turf._id} className="border-b border-gray-50 hover:bg-slate-50/50">
                                <td className="p-4 font-medium text-slate-800">{turf.name}</td>
                                <td className="p-4 text-gray-600">{turf.city || turf.location?.city}</td>
                                <td className="p-4 text-gray-600">★ {turf.rating.toFixed(1)}</td>
                                <td className="p-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                        turf.isApproved ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                    }`}>
                                        {turf.isApproved ? 'Approved' : 'Pending Admin Approval'}
                                    </span>
                                </td>
                            </tr>
                        ))}
                        {turfs.length === 0 && (
                            <tr>
                                <td colSpan="4" className="p-8 text-center text-gray-500">You haven't added any turfs yet.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default OwnerTurfs;
