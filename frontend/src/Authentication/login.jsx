import { api } from "../API/api";
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login(){
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('')
        setLoading(true)

        try{
            const response = await api.post('/login', formData);
            const {user, token} = response.data.data;

            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user))

            navigate('/dashboard')
        }catch(err){
            setError(err.response?.data?.message || 'gagal login')
        }finally{
            setLoading(false)
        }
    }

    return (
        <div className="min-w-screen flex justify-center items-center">
            <div className="bg-white shadow-lg rounded-lg px-5 py-2 border">
                <h2 className="mb-12 text-center text-xl font-bold">LOGIN</h2>

                {error && <div className="text-red-700">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <label className="block text-md font-medium mb-2">Email</label>
                    <input type="email" className="w-full focus:ring-blue-500 focus:ring-2 rounded-lg py-2 px-4 border outline-none mb-4" placeholder="Masukkan Email" value={formData.email} onChange={(e)=> setFormData({...formData, email: e.target.value})}/>
                    <label className="block text-md font-medium mb-2">Password</label>
                    <input type="password" className="w-full focus:ring-blue-500 focus:ring-2 rounded-lg py-2 px-4 border outline-none mb-4" placeholder="Masukkan Email" value={formData.password} onChange={(e)=> setFormData({...formData, password: e.target.value})}/>

                    <button className="mt-4 py-2 px-3 bg-blue-500 text-white rounded-lg hover:bg-blue-400 transition w-full mb-4" disabled={loading}>{loading ? 'Memproses..' : 'Login'}</button>
                    <p>Belum pernah login? <Link to={'/register'}>Register sekarang</Link></p>
                </form>
            </div>
        </div>
    )
}
