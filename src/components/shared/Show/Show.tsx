import cn from 'classnames';
import type React from 'react';
import { Icon } from '../Icon';

interface ShowProps {
  title: string;
  status: boolean;
  onClick: () => void;
}
export const Show: React.FC<ShowProps> = ({ title, status, onClick }) => {
  return (
    <div className="toggle">
      <button onClick={onClick} className={cn('button button--square')}>
        <Icon
          iconSlug="ChevronRight"
          toIncludeBaseIconClass={true}
          className={cn({ 'icon--rotated': status })}
        />
      </button>
      <h3 className="toggle__title">{title}</h3>
    </div>
  );
};
