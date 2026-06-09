import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/auth/register', formData);
            alert('Registration Successful! Please login.');
            navigate('/login');
        } catch (error) {
            alert('Registration failed. Email might already exist.');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="p-10 max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-4">Register</h2>
            <input type="text" placeholder="Name" onChange={(e) => setFormData({...formData, name: e.target.value})} className="border p-2 w-full mb-2" required />
            <input type="email" placeholder="Email" onChange={(e) => setFormData({...formData, email: e.target.value})} className="border p-2 w-full mb-2" required />
            <input type="password" placeholder="Password" onChange={(e) => setFormData({...formData, password: e.target.value})} className="border p-2 w-full mb-2" required />
            <button type="submit" className="bg-green-500 text-white p-2 w-full">Register</button>
        </form>
    );
};
export default Register;