import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { aspirationapi, categoryapi } from "../API/api";

export default function Dashboard() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));
    const isAdmin = user?.role === "admin";

    const [activeTab, setActiveTab] = useState(isAdmin ? "all" : "my");
    const [aspiration, setAspiration] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);

    const [showCreateForm, setShowCreateForm] = useState(false);
    const [formData, setFormData] = useState({
        categories_id: "",
        lokasi: "",
        keterangan: "",
    });

    const [showUpdateModal, setShowUpdatemodal] = useState(false);
    const [selectedAspiration, setSelectedAspiration] = useState(null);
    const [updateForm, setUpdateForm] = useState({
        status: '',
        feedback: ''
    })

    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
    const [aspirationDelete, setAspirationDelete] = useState(null)
    const [deleting, setDeleting] = useState(false)

    const LoadCategories = useCallback(async () => {
        try {
            const response = await categoryapi.getAll();
            setCategories(response.data.data);
        } catch (error) {
            console.log("Error loading categories", error);
        }
    }, []);

    const LoadAspiration = useCallback(async () => {
        setLoading(true);
        try {
            let response;

            if (isAdmin && activeTab === "all") {
                response = await aspirationapi.getAll();
            } else if (!isAdmin && activeTab === "my") {
                response = await aspirationapi.getMy();
            }

            if (response) {
                setAspiration(response.data.data);
            }
        } catch (error) {
            console.log("Error loading aspiration", error);
        } finally {
            setLoading(false);
        }
    }, [isAdmin, activeTab]);

    useEffect(() => {
        LoadCategories();
        LoadAspiration();
    }, [LoadAspiration, LoadCategories]);

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };

    const handleCreateAspiration = async (e) => {
        e.preventDefault();
        try {
            await aspirationapi.create(formData);
            alert("aspiration successfully created");
            setShowCreateForm(false);
            setFormData({ categories_id: "", lokasi: "", keterangan: "" });
            LoadAspiration();
        } catch (error) {
            alert("failed creating aspiration");
            console.error(error.response?.data || error);
        }
    };

    const getStatusBadge = (status) => {
        const colors = {
            menunggu: "bg-yellow-300 ",
            proses: "bg-blue-300",
            selesai: "bg-green-300",
        };
        return colors[status] || "bg-gray-300";
    };

    const handleOpenUpdateModal = (aspiration) => {
        setSelectedAspiration(aspiration)
        setUpdateForm({
            status: aspiration.status,
            feedback: aspiration.feedback || ''
        })
        setShowUpdatemodal(true)
    }

    const handleUpdateStatus = async (e) => {
        e.preventDefault();

        if (!updateForm.status) {
            alert('status harus dipilih')
            return;
        }

        try {
            await aspirationapi.updateStatus(selectedAspiration.id, updateForm)
            alert('status berhasil diupdate')
            setShowUpdatemodal(false)
            setSelectedAspiration(null)
            setUpdateForm({ status: '', feedback: '' })
            LoadAspiration()
        } catch (error) {
            alert('gagal update status : ' + (error.response?.data?.message || 'terjadi kesalahan'))
        }
    }

    const handleOpenDeleteModal = (aspiration) => {
        setAspirationDelete(aspiration)
        setShowDeleteConfirm(true)
    }

    const handleDeleteAspiration = async () => {
        if (!aspirationDelete) return;

        setDeleting(true)
        try {
            await aspirationapi.delete(aspirationDelete.id);
            alert('Aspirasi berhasil dihapus');
            setShowDeleteConfirm(false);
            setAspirationDelete(null);
            LoadAspiration();
        } catch (error) {
            alert('Gagal menghapus aspirasi' + (error.response?.data?.message || 'terjadi kesalahan'))
        } finally {
            setDeleting(false)
        }
    }

    return (
        <div className="min-h-screen">
            <nav>
                <div className="min-w-screen relative">
                    <button
                        onClick={handleLogout}
                        className="absolute right-4 top-4 bg-red-500 text-white px-2 rounded cursor-pointer"
                    >
                        Logout
                    </button>
                </div>
                <h1 className="text-gray-800 text-xl font-bold pl-4 pt-4">
                    {isAdmin ? "DashboardAdmin" : "Dashboard Siswa"}
                </h1>
                <p className="text-gray-600 pl-4">
                    Selamat Datang, {""}
                    <span className="font-bold text-gray-800">
                        {user?.name} {""}
                    </span>
                    {!isAdmin && user?.kelas && (
                        <span className="font-bold text-gray-500">
                            {user.kelas}
                        </span>
                    )}
                </p>
            </nav>

            <div className="max-w-7xl mx-auto">
                <div className="flex gap-2 pl-4 pt-10">
                    {isAdmin ? (
                        <>
                            <button
                                onClick={() => setActiveTab("all")}
                                className={`rounded px-3 transition ${activeTab === "all" ? "bg-blue-500 text-white" : "bg-white text-gray-700 border"}`}
                            >
                                Semua Aspirasi
                            </button>

                            <button
                                onClick={() => setActiveTab("categories")}
                                className={`rounded px-3 transition ${activeTab === "categories" ? "bg-blue-500 text-white" : "bg-white text-gray-700 border"}`}
                            >
                                Kelola Kategori
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                onClick={() => setActiveTab("my")}
                                className={`rounded px-3 transition ${activeTab === "my" ? "bg-blue-500 text-white" : "bg-white text-grey-700"}`}
                            >
                                My Aspirasi
                            </button>

                            <button
                                className="bg-green-500 text-white rounded px-3"
                                onClick={() => setShowCreateForm(true)}
                            >
                                Buat Aspirasi
                            </button>
                        </>
                    )}
                </div>

                <div className="rounded-lg shadow my-5">
                    {isAdmin && activeTab === "all" && (
                        <>
                            {loading ? (
                                <>
                                    <div className="text-center">
                                        <p className="text-gray-500 mt-5">
                                            Memproses....
                                        </p>
                                    </div>
                                </>
                            ) : aspiration.length === 0 ? (
                                <>
                                    <div className="text-center py-10">
                                        <p className="text-gray-500">
                                            Belum ada Aspirasi
                                        </p>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="space-y-4">
                                        {aspiration.map((item) => (
                                            <div
                                                className="border rounded-lg hover:shadow-md transition px-4 p-2"
                                                key={item.id}
                                            >
                                                <div className="mb-5">
                                                    <h1>
                                                        {
                                                            item.category
                                                                ?.ket_kategori
                                                        }
                                                    </h1>
                                                    <p>
                                                        Oleh : {item.user?.name}
                                                        &rarr; {item.lokasi}
                                                    </p>
                                                    <p className="text-sm text-gray-700 mb-2">
                                                        {item.keterangan}
                                                    </p>
                                                    {item.feedback && (
                                                        <div className="mt-3 p-3 bg-blue-50 rounded">
                                                            <p className="text-xs font-medium text-blue-800">
                                                                Feedback:
                                                            </p>
                                                            <p className="text-sm text-blue-700">
                                                                {item.feedback}
                                                            </p>
                                                        </div>
                                                    )}
                                                </div>
                                                <span
                                                    className={`py-1 rounded font-medium px-3 transition ${getStatusBadge(item.status)}`}
                                                >
                                                    {item.status}
                                                </span>{" "}
                                                <br />
                                                <button onClick={() => handleOpenUpdateModal(item)} className="mt-4 py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-400 transition">
                                                    Update status
                                                </button>
                                                <button
                                                    onClick={() => handleOpenDeleteModal(item)}
                                                    className="bg-red-500 text-white mx-4 py-2 px-4 rounded-lg hover:bg-red-600 transition font-medium text-sm"
                                                >
                                                    🗑️ Hapus
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}
                        </>
                    )}

                    {isAdmin && activeTab === "categories" && (
                        <>
                            <h2>Kelola Kategori</h2>
                            <div className="grid grid-cols-2 gap-4">
                                {categories.map((cat) => (
                                    <div
                                        key={cat.id}
                                        className="border py-2 px-3 rounded-lg"
                                    >
                                        <p className="font-medium">
                                            {cat.ket_kategori}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}

                    {showCreateForm && (
                        <>
                            <div className="fixed inset-0 bg-black flex items-center justify-center p-4 z-50">
                                <div className="bg-white shadow-lg rounded-lg px-5 py-2">
                                    <h2 className="font-bold text-xl mb-12 text-center">Buat Aspirasi baru</h2>

                                    <form onSubmit={handleCreateAspiration} className="space-y-4">
                                        <div className="">
                                            <label className="block text-md font-medium mb-2">Kategori</label>
                                            <select className="w-full focus:ring-blue-500 focus:ring-2 rounded-lg py-2 px-4 border outline-none mb-4" value={formData.categories_id} onChange={(e) => setFormData({ ...formData, categories_id: e.target.value })} required>
                                                <option value="" disabled>pilih kategori</option>
                                                {categories.map((cat) => (
                                                    <option key={cat.id} value={cat.id}>{cat.ket_kategori}</option>
                                                ))}
                                            </select>

                                            <label className="block text-md font-medium mb-2">Lokasi</label>
                                            <input onChange={(e) => setFormData({ ...formData, lokasi: e.target.value })} type="text" placeholder="Contoh : XI RPL 1" className="w-full focus:ring-blue-500 focus:ring-2 rounded-lg py-2 px-4 border outline-none mb-4" />
                                            <label className="block text-md font-medium mb-2">keterangan</label>
                                            <textarea onChange={(e) => setFormData({ ...formData, keterangan: e.target.value })} type="text" placeholder="Masukkan keterangan secara detail" className="w-full focus:ring-blue-500 focus:ring-2 rounded-lg py-2 px-4 border outline-none mb-4" />

                                            <button onClick={handleCreateAspiration} className="mt-4 py-2 px-3 bg-blue-500 text-white rounded-lg hover:bg-blue-400 transition w-full">Submit</button>
                                            <button onClick={() => setShowCreateForm(false)} className="mt-4 py-2 px-3 bg-red-500 text-white rounded-lg hover:bg-red-400 transition w-full">Batal</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </>
                    )}

                    {!isAdmin && activeTab === "my" && (
                        <>
                            {loading ? (
                                <>
                                    <div className="text-center">
                                        <p className="text-gray-500 mt-5">
                                            Memproses....
                                        </p>
                                    </div>
                                </>
                            ) : aspiration.length === 0 ? (
                                <>
                                    <div className="text-center py-10">
                                        <p className="text-gray-500">
                                            Belum ada Aspirasi
                                        </p>
                                        <button className="hover:underline" onClick={() => setShowCreateForm(true)}>buat aspirasi pertama anda</button>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="space-y-4">
                                        {aspiration.map((item) => (
                                            <div
                                                className="border rounded-lg hover:shadow-md transition px-4 p-2"
                                                key={item.id}
                                            >
                                                <div className="mb-5">
                                                    <h1>
                                                        {
                                                            item.category
                                                                ?.ket_kategori
                                                        }
                                                    </h1>
                                                    <p>
                                                        Oleh : {item.user?.name}{" "}
                                                        &rarr; {item.lokasi}
                                                    </p>
                                                    <p className="text-sm text-gray-700 mb-2">
                                                        {item.keterangan}
                                                    </p>
                                                    {item.feedback && (
                                                        <div className="mt-3 p-3 bg-blue-50 rounded">
                                                            <p className="text-xs font-medium text-blue-800">
                                                                Feedback:
                                                            </p>
                                                            <p className="text-sm text-blue-700">
                                                                {item.feedback}
                                                            </p>
                                                        </div>
                                                    )}
                                                </div>
                                                <span
                                                    className={`py-1 rounded font-medium px-3 transition ${getStatusBadge(item.status)}`}
                                                >
                                                    {item.status}
                                                </span>{" "}
                                                <button
                                                    onClick={() => handleOpenDeleteModal(item)}
                                                    className="bg-red-500 text-white mx-4 py-2 px-4 rounded-lg hover:bg-red-600 transition font-medium text-sm"
                                                >
                                                    🗑️ Hapus
                                                </button>
                                                <br />
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}
                        </>
                    )}

                    {showUpdateModal && selectedAspiration && (
                        <div className="fixed inset-0 bg-black flex items-center justify-center p-4 z-50">
                            <div className="bg-white shadow-lg rounded-lg px-5 py-2">
                                <h2 className="font-bold text-xl mb-12 text-center">Buat Aspirasi baru</h2>

                                <form onSubmit={handleUpdateStatus} className="space-y-4">
                                    <div className="block text-sm font-medium text-gray-600 mb-2">
                                        <label className="block text-md font-medium mb-2">Status</label>
                                        <select value={updateForm.status} onChange={(e) => setUpdateForm({ ...updateForm, status: e.target.value })} required className="w-full focus:ring-blue-500 focus:ring-2 rounded-lg py-2 px-4 border outline-none mb-4">
                                            <option value="" disabled>Pilih Status</option>
                                            <option value="proses" >Proses</option>
                                            <option value="menunggu" >menunggu</option>
                                            <option value="selesai" >selesai</option>
                                        </select>
                                    </div>
                                    <div className="block text-sm font-medium text-gray-600 mb-2">
                                        <label className="block text-md font-medium mb-2">Feedback</label>
                                        <textarea value={updateForm.feedback} onChange={(e) => setUpdateForm({ ...updateForm, feedback: e.target.value })} rows="4" className="w-full focus:ring-blue-500 focus:ring-2 rounded-lg py-2 px-4 border outline-none mb-4"/>
                                    </div>

                                    <button className="mt-4 py-2 px-3 bg-blue-500 text-white rounded-lg hover:bg-blue-400 transition w-full" type="submit">simpan update</button>
                                    <button onClick={() => { setShowUpdatemodal(false); setSelectedAspiration(null) }} className="mt-4 py-2 px-3 bg-red-500 text-white rounded-lg hover:bg-red-400 transition w-full">Batal</button>
                                </form>
                            </div>
                        </div>
                    )}

                    {showDeleteConfirm && aspirationDelete && (
                        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
                                <div className="text-center mb-6">
                                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </div>
                                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Hapus Aspirasi?</h2>
                                    <p className="text-gray-600 mb-4">
                                        Apakah Anda yakin ingin menghapus aspirasi ini? Tindakan ini tidak dapat dibatalkan.
                                    </p>
                                </div>

                                <div className="bg-red-50 p-4 rounded-lg mb-6 border border-red-200">
                                    <p className="text-sm text-gray-700 font-medium mb-1">
                                        📍 {aspirationDelete.lokasi}
                                    </p>
                                    <p className="text-sm text-gray-600">
                                        👤 {aspirationDelete.user?.name}
                                    </p>
                                    <p className="text-xs text-gray-500 mt-1">
                                        {aspirationDelete.keterangan}
                                    </p>
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        onClick={handleDeleteAspiration}
                                        disabled={deleting}
                                        className="flex-1 bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {deleting ? 'Menghapus...' : '🗑️ Ya, Hapus'}
                                    </button>
                                    <button
                                        onClick={() => {
                                            setShowDeleteConfirm(false);
                                            setAspirationDelete(null);
                                        }}
                                        disabled={deleting}
                                        className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition font-medium"
                                    >
                                        ❌ Batal
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}


                </div>
            </div>
        </div>
    );
}
