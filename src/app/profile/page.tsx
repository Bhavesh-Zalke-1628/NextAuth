'use client'
import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Link from 'next/link'

function Profile() {
    const router = useRouter()
    const [data, setData] = useState<string>('Loading...')

    // Fetch user details on mount
    useEffect(() => {
        getUserDetails()
    }, [])

    const getUserDetails = async () => {
        try {
            const res = await axios.get('/api/users/me', { withCredentials: true })
            console.log("res", res.data)
            setData(res.data?.data?._id || "No user found")
        } catch (error: any) {
            console.log("Error:", error.message)
            setData("Failed to fetch user")
        }
    }

    const logout = async () => {
        try {
            const res = await axios.post("/api/users/logout")
            console.log("res", res.data)
            if (res.data.success) {
                router.push("/login")
            }
        } catch (error) {
            console.log("Logout error:", error)
        }
    }

    console.log("Current data:", data)

    return (
        <div className="flex flex-col justify-center items-center min-h-screen bg-gray-100 gap-4">
            {
                data && data !== "Loading..." ? (
                    <h1 className="text-3xl font-bold text-gray-800">
                        Welcome! User ID: <Link href={`/profile/${data}`}>{data}</Link>
                    </h1>
                ) : (
                    <h1 className="text-xl text-gray-600">{data}</h1>
                )
            }
            <button
                onClick={logout}
                className="px-4 py-2 cursor-pointer bg-blue-500 text-white rounded-md hover:bg-blue-600"
            >
                Logout
            </button>
        </div>
    )
}

export default Profile
