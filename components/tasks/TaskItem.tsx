'use client';
import { Task } from '@/types';
import { CustomButton, CustomSelect } from '../ui/UIElements';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';

interface TaskItemProps {
    task: Task;
    onDelete: () => void;
}

export default function TaskItem({ task, onDelete }: TaskItemProps) {
    const queryClient = useQueryClient();

    const updateStatusMutation = useMutation({
        mutationFn: async (newStatus: Task['status']) => {
            const response = await api.put(`/api/tasks/${task._id}`, {
                ...task,
                status: newStatus
            });
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] });
        },
    });

    const logTimeMutation = useMutation({
        mutationFn: async (minutes: number) => {
            console.log('time')
            const response = await api.post(`/api/tasks/${task._id}/log-time`, {
                time: minutes
            });
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] });
        },
    });

    const statusColors = {
        todo: 'bg-gray-200',
        'in-progress': 'bg-blue-200',
        completed: 'bg-green-200'
    };

    const handleLogTime = () => {
        const minutes = prompt('Enter time spent in minutes:');
        if (minutes && !isNaN(Number(minutes))) {
            logTimeMutation.mutate(Number(minutes));
        }
    };

    return (
        <div className={`p-4 border rounded-lg ${statusColors[task.status]}`}>
            <div className="flex justify-between items-start">
                <div className="flex-1">
                    <h3 className="font-semibold text-lg text-black">{task.title}</h3>
                    {task.description && (
                        <p className="text-gray-600 mt-1">{task.description}</p>
                    )}
                    {task.dueDate && (
                        <p className="text-sm text-gray-500 mt-1">
                            Due: {new Date(task.dueDate).toLocaleDateString()}
                        </p>
                    )}
                    <p className="text-sm text-gray-500 mt-1">
                        Time spent: {task.timeSpent} minutes
                    </p>
                </div>

                <div className="flex space-x-2">
                    <CustomSelect
                        value={task.status}
                        onChange={(e) => updateStatusMutation.mutate(e.target.value as Task['status'])}
                        options={[
                            { value: 'todo', label: 'To Do' },
                            { value: 'in-progress', label: 'In Progress' },
                            { value: 'completed', label: 'Completed' }
                        ]}

                        disabled={updateStatusMutation.isPending}
                    />
                    <CustomButton
                        onClick={handleLogTime}
                        className="bg-yellow-500 text-white px-2 py-1 rounded text-sm"
                        label="Log Time"
                        disabled={logTimeMutation.isPending}
                    />

                    <CustomButton
                        onClick={onDelete}
                        className="bg-red-500 text-white px-2 py-1 rounded text-sm"
                        label="Delete"
                    />
                </div>
            </div>
        </div>
    );
}