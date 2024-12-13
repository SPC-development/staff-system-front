import React from "react";
import Image, { StaticImageData } from "next/image";

type HeadingAuthProps = {
  title: string;
  imageSrc?: StaticImageData;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  message?: string;
};

const HeadingForm: React.FC<HeadingAuthProps> = ({
  title,
  imageSrc,
  imageAlt = "Image",
  imageWidth,
  imageHeight,
  message,
}) => {
  return (
    <div className="flex flex-col items-center mt-7">
      {imageSrc && imageWidth && imageHeight && message ? (
        <>
          <div className="flex flex-col items-center">
            <Image
              src={imageSrc}
              alt={imageAlt}
              width={imageWidth}
              height={imageHeight}
            />
          </div>
          <h2
            className="w-fit font-extrabold text-[2.75rem] leading-[3.3125rem]
                    text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-sky-400"
          >
            {title}
          </h2>
          <span className="text-center w-[23.125rem] text-neutral-500 pt-5">
            {message}
          </span>
        </>
      ) : (
        <h2
          className="w-fit font-extrabold text-[2.75rem] leading-[3.3125rem]
              text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-sky-400"
        >
          {title}
        </h2>
      )}
    </div>
  );
};

export default HeadingForm;
