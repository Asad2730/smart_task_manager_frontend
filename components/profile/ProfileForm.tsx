'use client';

import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
import { CustomButton, CustomInput } from '../ui/UIElements';

export default function ProfileForm() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [message, setMessage] = useState('');

  const { data: profile, isLoading } = useQuery({
    queryKey: ['profile'],
    queryFn: async () => {
      const response = await api.get('/api/profile');
      return response.data;
    },
    select: (data) => ({
      name: data.user.name || '',
      email: data.user.email || ''
    })
  });

  const updateProfileMutation = useMutation({
    mutationFn: async (profileData: { name: string; email: string }) => {
      const response = await api.put('/api/profile', profileData);
      return response.data;
    },

    onSuccess: () => {
      setMessage('Profile updated successfully!');
      queryClient.invalidateQueries({ queryKey: ['profile'] });

    },
    onError: (error: any) => {
      setMessage(error ?? 'Failed to update profile');
    },
  });

  const updatePasswordMutation = useMutation({
    mutationFn: async (passwordData: {
      currentPassword: string;
      newPassword: string;
    }) => {
      const response = await api.put('/api/profile/password', passwordData);
      return response.data;
    },
    onSuccess: () => {
      setMessage('Password updated successfully!');
      setPasswordForm({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
    },
    onError: (error: any) => {
      setMessage(error ?? 'Failed to update password');
    },
  });

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfileMutation.mutate(form);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setMessage('New passwords do not match');
      return;
    }
    updatePasswordMutation.mutate({
      currentPassword: passwordForm.currentPassword,
      newPassword: passwordForm.newPassword,
    });
  };

  if (isLoading) return <div className="text-center py-8">Loading profile...</div>;

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Profile Settings</h1>

      {message && (
        <div className={`p-3 rounded ${message.includes('success') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
          {message}
        </div>
      )}


      <form onSubmit={handleProfileSubmit} className="space-y-4  bg-white p-2 w-auto rounded">
        <h2 className="text-xl font-semibold text-black">Personal Information</h2>

        <CustomInput
          label="Name"
          value={profile?.name || ''}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <CustomInput
          label="Email"
          type="email"
          value={profile?.email || ''}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <CustomButton
          type="submit"
          disabled={updateProfileMutation.isPending}
          className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
          label={updateProfileMutation.isPending ? 'Updating...' : 'Update Profile'}
        />
      </form>


      <form onSubmit={handlePasswordSubmit} className="space-y-4  bg-white p-2 w-auto rounded">
        <h2 className="text-xl font-semibold text-black">Change Password</h2>

        <CustomInput
          label="Current Password"
          type="password"
          value={passwordForm.currentPassword}
          onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
          required
        />

        <CustomInput
          label="New Password"
          type="password"
          value={passwordForm.newPassword}
          onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
          required
        />

        <CustomInput
          label="Confirm New Password"
          type="password"
          value={passwordForm.confirmPassword}
          onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
          required
        />

        <CustomButton
          type="submit"
          disabled={updatePasswordMutation.isPending}
          className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
          label={updatePasswordMutation.isPending ? 'Updating...' : 'Change Password'}
        />
      </form>
    </div>
  );
}