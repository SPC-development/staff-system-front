import ClientProfile from "@/components/pages/clients/ClientProfile";
import {use} from "react"
 const page = ({ params }: { params: Promise<{ id: string }> }) => {
    
        const resolvedParams = use(params);
        const id = resolvedParams.id;

    return (
        <div className='relative'>
            <div className="fixed inset-0 z-[60]  flex justify-end backdrop-blur-[2px] ">
                <ClientProfile id={id} />
            </div>
        </div>
    )
};

export default page;
