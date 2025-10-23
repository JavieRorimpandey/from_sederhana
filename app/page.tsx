
'use client';

import React, { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation'; 

interface TipeDataForm {
    namaLengkap: string;
    email: string;
    password: string;
}

export default function HalamanRegistrasi() {
    const router = useRouter();

    const [dataForm, aturDataForm] = useState<TipeDataForm>({
        namaLengkap: '',
        email: '',
        password: '',
    });

    const [errors, aturErrors] = useState<Partial<TipeDataForm>>({});

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        aturDataForm((prevData) => ({
            ...prevData,
            [id]: value,
        }));
        if (errors[id as keyof TipeDataForm]) {
            aturErrors((prevErrors) => ({
                ...prevErrors,
                [id]: undefined,
            }));
        }
    };

 
    const validasiForm = () => {
        let currentErrors: Partial<TipeDataForm> = {};
        let isValid = true;

        if (!dataForm.namaLengkap.trim()) {
            currentErrors.namaLengkap = 'Nama wajib diisi.';
            isValid = false;
        } else if (/\d/.test(dataForm.namaLengkap)) {
            currentErrors.namaLengkap = 'Nama tidak boleh mengandung angka.';
            isValid = false;
        }

        if (!dataForm.email.trim()) {
            currentErrors.email = 'Email wajib diisi.';
            isValid = false;
        } else if (!dataForm.email.includes('@')) {
            currentErrors.email = 'Alamat email harus mengandung "@".';
            isValid = false;
        }

        const regexPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;
        if (!dataForm.password.trim()) {
            currentErrors.password = 'Password wajib diisi.';
            isValid = false;
        } else if (!regexPassword.test(dataForm.password)) {
            currentErrors.password = 'Password harus kombinasi huruf besar, kecil, angka, dan simbol (min. 8 karakter).';
            isValid = false;
        }

        aturErrors(currentErrors);
        return isValid;
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (validasiForm()) {
            console.log('Form valid! Data yang dikirim:', dataForm);
          
            localStorage.setItem('registrationData', JSON.stringify(dataForm));

            router.push('/hasil'); 
        } else {
            console.log('Form tidak valid. Mohon periksa kembali input Anda.');
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 font-sans">
            <div className="bg-white rounded-2xl shadow-xl p-10 w-full max-w-md text-center">
                <h1 className="text-purple-700 text-3xl font-bold mb-8">Form Registrasi</h1>
                <form onSubmit={handleSubmit} className="flex flex-col space-y-5" noValidate>
                    <div>
                        <label htmlFor="namaLengkap" className="block text-left text-base text-gray-800 font-semibold mb-2">Nama Lengkap</label>
                        <input
                            type="text"
                            id="namaLengkap"
                            placeholder="Masukkan nama lengkap"
                            value={dataForm.namaLengkap}
                            onChange={handleInputChange}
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
                            onChange={handleInputChange}
                            className={`w-full p-3 border rounded-lg text-base focus:outline-none transition-colors ${errors.email ? 'border-red-500 focus:border-red-600' : 'border-gray-300 focus:border-purple-500'}`}
                        />
                        {errors.email && <p className="text-red-500 text-sm mt-1 text-left">{errors.email}</p>}
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-left text-base text-gray-800 font-semibold mb-2">Password</label>
                        <input
                            type="password"
                            id="password"
                            placeholder="Masukkan password"
                            value={dataForm.password}
                            onChange={handleInputChange}
                            className={`w-full p-3 border rounded-lg text-base focus:outline-none transition-colors ${errors.password ? 'border-red-500 focus:border-red-600' : 'border-gray-300 focus:border-purple-500'}`}
                        />
                        {errors.password && <p className="text-red-500 text-sm mt-1 text-left">{errors.password}</p>}
                    </div>

                    <button
                        type="submit"
                        className="mt-6 w-full py-3 px-6 rounded-lg text-white text-lg font-bold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 cursor-pointer"
                    >
                        Daftar Sekarang
                    </button>
                </form>
            </div>
        </div>
    );
}