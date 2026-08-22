import { useEffect } from 'react';

export default function CustomModal({ title, body, open, handleClose }) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-gray-100 border border-white/[0.06] p-6 rounded-xl shadow-md w-full max-w-md mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
          <button onClick={handleClose} className="text-gray-500 hover:text-gray-900">&times;</button>
        </div>
        <div>
          {body}
        </div>
        <div className="mt-4 text-right">
          <button onClick={handleClose} className="btn-cyan px-4 py-2 rounded-lg text-sm font-semibold">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
