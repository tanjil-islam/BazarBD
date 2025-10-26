import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Analytics Dashboard | Bazar',
  description: 'View your business analytics and metrics',
};

export default function AnalyticsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      {children}
    </div>
  );
} 