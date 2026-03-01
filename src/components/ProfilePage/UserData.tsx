import type React from 'react';
import { toTitle } from '../../utils/functions';

interface Props {
  entry: [string, string];
}

export const UserData: React.FC<Props> = ({ entry }) => {
  const [key, value] = entry;

  const title = toTitle(key);

  return (
    <li className="userData__item">
      <span className="userData__item__key">{title}:</span>
      <span className="userData__item__value">{value}</span>
    </li>
  );
};
