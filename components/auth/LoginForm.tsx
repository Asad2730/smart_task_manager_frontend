'use client';
import { useAuth } from "@/hooks/useAuth"
import { useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useState } from "react"
import { CustomButton, CustomInput } from "../ui/UIElements";
import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import toast from "react-hot-toast";

export default function LoginForm() {
  const [form, setForm] = useState({
    email: '',
    password: '',
  })

  const router = useRouter()
  const { login } = useAuth();

  const loginMutation = useMutation({
    mutationFn: async (credentials: { email: string; password: string }) => {
      const { data } = await api.post('/api/auth/login', credentials);
      const { token, success } = data;
      if (success) {
        localStorage.setItem('authToken', token)
        const request = await api.get('/api/profile')
        const user = request.data.user
        return { token, user }
      }

    },
    onSuccess: (data) => {
      if (!data) return
      const { token, user } = data
      login(token, user);
      router.push('/tasks');
    },
    onError: (error: any) => {
      toast.error(error ?? 'Login failed');
    }
  });


  const handleOnChnage = (key: 'email' | 'password', e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [key]: e.target.value })
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    loginMutation.mutate({ email: form.email, password: form.password })
  }


  return (
    <form onSubmit={handleSubmit} className="space-y-4">
     {loginMutation.isError && <div className="text-red-500">Login failed</div>}
      <CustomInput
        label={'Email'}
        type="email"
        onChange={(e) => handleOnChnage('email', e)}
        value={form.email}
        required={true}
      />

      <CustomInput
        label={'Password'}
        type="password"
        onChange={(e) => handleOnChnage('password', e)}
        value={form.password}
        required={true}
      />
      <CustomButton type="submit" disabled={loginMutation.isPending}
        className="w-full bg-blue-500 text-white p-2 rounded disabled:opacity-50"
        label={loginMutation.isPending ? 'Logging in...' : 'Login'}
      />

    </form>)
} 