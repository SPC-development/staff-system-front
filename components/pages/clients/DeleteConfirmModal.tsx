<<<<<<< HEAD
interface DeleteProps {
  onClose: () => void;
  onConfirm: () => void;
  clientName: string;
}

const DeleteConfirmModal = ({ onClose, onConfirm, clientName }: DeleteProps) => {
  return (
    <div className="fixed inset-0 z-[1000000] flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white-default rounded-xl p-6  max-w-[540px] w-full mx-4 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-[#212529] hover:text-gray-600">
          ✕
        </button>

        <div>
          <div className="mb-[60px]">
            <h2 className="text-2xl font-medium text-[#282A3B] mb-2">Delete Employee</h2>
            <p className="text-[#6C757D]  mb-6">
              Are you sure you want to delete <span className="font-medium">{clientName}</span> employee profile? This
              action cannot be undone!
            </p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={onClose}
              className="flex-1 py-3 border border-gray-200 rounded-xl fontWeight-medium text-[#6C757D] hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 py-3 bg-[#F03B24] text-white-default fontWeight-medium rounded-xl hover:bg-red-700 transition"
            >
              Yes, Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;
=======
interface DeleteProps {
  onClose: () => void;
  onConfirm: () => void;
  clientName: string;
}

const DeleteConfirmModal = ({ onClose, onConfirm, clientName }: DeleteProps) => {
  return (
    <div className="fixed inset-0 z-[1000000] flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white-default rounded-xl p-6  max-w-[540px] w-full mx-4 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-[#212529] hover:text-gray-600">
          ✕
        </button>

        <div>
          <div className="mb-[60px]">
            <h2 className="text-2xl font-medium text-[#282A3B] mb-2">Delete Employee</h2>
            <p className="text-[#6C757D]  mb-6">
              Are you sure you want to delete <span className="font-medium">{clientName}</span> employee profile? This
              action cannot be undone!
            </p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={onClose}
              className="flex-1 py-3 border border-gray-200 rounded-xl fontWeight-medium text-[#6C757D] hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 py-3 bg-[#F03B24] text-white-default fontWeight-medium rounded-xl hover:bg-red-700 transition"
            >
              Yes, Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;
>>>>>>> company/develop
