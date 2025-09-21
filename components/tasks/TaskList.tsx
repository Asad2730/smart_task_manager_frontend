'use client';
import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Task } from '@/types';
import TaskItem from './TaskItem';
import TaskForm from './TaskForm';
import { CustomButton, CustomSelect } from '../ui/UIElements';
import Link from 'next/link';
import { useSubscription } from '@/hooks/useSubscription';

export default function TaskList() {
    const [showForm, setShowForm] = useState(false);
    const [filter, setFilter] = useState<'all' | 'todo' | 'in-progress' | 'completed'>('all');
    const [sortBy, setSortBy] = useState<'createdAt' | 'dueDate' | 'timeSpent'>('createdAt');
    const queryClient = useQueryClient();

    const { data: tasksData, isLoading, error } = useQuery({
        queryKey: ['tasks'],
        queryFn: async () => {
            const response = await api.get('/api/tasks');
            return response.data;
        },
    });

    const tasks = Array.isArray(tasksData) ? tasksData : tasksData?.tasks || tasksData?.data || [];

    const { data: subscription } = useSubscription();
    const isPremium = subscription?.plan === 'premium';
    const taskCount = tasks.length;
    const taskLimit = 10;

    const deleteMutation = useMutation({
        mutationFn: async (id: string) => {
            await api.delete(`/api/tasks/${id}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] });
        },
    });

    const filteredTasks = tasks.filter((task: Task) => {
        if (filter === 'all') return true;
        return task.status === filter;
    });

    const sortedTasks = filteredTasks.sort((a: Task, b: Task) => {
        if (sortBy === 'createdAt') {
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        } else if (sortBy === 'dueDate') {
            return new Date(a.dueDate || 0).getTime() - new Date(b.dueDate || 0).getTime();
        } else {
            return b.timeSpent - a.timeSpent;
        }
    });

    if (isLoading) return <div className="text-center py-8">Loading tasks...</div>;
    if (error) return <div className="text-center py-8 text-red-500">Error loading tasks</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">My Tasks</h1>
                <CustomButton
                    onClick={() => setShowForm(true)}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    label="Add Task"
                    disabled={!isPremium && taskCount >= taskLimit}
                />
            </div>

            <div className="flex space-x-4 bg-white p-2 rounded">
                <CustomSelect
                    value={filter}
                    onChange={(e) => setFilter(e.target.value as any)}
                    options={[
                        { value: 'all', label: 'All Tasks' },
                        { value: 'todo', label: 'To Do' },
                        { value: 'in-progress', label: 'In Progress' },
                        { value: 'completed', label: 'Completed' }
                    ]}
                />

                <CustomSelect
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    options={[
                        { value: 'createdAt', label: 'Sort by Created Date' },
                        { value: 'dueDate', label: 'Sort by Due Date' },
                        { value: 'timeSpent', label: 'Sort by Time Spent' }
                    ]}
                />
            </div>

            {showForm && (
                <TaskForm
                    onClose={() => setShowForm(false)}
                    onSuccess={() => {
                        setShowForm(false);
                        queryClient.invalidateQueries({ queryKey: ['tasks'] });
                    }}
                />
            )}

            <div className="space-y-4">
                {sortedTasks.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                        <span className='text-black'> No tasks found. Create your first task!</span>
                    </div>
                ) : (
                    sortedTasks.map((task: Task) => (
                        <TaskItem
                            key={task._id}
                            task={task}
                            onDelete={() => deleteMutation.mutate(task._id)}
                        />
                    ))
                )}
            </div>

            {!isPremium && (
                <div className={`p-3 rounded-lg ${taskCount >= taskLimit
                    ? 'bg-red-100 text-red-800 border border-red-200'
                    : taskCount >= taskLimit - 2
                        ? 'bg-yellow-100 text-yellow-800 border border-yellow-200'
                        : 'bg-blue-100 text-blue-800 border border-blue-200'
                    }`}>
                    <p className="font-semibold">
                        {taskCount >= taskLimit
                            ? 'Task limit reached!'
                            : `Tasks: ${taskCount}/${taskLimit}`
                        }
                    </p>
                    <p className="text-sm mt-1">
                        {taskCount >= taskLimit
                            ? 'Upgrade to premium for unlimited tasks'
                            : taskCount >= taskLimit - 2
                                ? 'You\'re approaching your task limit'
                                : 'Free plan allows up to 10 tasks'
                        }
                    </p>
                    {taskCount >= taskLimit && (
                        <Link
                            href="/subscription"
                            className="inline-block mt-2 bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600"
                        >
                            Upgrade to Premium
                        </Link>
                    )}
                </div>
            )}
        </div>
    );
}