import cn from 'classnames';
import type React from 'react';

interface Props {
  title: string;
  type: 'success' | 'error';
  className?: string;
}
export const Banner: React.FC<Props> = ({ title, type, className }) => {
  return (
    <div
      className={cn('banner', className, {
        'banner--success': type === 'success',
        'banner--error': type === 'error',
      })}
    >
      <span>{title}</span>
    </div>
  );
};
