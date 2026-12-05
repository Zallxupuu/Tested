import { api } from "../API/api";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

export default function Register() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "siswa",
        nisn: "",
        kelas: "",
    });
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (formData.password.length < 6) {
            setError("password minimal 6 karakter");
            return;
        }

        setLoading(true);

        try {
            await api.post("/register", formData);
            alert("berhasil lregister, lanjutkan login");
            navigate("/login");
        } catch (err) {
            setError(err.response?.data?.message || "gagal register coba lagi");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-w-screen flex justify-center items-center">
            <div className="bg-white shadow-lg rounded-lg px-5 py-2 border">
                <h2 className="mb-12 text-center text-xl font-bold">REGISTER</h2>

                {error && <div className="text-red-700">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <label className="block text-md font-medium mb-2">
                        Nama
                    </label>
                    <input
                        type="text"
                        className="w-full focus:ring-blue-500 focus:ring-2 rounded-lg py-2 px-4 border outline-none mb-4"
                        placeholder="Masukkan Nama"
                        value={formData.name}
                        onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                        }
                    />
                    <label className="block text-md font-medium mb-2">
                        Email
                    </label>
                    <input
                        type="email"
                        className="w-full focus:ring-blue-500 focus:ring-2 rounded-lg py-2 px-4 border outline-none mb-4"
                        placeholder="Masukkan Email"
                        value={formData.email}
                        onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                        }
                    />

                    <label className="block text-md font-medium mb-2">
                        Role
                    </label>
                    <select
                        value={formData.role}
                        onChange={(e) =>
                            setFormData({ ...formData, role: e.target.value })
                        }
                        className="w-full focus:ring-blue-500 focus:ring-2 rounded-lg py-2 px-4 border outline-none mb-4"
                    >
                        <option value="siswa">Siswa</option>
                        <option value="admin">Admin</option>
                    </select>

                    {formData.role === "siswa" && (
                        <>
                            <label className="block text-md font-medium mb-2">
                                NISN
                            </label>
                            <input
                                type="text"
                                className="w-full focus:ring-blue-500 focus:ring-2 rounded-lg py-2 px-4 border outline-none mb-4"
                                placeholder="Masukkan NISN"
                                value={formData.nisn}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        nisn: e.target.value,
                                    })
                                }
                            />
                            <label className="block text-md font-medium mb-2">
                                Kelas
                            </label>
                            <input
                                type="text"
                                className="w-full focus:ring-blue-500 focus:ring-2 rounded-lg py-2 px-4 border outline-none mb-4"
                                placeholder="Contoh : XI RPL 1"
                                value={formData.kelas}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        kelas: e.target.value,
                                    })
                                }
                            />
                        </>
                    )}

                    <label className="block text-md font-medium mb-2">
                        Password
                    </label>
                    <input
                        type="password"
                        className="w-full focus:ring-blue-500 focus:ring-2 rounded-lg py-2 px-4 border outline-none mb-4"
                        placeholder="Masukkan Password"
                        value={formData.password}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                password: e.target.value,
                            })
                        }
                    />

                    <button
                        className="mt-4 py-2 px-3 bg-blue-500 text-white rounded-lg hover:bg-blue-400 transition w-full mb-4"
                        disabled={loading}
                    >
                        {loading ? "Memproses.." : "Register"}
                    </button>
                    <p>
                        Sudah pernah login?{" "}
                        <Link to={"/login"}>Login sekarang</Link>
                    </p>
                </form>
            </div>
        </div>
    );
}
