import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  actionText?: string;
  actionHref?: string;
  onAction?: () => void;
}

export const EmptyState = ({
  icon,
  title,
  description,
  actionText,
  actionHref,
  onAction,
}: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center glass-card rounded-3xl border border-dashed border-earth-300">
      <div className="w-16 h-16 rounded-2xl bg-earth-100 flex items-center justify-center text-earth-500 mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-earth-900 mb-2">{title}</h3>
      <p className="text-earth-600 max-w-md text-sm mb-6">{description}</p>
      {actionText && (
        actionHref ? (
          <Link to={actionHref} className="button-primary text-sm py-2.5 px-5">
            {actionText}
          </Link>
        ) : (
          <button onClick={onAction} className="button-primary text-sm py-2.5 px-5">
            {actionText}
          </button>
        )
      )}
    </div>
  );
};
