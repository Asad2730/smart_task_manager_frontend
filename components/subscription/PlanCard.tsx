'use client';

interface PlanFeature {
  text: string;
  included: boolean;
}

interface PlanCardProps {
  title: string;
  features: PlanFeature[];
  isHighlighted?: boolean;
  actionButton?: React.ReactNode;
}

export default function PlanCard({ 
  title, 
  features, 
  isHighlighted = false, 
  actionButton 
}: PlanCardProps) {
  return (
    <div className={`border rounded-lg p-4 ${isHighlighted ? 'bg-blue-50' : ''}`}>
      <h3 className="font-semibold text-lg mb-3">{title}</h3>
      <ul className="space-y-2">
        {features.map((feature, index) => (
          <li 
            key={index} 
            className={`flex items-center ${!feature.included ? 'text-gray-400' : ''}`}
          >
            <span className={`mr-2 ${feature.included ? 'text-green-500' : ''}`}>
              {feature.included ? '✓' : '✗'}
            </span>
            {feature.text}
          </li>
        ))}
      </ul>
      {actionButton && (
        <div className="mt-4">
          {actionButton}
        </div>
      )}
    </div>
  );
}