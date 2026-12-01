import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { LocateFixed } from 'lucide-react';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';
import api, { getAssetUrl } from '../../utils/api';

const CreateTurf = () => {
    const navigate = useNavigate();
    const { userInfo } = useSelector((state) => state.auth);
    const [image, setImage] = useState('');
    const [uploading, setUploading] = useState(false);
    const [locationMessage, setLocationMessage] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        address: '',
        city: '',
        latitude: '',
        longitude: '',
        sports: '',
        facilities: '',
        openTime: '06:00',
        closeTime: '23:00',
        price1: '',
        price2: '',
        price3: ''
    });

    const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});

    const uploadFileHandler = async (e) => {
        const file = e.target.files[0];
        const uploadData = new FormData();
        uploadData.append('image', file);
        setUploading(true);

        try {
            const config = {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            };

            const { data } = await api.post('/upload', uploadData, config);
            setImage(getAssetUrl(data.image));
            toast.success('Image uploaded successfully');
        } catch (error) {
            toast.error('Image upload failed');
        } finally {
            setUploading(false);
        }
    };

    const useCurrentLocation = () => {
        if (!navigator.geolocation) {
            setLocationMessage('Location is unavailable in this browser. Enter the coordinates manually.');
            return;
        }

        setLocationMessage('');
        navigator.geolocation.getCurrentPosition(
            ({ coords }) => {
                setFormData((current) => ({
                    ...current,
                    latitude: coords.latitude.toFixed(6),
                    longitude: coords.longitude.toFixed(6),
                }));
            },
            () => setLocationMessage('We could not access your location. Enter the coordinates manually.'),
            { enableHighAccuracy: true, timeout: 10000 }
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const latitude = Number(formData.latitude);
        const longitude = Number(formData.longitude);
        if (
            formData.latitude === '' ||
            formData.longitude === '' ||
            !Number.isFinite(latitude) ||
            latitude < -90 ||
            latitude > 90 ||
            !Number.isFinite(longitude) ||
            longitude < -180 ||
            longitude > 180
        ) {
            toast.error('Enter valid latitude and longitude coordinates');
            return;
        }

        try {
            const payload = {
                name: formData.name,
                description: formData.description,
                address: formData.address,
                city: formData.city,
                location: {
                    type: 'Point',
                    coordinates: [longitude, latitude],
                    address: formData.address,
                    city: formData.city,
                },
                sports: formData.sports.split(',').map(s => s.trim()),
                facilities: formData.facilities.split(',').map(f => f.trim()),
                operatingHours: { start: formData.openTime, end: formData.closeTime },
                pricing: {
                    perHour: Number(formData.price1),
                    twoHours: formData.price2 ? Number(formData.price2) : null,
                    threeHours: formData.price3 ? Number(formData.price3) : null
                },
                images: [image || 'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&q=80']
            };
            
            await api.post('/turfs', payload);
            toast.success(
                userInfo?.role === 'admin'
                    ? 'Turf created successfully!'
                    : 'Turf created successfully! Waiting for admin approval.'
            );
            navigate(userInfo?.role === 'admin' ? '/admin/turfs' : '/owner/turfs');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error creating turf');
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h1 className="text-3xl font-bold text-slate-800 mb-8">Add New Turf</h1>
            <form onSubmit={handleSubmit} className="space-y-6">
                <Input label="Turf Name" name="name" required onChange={handleChange} />
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea 
                        name="description" 
                        required 
                        rows="3" 
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary outline-none"
                    ></textarea>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <Input label="Address" name="address" required onChange={handleChange} />
                    <Input label="City" name="city" required onChange={handleChange} />
                </div>
                <div>
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                        <h2 className="text-lg font-bold text-slate-800">Turf Coordinates</h2>
                        <Button type="button" variant="outline" className="flex items-center gap-2" onClick={useCurrentLocation}>
                            <LocateFixed size={17} />
                            Use my current location
                        </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <Input label="Latitude" type="number" name="latitude" min="-90" max="90" step="any" value={formData.latitude} required onChange={handleChange} />
                        <Input label="Longitude" type="number" name="longitude" min="-180" max="180" step="any" value={formData.longitude} required onChange={handleChange} />
                    </div>
                    {locationMessage && <p role="status" className="mt-2 text-sm text-amber-700">{locationMessage}</p>}
                </div>
                <Input label="Sports (comma separated)" name="sports" placeholder="e.g., Football, Cricket" required onChange={handleChange} />
                <Input label="Facilities (comma separated)" name="facilities" placeholder="e.g., Floodlights, Washrooms" required onChange={handleChange} />
                
                <div className="border border-gray-200 rounded-lg p-4 bg-slate-50">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Upload Turf Image</label>
                    <input 
                        type="file" 
                        accept="image/png, image/jpeg, image/jpg"
                        onChange={uploadFileHandler} 
                        className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-primary-hover transition"
                    />
                    {uploading && <p className="text-sm mt-2 text-primary font-semibold">Uploading image...</p>}
                    {image && (
                        <div className="mt-4 rounded-lg overflow-hidden h-48 w-full border border-gray-200 shadow-sm">
                            <img src={getAssetUrl(image)} alt="Preview" className="w-full h-full object-cover" />
                        </div>
                    )}
                </div>

                <div className="pt-4 border-t border-gray-100">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">Operating Hours</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <Input label="Opening Time" type="time" name="openTime" value={formData.openTime} required onChange={handleChange} />
                        <Input label="Closing Time" type="time" name="closeTime" value={formData.closeTime} required onChange={handleChange} />
                    </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">Pricing Packages</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Input label="Price for 1 Hour (₹)" type="number" name="price1" required onChange={handleChange} />
                        <Input label="Price for 2 Hours (₹)" type="number" name="price2" placeholder="Optional" onChange={handleChange} />
                        <Input label="Price for 3 Hours (₹)" type="number" name="price3" placeholder="Optional" onChange={handleChange} />
                    </div>
                </div>
                
                <Button type="submit" className="w-full mt-4">Submit Turf for Approval</Button>
            </form>
        </div>
    );
};

export default CreateTurf;
