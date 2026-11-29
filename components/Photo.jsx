import Image from "next/image";

const Photo = () => {
  return (
    <div className="relative inline-block pt-2 sm:pt-3">
      {/* Framed Portrait */}
      <div className="relative p-2.5 sm:p-3 bg-white border border-[#e7e2d9] rounded shadow-[3px_3px_0px_#e7e2d9]">
        {/* Translucent masking tape holding the photo to the background */}
        <div
          className="absolute -top-2.5 sm:-top-3 left-1/2 -translate-x-1/2 w-24 sm:w-28 h-5 sm:h-6 bg-[#d9532f]/35 backdrop-blur-[0.5px] border-t border-b border-[#d9532f]/45 shadow-[0_1px_2px_rgba(217,83,47,0.08)] z-20 rounded-[1px] rotate-[-1deg]"
          aria-hidden="true"
        />

        <div className="relative w-[210px] h-[250px] sm:w-[260px] sm:h-[300px] lg:w-[290px] lg:h-[340px] overflow-hidden rounded bg-transparent">
          <Image
            src="/assets/nermo.jpg"
            priority
            quality={95}
            fill
            alt="Nermeen Fares"
            className="object-cover object-top"
            sizes="(max-width: 640px) 210px, (max-width: 1024px) 260px, 290px"
          />
        </div>
      </div>
    </div>
  );
};

export default Photo;
