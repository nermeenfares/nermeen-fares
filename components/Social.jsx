import Link from 'next/link';
import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const socials = [
  {
    icon: <FaGithub />,
    path: "https://github.com/nermeenmorgan"
  },
  {
    icon: <FaTwitter />,
    path: "https://twitter.com/yourusername"
  },
  {
    icon: <FaLinkedin />,
    path: "https://www.linkedin.com/in/nermeen-fares-5aa137204/"
  },
];

const Social = ({ containerStyles, iconStyles }) => {
  return (
    <div className={containerStyles}>
      {socials.map((item, index) => {
        return (
          <Link
            href={item.path}
            key={index}
            target="_blank"
            rel="noopener noreferrer"
            className={iconStyles}
          >
            {item.icon}
          </Link>
        );
      })}
    </div>
  );
}

export default Social;
