import Link from 'next/link';
import React from 'react';
import { FaGithub, FaLinkedin, FaGitlab } from 'react-icons/fa';

const socials = [
  {
    icon: <FaGithub />,
    path: "https://github.com/nermeenfares",
    label: "GitHub"
  },
  {
    icon: <FaGitlab />,
    path: "https://gitlab.com/nermeenfares",
    label: "GitLab"
  },
  {
    icon: <FaLinkedin />,
    path: "https://www.linkedin.com/in/nermeen-fares-5aa137204/",
    label: "LinkedIn"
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
            aria-label={item.label}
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
