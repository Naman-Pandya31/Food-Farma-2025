import React from 'react';

export const ErrorMessage = ({ message, onDismiss }) => {
  return (
    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
      <p>{message}</p>
      {onDismiss && (
        <button onClick={onDismiss} className="text-red-700 underline mt-2">
          Dismiss
        </button>
      )}
    </div>
  );
};
