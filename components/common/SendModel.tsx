'use client';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SendModel = ({ isOpen, onClose }: SuccessModalProps) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 ">
      <div className="relative w-full max-w-[500px] rounded-2xl bg-white-default p-8 shadow-2xl text-center">
        <button onClick={onClose} className="absolute right-3 top-3 text-red-300 hover:text-red-500 transition-colors">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#39E0B0]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 text-white-default"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h2 className="mb-10 text-2xl font-semibold text-[#000000]">Successfully Sent</h2>
        <button
          onClick={onClose}
          className="w-full rounded-xl bg-[#468585] py-[10px] text-2xl font-semibold text-white-default shadow-md hover:bg-[#3d6b6b] transition-all"
        >
          SUBMITE
        </button>
      </div>
    </div>
  );
};

export default SendModel;
