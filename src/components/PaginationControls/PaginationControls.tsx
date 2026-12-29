import { useEffect } from "react";
import usePagination from "@/src/components/PaginationControls/usePagination";
import PaginationButton, {
  BUTTON_STATES,
} from "../PaginationButton/PaginationButton";

type PaginationControlsProps = {
  currentPage: number;
  totalCount: number;
  siblingCount?: number;
  pageSize: number;
  onPageChange: (page: number) => void;
};

const PaginationControls = ({
  currentPage,
  totalCount,
  siblingCount = 1,
  pageSize,
  onPageChange,
}: PaginationControlsProps) => {
  const paginationRange = usePagination({
    currentPage,
    totalCount,
    siblingCount,
    pageSize,
  });

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };

  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const lastPage = paginationRange[paginationRange.length - 1];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        (event.target instanceof Element &&
          event.target.closest(
            'input, textarea, select, [contenteditable], [role="dialog"], [role="menu"], [role="slider"]',
          ))
      ) {
        return;
      }

      const page = currentPage + (event.key === "ArrowLeft" ? -1 : 1);
      if (typeof lastPage === "number" && page >= 1 && page <= lastPage) {
        event.preventDefault();
        onPageChange(page);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentPage, lastPage, onPageChange]);

  const lowerRange = (currentPage - 1) * pageSize + 1;
  const upperRange =
    currentPage * pageSize > totalCount ? totalCount : currentPage * pageSize;

  return (
    <div className="flex items-center justify-between bg-white pt-3">
      {/* Mobile Buttons */}
      <div className="flex flex-1 justify-between sm:hidden">
        <button
          onClick={onPrevious}
          disabled={currentPage === 1}
          className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
        >
          Previous
        </button>
        <button
          onClick={onNext}
          disabled={currentPage === lastPage}
          className="relative ml-3 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
        >
          Next
        </button>
      </div>

      {/* Desktop Buttons */}
      <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-gray-700">
            Showing <span className="font-medium">{lowerRange}</span> to{" "}
            <span className="font-medium">{upperRange}</span> of{" "}
            <span className="font-medium">{totalCount}</span> results
          </p>
        </div>
        <div></div>
        <div>
          <nav
            className="relative z-0 inline-flex -space-x-px rounded-md shadow-xs"
            aria-label="Pagination"
          >
            {/* Previous Button */}
            <PaginationButton
              onChange={onPrevious}
              state={BUTTON_STATES.PREV}
              disabled={currentPage === 1}
            />

            {/* Numbered Buttons */}
            {paginationRange &&
              paginationRange.map((pageNumber, index) => {
                if (typeof pageNumber === "string") {
                  // DOTS
                  return (
                    <PaginationButton
                      key={`dots${index}`}
                      state={BUTTON_STATES.DOTS}
                    />
                  );
                }

                return (
                  <PaginationButton
                    key={pageNumber}
                    active={pageNumber === currentPage}
                    number={pageNumber}
                    onChange={() => onPageChange(pageNumber)}
                  />
                );
              })}

            {/* Next Button */}
            <PaginationButton
              onChange={onNext}
              state={BUTTON_STATES.NEXT}
              disabled={currentPage === lastPage}
            />
          </nav>
        </div>
      </div>
    </div>
  );
};

export default PaginationControls;
