
import React, { useEffect, useState } from 'react'
import { API } from '../../util/api/userApi';
import { useNavigate } from 'react-router-dom';

export default function VerifyUser() {
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");

    const [message, setMessage] = useState(false);
    const [isOtp, setIsOtp] = useState(false);

    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const verifyUserEmail = async () => {
        try {
            setLoading(true);

            const response = await API.post("/user/verify-user", {
                email
            });

            console.log(response.data);
            setMessage(true);

        } catch (error) {
            console.log(error?.response?.data?.message || error.message);
        } finally {
            setLoading(false);
        }
    }

    const verifyUserOtp = async () => {
        try {
            setLoading(true);

            const response = await API.post("/user/verify-otp", {
                otp
            });

            console.log(response.data);
            setIsOtp(true);

        } catch (error) {
            console.log(error?.response?.data?.message || error.message);
        } finally {
            setLoading(false);
        }
    }

    const handleEmail = (e) => {
        e.preventDefault();

        if (!email.trim()) {
            return;
        }

        verifyUserEmail();
    }

    const handleOtp = (e) => {
        e.preventDefault();

        if (!otp.trim()) {
            return;
        }

        verifyUserOtp();
    }

    useEffect(() => {
        if (isOtp) {
            navigate("/register-User");
        }
    }, [isOtp, navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            {!message ? (
                <form
                    onSubmit={handleEmail}
                    className="bg-white p-8 rounded-xl shadow-md w-full max-w-md"
                >
                    <h1 className="text-2xl font-bold text-green-900 mb-6 text-center">
                        Verify Your Email
                    </h1>

                    <input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        type="email"
                        placeholder="Enter your email"
                        required
                        className="w-full border rounded-lg p-3 mb-5"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-green-800 text-white py-3 rounded-lg hover:bg-green-900 disabled:opacity-50"
                    >
                        {loading ? "Verifying..." : "Verify Email"}
                    </button>
                </form>
            ) : (
                <form
                    onSubmit={handleOtp}
                    className="bg-white p-8 rounded-xl shadow-md w-full max-w-md"
                >
                    <h1 className="text-2xl font-bold text-green-900 mb-6 text-center">
                        Verify Your OTP
                    </h1>

                    <input
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        placeholder="Enter your OTP"
                        required
                        className="w-full border rounded-lg p-3 mb-5"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-green-800 text-white py-3 rounded-lg hover:bg-green-900 disabled:opacity-50"
                    >
                        {loading ? "Verifying..." : "Verify OTP"}
                    </button>
                </form>
            )}

        </div>
    )
}
