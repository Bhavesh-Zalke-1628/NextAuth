'use client'
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'

function Login() {
    const router = useRouter()

    const [user, setUser] = useState({
        email: "",
        password: ""
    })

    const [buttonDisabled, setButtonDisabled] = useState(true)
    const [loading, setLoading] = useState(false)

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            const res = await axios.post("/api/users/login", user)
            console.log("res", res.data.success)
            setButtonDisabled(true)

            if (res?.data?.success == true) {
                // setUser({ email: "", password: "" }) // reset form
                router.push("/profile")
            }
        } catch (error) {
            console.error("Login failed:", error)
        }
        setLoading(false)
    }

    useEffect(() => {
        if (user.email && user.password) {
            setButtonDisabled(false)
        } else {
            setButtonDisabled(true)
        }
    }, [user])

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100 text-black">
            <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md">

                {/* Heading */}
                <h1 className="text-2xl font-bold text-gray-800 text-center mb-6">
                    {loading ? "Logging in..." : "Login to Your Account"}
                </h1>

                {/* Form */}
                <form onSubmit={onSubmit} className="space-y-4">
                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={user.email}
                            onChange={(e) => setUser({ ...user, email: e.target.value })}
                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                            placeholder="Enter your email"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={user.password}
                            onChange={(e) => setUser({ ...user, password: e.target.value })}
                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                            placeholder="Enter your password"
                        />
                    </div>

                    {/* Button */}
                    <button
                        type="submit"
                        disabled={buttonDisabled || loading}
                        className={`w-full py-2 px-4 rounded-md text-white font-semibold shadow 
              ${buttonDisabled || loading
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-indigo-600 hover:bg-indigo-700"}
            `}
                    >
                        {loading ? "Please wait..." : "Login"}
                    </button>
                </form>

                {/* Footer Link */}
                <p className="text-center text-sm text-gray-600 mt-4">
                    Don’t have an account?{" "}
                    <a href="/signup" className="text-indigo-600 font-medium hover:underline">
                        Sign up here
                    </a>
                </p>
            </div>
        </div>
    )
}

export default Login
