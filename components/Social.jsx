import Link from 'next/link';
import React from 'react';
import { FaGithub, FaLinkedin, FaInstagram, FaYoutube } from 'react-icons/fa';
import { FaTiktok } from 'react-icons/fa6';

const socials = [
  {
    icon: <FaGithub />,
    path: "https://github.com/nermeenfares",
    label: "GitHub"
  },
  {
    icon: <FaLinkedin />,
    path: "https://www.linkedin.com/in/nermeen-fares-5aa137204/",
    label: "LinkedIn"
  },
  {
    icon: <FaInstagram />,
    path: "https://www.instagram.com/nermeen.builds/",
    label: "Instagram"
  },
  {
    icon: <FaTiktok />,
    path: "https://www.tiktok.com/@nermeen.builds",
    label: "TikTok"
  },
  {
    icon: <FaYoutube />,
    path: "https://www.youtube.com/@Nermeenwebdev",
    label: "YouTube"
  },
];

const Social = ({ containerStyles, iconStyles }) => {
  return (
    <div className={containerStyles || "flex gap-2.5 items-center"}>
      {socials.map((item, index) => (
        <Link
          href={item.path}
          key={index}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          title={item.label}
          className={iconStyles || "w-8 h-8 border border-[#e7e2d9] bg-white rounded flex justify-center items-center text-stone-700 hover:border-[#d9532f] hover:text-[#d9532f] hover:bg-[#f5f1ea] transition-all shadow-[1px_1px_0px_#e7e2d9]"}
        >
          {item.icon}
        </Link>
      ))}
    </div>
  );
};

export default Social;
