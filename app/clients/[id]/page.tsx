import ClientProfile from "@/components/pages/clients/ClientProfile";
// import { use } from "react";

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const resolvedParams = await params;
  const id = resolvedParams.id;

  return (
    <ClientProfile
      id={id}
      isOpen={true}
      onClose={() => {
        window.history.back();
      }}
    />
  );
};

export default page;
