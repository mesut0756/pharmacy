import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaUser, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const PharmacyLoginForm = () => {
    const [form, setForm] = useState({ username: '', password: '' })
    const [showPassword, setShowPassword] = useState(false)
    const navigate = useNavigate()

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post('http://localhost:8090/api/auth/login', form)
            localStorage.setItem('token', response.data.token)
            toast.success('Login successful!')
            setTimeout(() => navigate('/dashboard'), 1500)
        } catch (error) {
            toast.error(
                error.response?.data?.message || 'Invalid username or password'
            )
        }
    }

    return (
        <div
            className="min-h-screen bg-cover bg-white bg-center bg-no-repeat flex items-center justify-center px-4"
            style={{
                backgroundImage: "url('https://images.pexels.com/photos/139398/thermometer-headache-pain-pills-139398.jpeg')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}

        >
            <ToastContainer position="top-center" />
            <div className="absolute inset-0 bg-black bg-opacity-40 z-0" />

            <form
                onSubmit={handleSubmit}
                className="relative z-10 w-full max-w-md bg-white/90 dark:bg-zinc-800/90 shadow-lg rounded-2xl p-6 space-y-6 backdrop-blur-md"
            >
                <h2 className="text-2xl font-bold text-center text-zinc-800 dark:text-white">
                    Pharmacy Login
                </h2>

                <div className="relative">
                    <FaUser className="absolute left-3 top-3 text-gray-400 dark:text-gray-300" />
                    <input
                        type="text"
                        name="username"
                        placeholder="Username"
                        value={form.username}
                        onChange={handleChange}
                        required
                        className="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-700 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="relative">
                    <FaLock className="absolute left-3 top-3 text-gray-400 dark:text-gray-300" />
                    <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                        required
                        className="w-full pl-10 pr-10 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-700 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-2.5 text-gray-500 dark:text-gray-300"
                    >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition cursor-pointer"
                >
                    Login
                </button>
            </form>
        </div>
    )
}

export default PharmacyLoginForm
