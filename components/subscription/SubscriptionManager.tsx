'use client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
import { useSubscription } from '@/hooks/useSubscription';
import { CustomButton } from '../ui/UIElements';
import PlanCard from './PlanCard';

export default function SubscriptionManager() {
    const { user } = useAuth();
    const queryClient = useQueryClient();
    const { data: subscription, isLoading } = useSubscription();
    const { updateUser } = useAuth();

    const upgradeMutation = useMutation({
        mutationFn: async () => {
            const { data } = await api.post('/api/subscription/upgrade');
            return data;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['subscription'] });
            queryClient.invalidateQueries({ queryKey: ['profile'] });
            if (data.user) {
                updateUser(data.user);
            }
        },
        onError: (error: any) => {
            alert(error.response?.data?.message || 'Failed to upgrade subscription');
        },
    });

    if (isLoading) return <div className="text-center py-8">Loading subscription info...</div>;

    const isPremium = user?.role === 'premium' || subscription?.plan === 'premium';

    return (
        <div className="space-y-6 text-black">
            <h1 className="text-2xl font-bold">Subscription Management</h1>

            <div className="bg-white border rounded-lg p-6">
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="text-xl font-semibold">
                            Current Plan: {isPremium ? 'Premium' : 'Free'}
                        </h2>
                        {subscription?.currentPeriodEnd && (
                            <p className="text-gray-600 mt-1">
                                {isPremium ? 'Renews' : 'Expires'} on{' '}
                                {new Date(subscription.currentPeriodEnd).toLocaleDateString()}
                            </p>
                        )}
                        <p className="text-sm text-gray-500 mt-2">
                            {isPremium
                                ? 'You have access to all premium features including unlimited tasks and enhanced AI insights.'
                                : 'Free plan allows up to 10 tasks. Upgrade to premium for unlimited tasks and advanced features.'
                            }
                        </p>
                    </div>

                    {!isPremium && (
                        <CustomButton
                            onClick={() => upgradeMutation.mutate()}
                            disabled={upgradeMutation.isPending}
                            className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 disabled:opacity-50"
                            label={upgradeMutation.isPending ? 'Upgrading...' : 'Upgrade to Premium'}
                        />
                    )}
                </div>


                <div className="mt-6 grid md:grid-cols-2 gap-6">
                    <PlanCard
                        title="Free Plan"
                        features={[
                            { text: 'Up to 10 tasks', included: true },
                            { text: 'Basic task management', included: true },
                            { text: 'Standard AI insights', included: true },
                            { text: 'Unlimited tasks', included: false },
                            { text: 'Enhanced AI features', included: false },
                        ]}
                    />

                    <PlanCard
                        title="Premium Plan"
                        isHighlighted={true}
                        features={[
                            { text: 'Unlimited tasks', included: true },
                            { text: 'Advanced task management', included: true },
                            { text: 'Enhanced AI insights', included: true },
                            { text: 'Priority support', included: true },
                            { text: 'All future features', included: true },
                        ]}
                        actionButton={!isPremium && (
                            <CustomButton
                                onClick={() => upgradeMutation.mutate()}
                                disabled={upgradeMutation.isPending}
                                className="w-full bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 disabled:opacity-50"
                                label={upgradeMutation.isPending ? 'Upgrading...' : 'Upgrade to Premium'}
                            />
                        )}
                    />

                </div>

                {isPremium && (
                    <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h3 className="font-semibold text-green-800">Premium Member</h3>
                        <p className="text-green-700 mt-1">
                            Thank you for being a premium subscriber! You have access to all features.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}