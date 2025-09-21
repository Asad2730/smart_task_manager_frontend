'use client';

import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { CustomButton, CustomInput, CustomSelect, CustomTextArea } from '../ui/UIElements';

interface TaskFormProps {
    onClose: () => void;
    onSuccess: () => void;
}

export default function TaskForm({ onClose, onSuccess }: TaskFormProps) {
    const [form, setForm] = useState({
        title: '',
        description: '',
        dueDate: '',
        status: 'todo' as const,
    });

    const queryClient = useQueryClient();

    const createTaskMutation = useMutation({
        mutationFn: async (taskData: any) => {
            const response = await api.post('/api/tasks', taskData);
            return response.data;
        },
        onSuccess: () => {
            onSuccess();
            queryClient.invalidateQueries({ queryKey: ['tasks'] });
        },
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        createTaskMutation.mutate(form);
    };

    const handleChange = (field: string, value: string) => {
        setForm(prev => ({ ...prev, [field]: value }));
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg w-96">
                <h2 className="text-xl font-bold mb-4 text-black">Create New Task</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <CustomInput
                        label="Title"
                        value={form.title}
                        onChange={(e) => handleChange('title', e.target.value)}
                        required
                    />
                    <CustomTextArea
                        label='Description'
                        value={form.description}
                        onChange={(e) => handleChange('description', e.target.value)}
                        rows={3}
                    />

                    <CustomInput
                        label="Due Date"
                        type="date"
                        value={form.dueDate}
                        onChange={(e) => handleChange('dueDate', e.target.value)}
                    />



                    <CustomSelect
                        label='Status'
                        value={form.status}
                        onChange={(e) => handleChange('status', e.target.value)}
                        options={[
                            { value: 'todo', label: 'To Do' },
                            { value: 'in-progress', label: 'In Progress' },
                            { value: 'completed', label: 'Completed' }
                        ]}

                    />

                    <div className="flex space-x-2 justify-end">
                        <CustomButton
                            type="button"
                            onClick={onClose}
                            className="bg-gray-500 text-white px-4 py-2 rounded"
                            label="Cancel"
                        />
                        <CustomButton
                            type="submit"
                            disabled={createTaskMutation.isPending}
                            className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
                            label={createTaskMutation.isPending ? 'Creating...' : 'Create Task'}
                        />
                    </div>
                </form>
            </div>
        </div>
    );
}