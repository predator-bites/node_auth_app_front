import React from 'react';
import { Banner } from '../shared/Banner';

const ErrorPage: React.FC = () => {
  return (
    <div className="page">
      <Banner
        title="404. Something went wrong"
        type="error"
        className="errorPage"
      />
    </div>
  );
};

export default ErrorPage;
