import React from 'react';
import Modal from '@/components/ui/display/Modal';
import Button from '@/components/ui/buttons/Button';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

interface SuccessModalProps {
  open: boolean;
  onClose: () => void;
}
const SuccessModal: React.FC<SuccessModalProps> = ({ open, onClose }) => {
  return (
    <Modal open={open} onClose={onClose} title="Meeting Created Successfully">
      <div className="flex flex-col items-center justify-center p-6 text-center gap-4">
        <CheckCircleIcon className="text-primary-default text-6xl" style={{ fontSize: '64px' }} />

        <div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Successfully Created</h2>
          <p className="text-gray-500">Your meeting has been created successfully.</p>
        </div>

        <div className="mt-4">
          <Button onClick={onClose} className="w-full px-8">
            Go to list
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default SuccessModal;
