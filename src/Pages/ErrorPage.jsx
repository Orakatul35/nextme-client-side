import React from 'react';
import { Link } from 'react-router-dom';

const ErrorPage = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen px-4 bg-white">
            <img 
                src="https://i.postimg.cc/yxZvDZNc/Error-2.png" 
                alt="404 Not Found" 
                className="w-full max-w-md mb-8"
            />
            <h1 className="mb-4 text-5xl font-extrabold text-gray-800">404 - Page Not Found</h1>
            <p className="max-w-lg mb-6 text-lg text-center text-gray-600">
                Sorry, the page you're looking for doesn't exist. It might have been moved or deleted.
            </p>
            <Link
                to="/"
                className="inline-block px-6 py-3 text-sm font-medium text-white transition bg-blue-600 rounded-lg hover:bg-blue-700"
            >
                Return to Homepage
            </Link>
        </div>
    );
};

export default ErrorPage;