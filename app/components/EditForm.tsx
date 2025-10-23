
'use client';

import React, { FormEvent } from 'react';

interface TipeDataForm {
    namaLengkap: string;
    email: string;
    password: string;
}

interface EditFormProps {
    dataForm: TipeDataForm;
    errors: Partial<TipeDataForm>;
    onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onSave: (e: FormEvent) => void;
    onCancel: () => void;
}

export default function EditForm({ dataForm, errors, onInputChange, onSave, onCancel }: EditFormProps) {
    return (
        <>
            <h1 className="text-purple-700 text-3xl font-bold mb-8">Form Edit Data</h1>
            <form onSubmit={onSave} className="flex flex-col space-y-5" noValidate>
                <div>
                    <label htmlFor="namaLengkap" className="block text-left text-base text-gray-800 font-semibold mb-2">Nama Lengkap</label>
                    <input
                        type="text"
                        id="namaLengkap"
                        placeholder="Masukkan nama lengkap"
                        value={dataForm.namaLengkap}
                        onChange={onInputChange}
                        className={`w-full p-3 border rounded-lg text-base focus:outline-none transition-colors ${errors.namaLengkap ? 'border-red-500 focus:border-red-600' : 'border-gray-300 focus:border-purple-500'}`}
                    />
                    {errors.namaLengkap && <p className="text-red-500 text-sm mt-1 text-left">{errors.namaLengkap}</p>}
                </div>

                <div>
                    <label htmlFor="email" className="block text-left text-base text-gray-800 font-semibold mb-2">Email</label>
                    <input
                        type="email"
                        id="email"
                        placeholder="Masukkan email aktif"
                        value={dataForm.email}
                        onChange={onInputChange}
                        className={`w-full p-3 border rounded-lg text-base focus:outline-none transition-colors ${errors.email ? 'border-red-500 focus:border-red-600' : 'border-gray-300 focus:border-purple-500'}`}
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1 text-left">{errors.email}</p>}
                </div>

                <div>
                    <label htmlFor="password" className="block text-left text-base text-gray-800 font-semibold mb-2">Password</label>
                    <input
                        type="password"
                        id="password"
                        placeholder="Masukkan password baru jika ingin mengubah"
                        value={dataForm.password}
                        onChange={onInputChange}
                        className={`w-full p-3 border rounded-lg text-base focus:outline-none transition-colors ${errors.password ? 'border-red-500 focus:border-red-600' : 'border-gray-300 focus:border-purple-500'}`}
                    />
                    {errors.password && <p className="text-red-500 text-sm mt-1 text-left">{errors.password}</p>}
                </div>

                <button
                    type="submit"
                    className="mt-6 w-full py-3 px-6 rounded-lg text-white text-lg font-bold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 cursor-pointer"
                >
                    Simpan Perubahan
                </button>
                <button
                    type="button"
                    onClick={onCancel}
                    className="mt-4 w-full py-3 px-6 rounded-lg text-lg font-bold bg-gray-200 text-gray-800 hover:bg-gray-300 transition-all duration-300 cursor-pointer"
                >
                    Batal
                </button>
            </form>
        </>
    );
}