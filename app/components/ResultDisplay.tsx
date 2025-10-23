
'use client';

import React from 'react';

interface TipeDataForm {
    namaLengkap: string;
    email: string;
    password: string;
}

interface ResultDisplayProps {
    dataForm: TipeDataForm;
    onEditData: () => void;
    onResetForm: () => void;
}

export default function ResultDisplay({ dataForm, onEditData, onResetForm }: ResultDisplayProps) {
    return (
        <>
            <h1 className="text-purple-700 text-3xl font-bold mb-8">Hasil Registrasi</h1>
            <div className="text-left space-y-4">
                <div>
                    <p className="text-gray-600 font-semibold">Nama Lengkap</p>
                    <p className="text-gray-900 text-lg">{dataForm.namaLengkap}</p>
                </div>
                <div>
                    <p className="text-gray-600 font-semibold">Email</p>
                    <p className="text-gray-900 text-lg">{dataForm.email}</p>
                </div>
                <div>
                    <p className="text-gray-600 font-semibold">Password</p>
                    {/* Pertimbangkan untuk tidak menampilkan password secara langsung untuk alasan keamanan */}
                    <p className="text-gray-900 text-lg">********</p>
                </div>
            </div>
            <button
                onClick={onEditData}
                className="mt-8 w-full py-3 px-6 rounded-lg text-white text-lg font-bold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 cursor-pointer"
            >
                Edit Data
            </button>
            <button
                onClick={onResetForm}
                className="mt-4 w-full py-3 px-6 rounded-lg text-lg font-bold bg-gray-200 text-gray-800 hover:bg-gray-300 transition-all duration-300 cursor-pointer"
            >
                Kembali ke Form Awal
            </button>
        </>
    );
}