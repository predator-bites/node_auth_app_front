import type React from 'react';
import { Icon } from '../shared/Icon';

export const EmailPage: React.FC = () => {
  return (
    <div className="page">
      <div className="email">
        <Icon iconSlug="MailCheck" className="email__icon" />
        <h3 className="email__title">Check your email box</h3>
      </div>
    </div>
  );
};
