'use client';

import Button from '@/components/ui/buttons/Button';
import Image from 'next/image';

export default function Document() {
  function openDoc() {
    alert('Open with google docs');
  }

  return (
    <>
      <div className="lg:block flex flex-wrap justify-between items-start mb-12 lg:mb-8 py-10">
        <div>
          <h1 className="mb-2 font-bold text-2xl">Project Document</h1>
          <p className="mb-4 text-secondary-default text-xl">
            use this standart document in word to create a project document
          </p>
        </div>

        <div className="lg:hidden block justify-center items-center">
          <Button onClick={openDoc}>Open With Word</Button>
        </div>
      </div>
      <div className="flex flex-wrap justify-center items-center gap-8 mb-8">
        <Image
          className="w-[225px] h-[318px]"
          src="/images/document/document-face.png"
          width={225}
          height={318}
          alt="document-face"
        />
        <Image
          className="w-[225px] h-[318px]"
          src="/images/document/document-A4.png"
          width={225}
          height={318}
          alt="document-template"
        />
        <Image
          className="w-[225px] h-[318px]"
          src="/images/document/document-back.png"
          width={225}
          height={318}
          alt="document-back"
        />
      </div>
      <div className="hidden lg:flex justify-center items-center">
        <Button onClick={openDoc} className="px-14 py-2">
          Open With Word
        </Button>
      </div>
    </>
  );
}
