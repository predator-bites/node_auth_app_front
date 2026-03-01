import type React from 'react';
import { UserData } from './UserData';

interface Props {
  userData: RawUser | null;
}

const keysToShow = ['name', 'email'];
export const UserDataList: React.FC<Props> = ({ userData }) => {
  if (!userData) {
    return;
  }

  const data = Object.entries(userData)
    .filter(([key]) => keysToShow.includes(key))
    .map((entry) => <UserData key={entry[0]} entry={entry} />);

  return (
    <ul className="userData__list">
      <h3 className="userData__listTitle">User data</h3>
      {data}
    </ul>
  );
};
