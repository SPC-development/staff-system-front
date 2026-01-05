import Image from 'next/image';

export default function DocumentPreview() {
  return (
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
  );
}
