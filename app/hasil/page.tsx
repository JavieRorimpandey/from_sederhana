
'use client';

import React, { useState, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/navigation'; 
import ResultDisplay from '../components/ResultDisplay'; 
import EditForm from '../components/EditForm'; 

interface TipeDataForm {
    namaLengkap: string;
    email: string;
    password: string;
}

export default function HalamanHasil() {
    const router = useRouter();
    const [dataForm, aturDataForm] = useState<TipeDataForm | null>(null);
    const [errors, aturErrors] = useState<Partial<TipeDataForm>>({});
    const [tampilanSekarang, aturTampilanSekarang] = useState<'hasil' | 'edit'>('hasil');

    useEffect(() => {
        if (typeof window !== 'undefined') { 
            const savedData = localStorage.getItem('registrationData');
            if (savedData) {
                aturDataForm(JSON.parse(savedData));
            } else {
                router.push('/');
            }
        }
    }, [router]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        if (dataForm) {
            aturDataForm((prevData) => ({
                ...(prevData as TipeDataForm),
                [id]: value,
            }));
            if (errors[id as keyof TipeDataForm]) {
                aturErrors((prevErrors) => ({
                    ...prevErrors,
                    [id]: undefined,
                }));
            }
        }
    };

    const validasiForm = () => {
        let currentErrors: Partial<TipeDataForm> = {};
        let isValid = true;

        if (!dataForm) return false; 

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

    const handleSimpanPerubahan = (e: FormEvent) => {
        e.preventDefault();
        if (validasiForm() && dataForm) { 
            console.log('Perubahan disimpan! Data yang diperbarui:', dataForm);
            localStorage.setItem('registrationData', JSON.stringify(dataForm)); 
            aturTampilanSekarang('hasil'); 
            aturErrors({});
        } else {
            console.log('Form edit tidak valid. Mohon periksa kembali input Anda.');
        }
    };

 
    const handleKembaliKeFormAwal = () => {
        localStorage.removeItem('registrationData'); 
        router.push('/'); 
    };

  
    const handleEditData = () => {
        aturTampilanSekarang('edit');
        aturErrors({}); 
    };

  
    const handleBatalEdit = () => {
       
        const savedData = localStorage.getItem('registrationData');
        if (savedData) {
            aturDataForm(JSON.parse(savedData));
        }
        aturTampilanSekarang('hasil');
        aturErrors({}); 
    };

    if (!dataForm) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 font-sans">
                <div className="bg-white rounded-2xl shadow-xl p-10 w-full max-w-md text-center">
                    <p>Memuat data atau tidak ada data...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 font-sans">
            <div className="bg-white rounded-2xl shadow-xl p-10 w-full max-w-md text-center">
                {tampilanSekarang === 'hasil' ? (
                    <ResultDisplay
                        dataForm={dataForm}
                        onEditData={handleEditData}
                        onResetForm={handleKembaliKeFormAwal}
                    />
                ) : (
                    <EditForm
                        dataForm={dataForm}
                        errors={errors}
                        onInputChange={handleInputChange}
                        onSave={handleSimpanPerubahan}
                        onCancel={handleBatalEdit}
                    />
                )}
            </div>
        </div>
    );
}