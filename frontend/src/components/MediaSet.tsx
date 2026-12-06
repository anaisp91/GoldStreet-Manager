import { Link } from "react-router-dom";
export type MediaSetProps = {
  name: string;
  id: string;
  createdAt: string;
  photoTotal: number;
  to: string;
};

export const MediaSet = ({
  name,
  createdAt,
  photoTotal,
  id,
  to,
}: MediaSetProps) => {
  const formattedDate = new Date(createdAt).toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  return (
    <li
      key={id}
      className="bg-(--color-surface) py-4 my-4 border border-(--color-border) rounded-lg"
    >
      <Link to={to}>
        <div className="flex flex-row justify-between items-center px-7">
          <div className="flex flex-row items-center gap-6">
            <svg
              className="w-9 h-9 text-(--color-accent)"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m3 16 5-7 6 6.5m6.5 2.5L16 13l-4.286 6M14 10h.01M4 19h16a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z"
              />
            </svg>
            <div className="flex flex-col ">
              <p
                className="font-medium
               text-lg text-(--color-text)  uppercase"
              >
                {name}
              </p>
              <p className="text-(--color-text-muted)">{formattedDate}</p>
              {photoTotal === 1 && (
                <p className="text-(--color-text-muted">{photoTotal} Foto</p>
              )}
              {photoTotal > 1 && (
                <p className="text-(--color-text-muted">{photoTotal} Fotos</p>
              )}
            </div>
          </div>

          <svg
            className="w-7 h-7 text-(--color-text-muted)"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="m10 16 4-4-4-4"
            />
          </svg>
        </div>
      </Link>
    </li>
  );
};
