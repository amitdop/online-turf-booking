import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const AdminTurfs = () => {
    const [turfs, setTurfs] = useState([]);

    const fetchTurfs = async () => {
        try {
            const { data } = await api.get('/turfs/admin/all');
            setTurfs(data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchTurfs();
    }, []);

    const approveTurf = async (id) => {
        try {
            await api.put(`/turfs/${id}/approve`);
            toast.success('Turf approved successfully');
            fetchTurfs();
        } catch (error) {
            toast.error('Error approving turf');
        }
    };

    const deleteTurf = async (id) => {
        if (window.confirm('Are you sure you want to delete this turf?')) {
            try {
                await api.delete(`/turfs/${id}`);
                toast.success('Turf deleted successfully');
                fetchTurfs();
            } catch (error) {
                toast.error('Error deleting turf');
            }
        }
    };

    return (
        <div>
            <div className="mb-8 flex items-center justify-between">
                <h1 className="text-3xl font-bold text-slate-800">Manage Turfs</h1>
                <Link to="/admin/turfs/create" className="rounded-lg bg-primary px-4 py-2 text-white transition hover:bg-primary-hover">
                    Add New Turf
                </Link>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50 border-b border-gray-100">
                            <th className="p-4 font-semibold text-gray-600">Turf Name</th>
                            <th className="p-4 font-semibold text-gray-600">Owner</th>
                            <th className="p-4 font-semibold text-gray-600">City</th>
                            <th className="p-4 font-semibold text-gray-600">Status</th>
                            <th className="p-4 font-semibold text-gray-600">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {turfs.map(turf => (
                            <tr key={turf._id} className="border-b border-gray-50 hover:bg-slate-50/50">
                                <td className="p-4 font-medium text-slate-800">{turf.name}</td>
                                <td className="p-4 text-gray-600">{turf.owner?.name}</td>
                                <td className="p-4 text-gray-600">{turf.city || turf.location?.city}</td>
                                <td className="p-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                        turf.isApproved ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                    }`}>
                                        {turf.isApproved ? 'Approved' : 'Pending'}
                                    </span>
                                </td>
                                <td className="p-4 flex gap-2">
                                    {!turf.isApproved && (
                                        <button 
                                            onClick={() => approveTurf(turf._id)}
                                            className="text-sm bg-primary text-white px-3 py-1 rounded hover:bg-primary-hover transition"
                                        >
                                            Approve
                                        </button>
                                    )}
                                    <button 
                                        onClick={() => deleteTurf(turf._id)}
                                        className="text-sm bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminTurfs;
