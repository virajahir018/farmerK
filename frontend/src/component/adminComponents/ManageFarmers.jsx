import React, { useEffect, useState } from "react";
import { API } from "../../util/api/userApi";

export default function ManageFarmers() {

    const [farmers, setFarmers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFarmers = async () => {
            try {
                const response = await API.get("/admin/farmers");
                setFarmers(response.data.farmers);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchFarmers();
    }, []);

    if (loading) {
        return <p className="text-center p-5">Loading farmers...</p>;
    }

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">
                Manage Farmers
            </h1>

            <div className="bg-white rounded-xl shadow overflow-x-auto">

                <table className="w-full text-left">
                    <thead className="bg-green-800 text-white">
                        <tr>
                            <th className="p-4">Name</th>
                            <th className="p-4">Email</th>
                            <th className="p-4">Contact</th>
                            <th className="p-4">Location</th>
                            <th className="p-4">Role</th>
                        </tr>
                    </thead>

                    <tbody>
                        {farmers.map((farmer) => (
                            <tr key={farmer._id} className="border-b hover:bg-gray-50">

                                <td className="p-4">{farmer.name}</td>

                                <td className="p-4">{farmer.email}</td>

                                <td className="p-4">
                                    {farmer.contact || "N/A"}
                                </td>

                                <td className="p-4">
                                    {farmer.location?.city || "N/A"},
                                    {farmer.location?.state || ""}
                                </td>

                                <td className="p-4">
                                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                                        {farmer.role}
                                    </span>
                                </td>

                            </tr>
                        ))}

                        {farmers.length === 0 && (
                            <tr>
                                <td colSpan="5" className="p-5 text-center text-gray-500">
                                    No farmers found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

            </div>
        </div>
    );
}