'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { AIResponse } from '@/types';
import { CustomButton, CustomSelect } from '../ui/UIElements';

export default function MonthlySummary() {
    const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

    const { data: summary, isLoading, error, refetch } = useQuery({
        queryKey: ['monthly-summary', selectedMonth, selectedYear],
        queryFn: async () => {
            const response = await api.get(`/api/ai/monthly-summary?month=${selectedMonth}&year=${selectedYear}`);
            return response.data as AIResponse;
        },
        enabled: false,
    });

    const handleGenerateSummary = () => {
        refetch();
    };

    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Monthly Productivity Summary</h1>

            <div className="flex space-x-4 items-center bg-white p-2 rounded">
                <CustomSelect
                    label='Month'
                    value={selectedMonth.toString()}
                    onChange={(e) => setSelectedMonth(Number(e.target.value))}
                    options={months.map((month, index) => ({
                        value: (index + 1).toString(),
                        label: month
                    }))}

                />

                <CustomSelect
                    label='Year'
                    value={selectedYear.toString()}
                    onChange={(e) => setSelectedYear(Number(e.target.value))}
                    options={Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i).map(year => ({
                        value: year.toString(),
                        label: year.toString()
                    }))}

                />

                <CustomButton
                    onClick={handleGenerateSummary}
                    disabled={isLoading}
                    className="bg-blue-500 text-white px-4 py-2 rounded mt-6 disabled:opacity-50"
                    label={isLoading ? 'Generating...' : 'Generate Summary'}
                />
            </div>


            {isLoading && (
                <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
                    <p className="mt-2">Generating your monthly summary...</p>
                </div>
            )}

            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    Error generating summary: {error.message}
                </div>
            )}

            {summary && (
                <div className="bg-white border rounded-lg p-6 text-black">
                    {summary.success ? (
                        <>
                            <h2 className="text-xl font-semibold mb-4 ">
                                Summary for {months[selectedMonth - 1]} {selectedYear}
                            </h2>

                            <div className="prose max-w-none">
                                <p className="text-gray-700 mb-4">{summary.summary}</p>

                                {summary.insights && summary.insights.length > 0 && (
                                    <div className="mt-4">
                                        <h3 className="font-semibold mb-2">Key Insights:</h3>
                                        <ul className="list-disc list-inside space-y-1">
                                            {summary.insights.map((insight, index) => (
                                                <li key={index} className="text-gray-700">{insight}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {summary.data && (
                                    <div className="mt-4 p-4 bg-gray-50 rounded">
                                        <h3 className="font-semibold mb-2">Detailed Data:</h3>
                                        <pre className="text-sm text-gray-600 overflow-x-auto">
                                            {JSON.stringify(summary.data, null, 2)}
                                        </pre>
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        <div className="text-red-600">
                            Failed to generate summary. Please try again.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}