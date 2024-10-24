"use client";
import React from "react";

type ErrorBoundaryProps = {
  error: Error;
  reset: () => void;
};

//Placeholder Error page to be designed in the future

const ErrorBoundary: React.FC<ErrorBoundaryProps> = ({ error, reset }) => {
  return (
    <div className="p-4 bg-red-100 text-red-600 rounded">
      <h1 className="text-xl font-bold">Something went wrong:</h1>
      <p>{error.message}</p>
      <button
        onClick={reset}
        className="mt-4 px-4 py-2 bg-red-600 text-white rounded"
      >
        Try Again
      </button>
    </div>
  );
};

export default ErrorBoundary;
