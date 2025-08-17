import React from "react";

function Page({ params }: any) {
    console.log(params); // Example: { id: '123' } agar /profile/123 hit karoge

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
                <h1 className="text-3xl font-bold text-gray-800 mb-4 text-center">
                    User Profile
                </h1>
                <div className="space-y-4">
                    <div className="p-4 border rounded-lg bg-gray-50">
                        <p className="text-gray-600 text-lg">
                            <span className="font-semibold text-gray-800">User ID:</span>{" "}
                            {params.me}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Page;
