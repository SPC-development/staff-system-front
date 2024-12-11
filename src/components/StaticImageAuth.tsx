import Image from "next/image";
import LeftButtonImage from "../../public/assets/images/MaskGroupLeftbutton.png";
import RightTopImage from "../../public/assets/images/GroupRightTop.png";


type StaticImageAuthProps = {
  direction: "left" | "right";
};

const StaticImageAuth: React.FC<StaticImageAuthProps> = ({ direction }) => {
  return (
    <>
      {direction === "left" ? (
        <div className="absolute bottom-0">
          <Image
            src={LeftButtonImage}
            alt="LeftButtonImage"
            width={500}
            height={500}
          />
        </div>
      ) : (
        <div className="absolute top-0 right-0">
          <Image
            src={RightTopImage}
            alt="RightTopImage"
            width={500}
            height={500}
          />
        </div>
      )}
    </>
  );
};

export default StaticImageAuth;
