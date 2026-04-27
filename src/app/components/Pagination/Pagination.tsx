interface PaginationProps {
  totalItems: number;
  itemsPerPage: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export const Pagination = ({
  totalItems,
  itemsPerPage,
  currentPage,
  onPageChange,
}: PaginationProps) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex justify-end items-center gap-[8px] mt-[40px] mb-[40px]">
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`
            w-[35px] h-[35px] flex items-center justify-center rounded-[4px] border transition-all
            ${
              currentPage === page
                ? "bg-[#46A358] text-white border-[#46A358] font-bold"
                : "bg-white text-[#3D3D3D] border-[#E5E5E5] hover:border-[#46A358]"
            }
          `}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
        className="w-[35px] h-[35px] flex items-center justify-center rounded-[4px] border border-[#E5E5E5] hover:border-[#46A358] transition-all"
      >
        <svg
          width="8"
          height="12"
          viewBox="0 0 8 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1.375 1.25L6.125 6L1.375 10.75"
            stroke="#3D3D3D"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
};