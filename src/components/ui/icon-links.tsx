import React from "react";
import { IconType } from "react-icons";
import Link from "next/link";

export interface IconLinkItem {
  Icon: IconType;
  link: string;
}

export interface IconLinksProps {
  iconData: IconLinkItem[];
  color?: string;
  iconSize?: string;
  iconClass?: string;
  className?: string;
}

export const IconLinks = ({
  iconData,
  iconClass,
  color,
  iconSize,
  className = "flex justify-center",
}: IconLinksProps) => {
  const getIconStyle = () => {
    return {
      color: color || "black",
      width: iconSize,
      height: iconSize,
    };
  };

  const renderIconLinks = () => {
    return iconData.map((item, index) => {
      const { Icon, link } = item;
      return (
        <Link key={index} href={link} target="_blank" rel="noopener noreferrer">
          <Icon className={iconClass} style={getIconStyle()} />
        </Link>
      );
    });
  };

  return <div className={className}>{renderIconLinks()}</div>;
};

export default IconLinks;
