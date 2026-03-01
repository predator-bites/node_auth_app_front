import { lazy, Suspense } from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import App from './App';
import { EmailPage } from './components/EmailPage';
import { LoaderContainer } from './components/SignUpPage';

const SignUpPage = lazy(() => {
  return import('./components/SignUpPage/SignUpPage');
});

const LoginPage = lazy(() => {
  return import('./components/LoginPage/LoginPage');
});

const ProfilePage = lazy(() => {
  return import('./components/ProfilePage/ProfilePage');
});

const ActivationPage = lazy(() => {
  return import('./components/ActivationPage/ActivationPage');
});

const ChangePasswordPage = lazy(() => {
  return import('./components/RequestChangePass/RequestChangePage');
});

const PasswordResetPage = lazy(() => {
  return import('./components/ChangePassPage/ChangePassPage');
});

const ErrorPage = lazy(() => {
  return import('./components/ErrorPage/ErrorPage');
});

export const Root = () => {
  return (
    <Router>
      <Suspense fallback={<LoaderContainer />}>
        <Routes>
          <Route path="/" element={<App />}>
            <Route index element={<LoginPage />} />
            <Route path="/sign-up" element={<SignUpPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/login/reset" element={<ChangePasswordPage />} />
            <Route path="/email" element={<EmailPage />} />
            <Route
              path="/activate/:email/:activationToken"
              element={<ActivationPage />}
            />
            <Route
              path="/changePassword/:email/:passwordToken"
              element={<PasswordResetPage />}
            />
            <Route path="*" element={<ErrorPage />} />
          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
};
