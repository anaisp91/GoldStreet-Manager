import type { BackButtonProps } from "../types";
import { Link } from "react-router-dom";

export const BackButton = ({ to }: BackButtonProps) => {
  return (
    <Link
      to={to}
      className="bg-(--color-surface) w-12 h-12 rounded-xl border border-(--color-border) flex items-center justify-center"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-6 text-(--color-text)"
      >
        <path
          fillRule="evenodd"
          d="M7.72 12.53a.75.75 0 0 1 0-1.06l7.5-7.5a.75.75 0 1 1 1.06 1.06L9.31 12l6.97 6.97a.75.75 0 1 1-1.06 1.06l-7.5-7.5Z"
          clipRule="evenodd"
        />
      </svg>
    </Link>
  );
};
