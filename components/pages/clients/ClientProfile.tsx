"use client"
import Image from 'next/image'
import { MOCK_CLIENTS } from '@/mock/ClientsData'
import StarIcon from '@/components/icons/StarIcon';
import ProjectIcon from "@/components/icons/ProjectIcon";
import CountryIcon from "@/components/icons/CountryIcon";
import CooprationIcon from "@/components/icons/CooprationIcon";
import IdIcon from "@/components/icons/IdIcon";
import React from 'react';
import DeleteConfirmModal from './DeleteConfirmModal';
import { useRouter } from 'next/navigation';

const ClientProfile = ({ id }: { id: string }) => {
    const router = useRouter();
    const [isDeleteModalOpen, setIsDeleteModalOpen] = React.useState(false);
    const client = MOCK_CLIENTS.find((c) => c.id === id);
    if (!client) return null;
    const handleDeleteConfirm = () => {
        // (API)
        console.log("client has been deleted:", id);
        setIsDeleteModalOpen(false);
        router.back(); 
    };
    const handleEdit = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.href = "/clients/action/edit/[id]";
};
    
    return(
        <>
            <div 
                className="w-full flex flex-col max-w-md shadow-xl bg-white-default rounded-[14px] p-6 h-screen">
                    <div className='flex items-center justify-between'>
                        <h2 className='text-[#5F5F5F] font-medium'>Client Profile</h2>
                        <button
                            onClick={() => window.history.back()}
                            className="text-[#212529] hover:text-red text-2xl"
                        >
                            ✕
                        </button>
                    </div>
                    <hr className='mt-4' />
                    <div className='flex items-center justify-between mb-4'>
                        <div className='mt-6'>
                            <h1 className='mb-1 font-bold'>{client?.name}</h1>
                            <p className='text-gray-400 capitalize mb-[18px]'>{client?.classification}</p>
                            <button
                                onClick={handleEdit}
                            className='bg-[#2FB896] py-[8.5px] px-[14px] text-white-default rounded-[8px]'><span></span>Edit Account</button>
                        </div>
                        <Image 
                        src={"/images/users/avatar.jpeg"}
                        alt='client profile picture'
                        width={80}
                        height={80}
                        className='rounded-[999px] mt-4'
                        />
                    </div>
                    <hr />
                    <div className='flex mt-8 gap-[52px] flex-grow'>
                        <div className='text-[#8E8E8E] flex flex-col gap-4'>
                            <p className="flex items-center"><span className="pr-2"><CountryIcon /></span>Country</p>
                            <p className="flex items-center"><span className="pr-2"><StarIcon /></span>Evaluation</p>
                            <p className="flex items-center"><span className="pr-2"><IdIcon /></span>No. identity</p>
                            <p className="flex items-center"><span className="pr-2"><CooprationIcon /></span>pre-cooperation</p>
                            <p className="flex items-center"><span className="pr-2"><ProjectIcon /></span>total projects</p>
                            
                        </div>
                        <div className='flex flex-col gap-4'>
                            <p>{client?.country}</p>
                            <p>Excellent</p>
                            <p>{client?.identityNo}</p>
                            <p>{client?.preCooperation}</p>
                            <p>{client?.totalProjects}</p>
                        </div>
                    </div>
                    <div className="flex items-center pt-20 mt-auto mb-[56px]">
                        <button
                            onClick={() => setIsDeleteModalOpen(true)}
                            className='text-center rounded-xl border text-red-500 border-red-500 py-3 px-[132px] hover:bg-[#F03B24] hover:text-white-default duration-700 '
                        >
                            Delete Employee
                        </button>
                    </div>
                </div>
                {isDeleteModalOpen && (
                <DeleteConfirmModal
                    isOpen={isDeleteModalOpen}
                    onClose={() => setIsDeleteModalOpen(false)}
                    onConfirm={handleDeleteConfirm}
                    clientName={client.name}
                />
            )}
        </>
        
    )
}

export default ClientProfile