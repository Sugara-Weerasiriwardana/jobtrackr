import { Link } from 'react-router-dom';
import Logo from '../components/Logo';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center text-center px-6">
      <Logo />
      <h1 className="text-5xl font-bold text-gray-800 mt-6">
        Welcome to <span className="text-blue-600">JobTrackr</span>
      </h1>
      <p className="text-gray-600 mt-4 text-lg max-w-md">
        Manage your job applications, stay organized, and track your career progress — all in one place.
      </p>

      <div className="mt-8 flex space-x-4">
        <Link
          to="/signup"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Get Started
        </Link>
        <Link
          to="/login"
          className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition"
        >
          Sign In
        </Link>
      </div>
    </div>
  );
}
