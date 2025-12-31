import Image from 'next/image';
import loader from '@/public/images/loader.png';

const Loading = () => (
  <div className="w-full h-screen flex justify-center items-center">
    <Image width={100} height={100} src={loader} alt="loader" className="animate-[spin_2s_linear_infinite_reverse]" />
  </div>
);

export default Loading;
