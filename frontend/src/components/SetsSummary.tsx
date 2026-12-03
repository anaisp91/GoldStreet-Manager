export type SetsSummaryProps = {
  total: number;
  title: string;
};

export const SetsSummary = ({ total, title }: SetsSummaryProps) => {
  return (
    <div className=" bg-(--color-surface)  rounded-lg py-4 flex flex-row gap-6 px-8 items-center my-3">
      <svg
        className="w-8 h-8 text-(--color-accent)"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          fillRule="evenodd"
          d="M3 6a2 2 0 0 1 2-2h5.532a2 2 0 0 1 1.536.72l1.9 2.28H3V6Zm0 3v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9H3Z"
          clipRule="evenodd"
        />
      </svg>

      <div className="flex gap-8 items-center">
        <p className="text-(--color-text-muted) uppercase text-lg">{title}</p>
        <p className="text-(--color-text-muted) text-xl font-bold">{total} </p>
      </div>
    </div>
  );
};
