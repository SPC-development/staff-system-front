<<<<<<< HEAD
'use client';
import Image from 'next/image';
import { MOCK_CLIENTS } from '@/mock/ClientsData';
import StarIcon from '@/components/icons/StarIcon';
import ProjectIcon from '@/components/icons/ProjectIcon';
import CountryIcon from '@/components/icons/CountryIcon';
import CooprationIcon from '@/components/icons/CooprationIcon';
import IdIcon from '@/components/icons/IdIcon';
import React from 'react';
import DeleteConfirmModal from './DeleteConfirmModal';
import { useRouter } from 'next/navigation';

interface ClientProfileProps {
  id: string;
  onClose: () => void;
}

const ClientProfile = ({ id, onClose }: ClientProfileProps) => {
  const router = useRouter();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = React.useState(false);
  const client = MOCK_CLIENTS.find((c) => c.id === id);

  if (!client) return null;

  const handleDeleteConfirm = () => {
    setIsDeleteModalOpen(false);
    onClose();
  };

  const handleEdit = () => {
    onClose();
    router.push(`/clients/action/edit/${id}`);
  };

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[100] transition-opacity" onClick={onClose} />

      {/* Main Drawer Container */}
      <div className="fixed rounded-xl top-0 right-0 h-full w-full sm:max-w-md bg-white-default z-[101] flex flex-col  duration-300">
        {/* Scrollable Content Area */}
        <div className="flex-1 p-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-[#5F5F5F] font-medium">Client Profile</h2>
            <button onClick={onClose} className="text-[#212529] hover:text-red-500 text-2xl p-1">
              ✕
            </button>
          </div>
          <hr className="mt-4" />

          {/* User Basic Info */}
          <div className="flex items-start justify-between mb-4 flex-wrap sm:flex-nowrap">
            <div className="mt-6">
              <h1 className="mb-1 font-bold text-xl">{client?.name}</h1>
              <p className="text-gray-400 capitalize mb-[18px]">{client?.classification}</p>
              <button
                onClick={handleEdit}
                className="bg-[#2FB896] py-[8.5px] px-[20px] text-white-default rounded-[8px] hover:bg-[#26967b] transition-colors"
              >
                Edit Account
              </button>
            </div>
            <div className="relative w-20 h-20 mt-6 flex-shrink-0">
              <Image
                src={'/images/users/avatar.jpeg'}
                alt="client profile"
                fill
                className="rounded-full object-cover"
              />
            </div>
          </div>
          <hr />

          {/* Detailed Info */}
          <div className="grid grid-cols-[auto_1fr] gap-x-10 gap-y-6 mt-8 mb-2">
            <div className="text-[#8E8E8E] flex flex-col gap-6">
              <p className="flex items-center gap-2 whitespace-nowrap">
                <CountryIcon /> Country
              </p>
              <p className="flex items-center gap-2 whitespace-nowrap">
                <StarIcon /> Evaluation
              </p>
              <p className="flex items-center gap-2 whitespace-nowrap">
                <IdIcon /> No. identity
              </p>
              <p className="flex items-center gap-2 whitespace-nowrap">
                <CooprationIcon /> Pre-cooperation
              </p>
              <p className="flex items-center gap-2 whitespace-nowrap">
                <ProjectIcon /> Total projects
              </p>
            </div>
            <div className="flex flex-col gap-6 font-semibold text-secondary-dark text-end sm:text-start">
              <p>{client?.country}</p>
              <p className="text-yellow-500 font-bold">Excellent</p>
              <p>{client?.identityNo}</p>
              <p className="capitalize">{client?.preCooperation}</p>
              <p>{client?.totalProjects}</p>
            </div>
          </div>
        </div>

        <div className="p-6 mb-6 border-t sm:border-none">
          <button
            onClick={() => setIsDeleteModalOpen(true)}
            className="w-full text-center rounded-xl border border-red-500 text-red-500 py-3.5 hover:bg-red-500 hover:text-white-default transition-all duration-300 font-medium"
          >
            Delete Employee
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <DeleteConfirmModal
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={handleDeleteConfirm}
          clientName={client.name}
        />
      )}
    </>
  );
};

