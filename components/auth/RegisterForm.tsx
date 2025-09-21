'use client';
import { useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useState } from "react";
import { CustomButton, CustomInput } from "../ui/UIElements";
import toast from "react-hot-toast";
import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";


export default function RegisterForm() {
    const [form, setForm] = useState({
        email: '',
        password: '',
        confirmPassword: '',
    });

    const registerMutation = useMutation({
        mutationFn: async (userData: { email: string; password: string }) => {
            const response = await api.post('/api/auth/register', userData);
            return response.data;
        },
        onSuccess: (data) => {
            const { success } = data;
            if (success) {
                toast.success('User Registered Successfully');
                router.push('/login');
            }
        },
        onError: (error: any) => {
            toast.error(error ?? 'Registration failed');
        }
    });

    const router = useRouter();

    const handleOnChange = (key: 'email' | 'password' | 'confirmPassword', e: ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [key]: e.target.value });
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (form.password !== form.confirmPassword) {
            toast.error('Passwords did not macth!')
            return;
        }

        registerMutation.mutate({ email: form.email, password: form.password })
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {registerMutation.isError && <div className="text-red-500">Registration failed</div>}
            <CustomInput
                label={'Email'}
                type="email"
                onChange={(e) => handleOnChange('email', e)}
                value={form.email}
                required={true}
            />

            <CustomInput
                label={'Password'}
                type="password"
                onChange={(e) => handleOnChange('password', e)}
                value={form.password}
                required={true}
            />

            <CustomInput
                label={'Confirm Password'}
                type="password"
                onChange={(e) => handleOnChange('confirmPassword', e)}
                value={form.confirmPassword}
                required={true}
            />

            <CustomButton
                type="submit"
                disabled={registerMutation.isPending}
                className="w-full bg-blue-500 text-white p-2 rounded disabled:opacity-50"
                label={registerMutation.isPending ? 'Registering...' : 'Register'}
            />
        </form>
    );
}