export default ClientProfile;
=======
'use client';
import Image from 'next/image';
import { MOCK_CLIENTS } from '@/mock/ClientsData';
import StarIcon from '@/components/icons/StarIcon';
import ProjectIcon from '@/components/icons/ProjectIcon';
import CountryIcon from '@/components/icons/CountryIcon';
import CooprationIcon from '@/components/icons/CooprationIcon';
import IdIcon from '@/components/icons/IdIcon';
import React from 'react';
import DeleteConfirmModal from './DeleteConfirmModal';
import { useRouter } from 'next/navigation';

interface ClientProfileProps {
  id: string;
  onClose: () => void;
}

const ClientProfile = ({ id, onClose }: ClientProfileProps) => {
  const router = useRouter();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = React.useState(false);
  const client = MOCK_CLIENTS.find((c) => c.id === id);

  if (!client) return null;

  const handleDeleteConfirm = () => {
    setIsDeleteModalOpen(false);
    onClose();
  };

  const handleEdit = () => {
    onClose();
    router.push(`/clients/action/edit/${id}`);
  };

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[100] transition-opacity" onClick={onClose} />

      {/* Main Drawer Container */}
      <div className="fixed rounded-xl top-0 right-0 h-full w-full sm:max-w-md bg-white-default z-[101] flex flex-col  duration-300">
        {/* Scrollable Content Area */}
        <div className="flex-1 p-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-[#5F5F5F] font-medium">Client Profile</h2>
            <button onClick={onClose} className="text-[#212529] hover:text-red-500 text-2xl p-1">
              ✕
            </button>
          </div>
          <hr className="mt-4" />

          {/* User Basic Info */}
          <div className="flex items-start justify-between mb-4 flex-wrap sm:flex-nowrap">
            <div className="mt-6">
              <h1 className="mb-1 font-bold text-xl">{client?.name}</h1>
              <p className="text-gray-400 capitalize mb-[18px]">{client?.classification}</p>
              <button
                onClick={handleEdit}
                className="bg-[#2FB896] py-[8.5px] px-[20px] text-white-default rounded-[8px] hover:bg-[#26967b] transition-colors"
              >
                Edit Account
              </button>
            </div>
            <div className="relative w-20 h-20 mt-6 flex-shrink-0">
              <Image
                src={'/images/users/avatar.jpeg'}
                alt="client profile"
                fill
                className="rounded-full object-cover"
              />
            </div>
          </div>
          <hr />

          {/* Detailed Info */}
          <div className="grid grid-cols-[auto_1fr] gap-x-10 gap-y-6 mt-8 mb-2">
            <div className="text-[#8E8E8E] flex flex-col gap-6">
              <p className="flex items-center gap-2 whitespace-nowrap">
                <CountryIcon /> Country
              </p>
              <p className="flex items-center gap-2 whitespace-nowrap">
                <StarIcon /> Evaluation
              </p>
              <p className="flex items-center gap-2 whitespace-nowrap">
                <IdIcon /> No. identity
              </p>
              <p className="flex items-center gap-2 whitespace-nowrap">
                <CooprationIcon /> Pre-cooperation
              </p>
              <p className="flex items-center gap-2 whitespace-nowrap">
                <ProjectIcon /> Total projects
              </p>
            </div>
            <div className="flex flex-col gap-6 font-semibold text-secondary-dark text-end sm:text-start">
              <p>{client?.country}</p>
              <p className="text-yellow-500 font-bold">Excellent</p>
              <p>{client?.identityNo}</p>
              <p className="capitalize">{client?.preCooperation}</p>
              <p>{client?.totalProjects}</p>
            </div>
          </div>
        </div>

        <div className="p-6 mb-6 border-t sm:border-none">
          <button
            onClick={() => setIsDeleteModalOpen(true)}
            className="w-full text-center rounded-xl border border-red-500 text-red-500 py-3.5 hover:bg-red-500 hover:text-white-default transition-all duration-300 font-medium"
          >
            Delete Employee
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <DeleteConfirmModal
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={handleDeleteConfirm}
          clientName={client.name}
        />
      )}
    </>
  );
};

export default ClientProfile;
>>>>>>> company/develop
