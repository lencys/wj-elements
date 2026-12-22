/**
 * Paginates items based on the total number of items, current page, page size, and maximum number of pages to display.
 * @param {number} totalItems The total number of items to paginate.
 * @param {number} [currentPage] The current page number (default is 1).
 * @param {number} [pageSize] The number of items per page (default is 10).
 * @param {number} [maxPages] The maximum number of pages to display in the pagination control (default is 5).
 * @param {number|null} [siblingCount] Optional number of adjacent pages on each side, excluding the first and last page.
 * @returns {object} An object containing pagination details including total items, current page, page size, total pages, start/end page, start/end index, and the pages array.
 */
export function paginate(totalItems, currentPage = 1, pageSize = 10, maxPages = 5, siblingCount = null) {
    // Calculate total pages
    const totalPages = Math.ceil(totalItems / pageSize);

    // Ensure current page is within valid range
    if (currentPage < 1) {
        currentPage = 1;
    } else if (currentPage > totalPages) {
        currentPage = totalPages;
    }

    let startPage;
    let endPage;

    const pagesNearEnd = maxPages + 1;
    const boundary = siblingCount === null ? pagesNearEnd + 3 : 2 * siblingCount + 3;

    if (totalPages <= boundary) {
        startPage = 1;
        endPage = totalPages;
    } else if (siblingCount !== null) {
        // Keep the same number of buttons near either end by shifting the range inwards.
        const center = Math.max(siblingCount + 2, Math.min(currentPage, totalPages - siblingCount - 1));
        startPage = center - siblingCount;
        endPage = center + siblingCount;
        if (startPage === 2) startPage = 1;
        if (endPage === totalPages - 1) endPage = totalPages;
    } else {
        if (currentPage < pagesNearEnd) {
            startPage = 1;
            endPage = Math.min(pagesNearEnd + 1, totalPages);
        } else if (currentPage >= totalPages - pagesNearEnd) {
            startPage = Math.max(totalPages - pagesNearEnd, 1);
            endPage = totalPages;
        } else if (maxPages === 1) {
            startPage = currentPage;
            endPage = currentPage;
        } else {
            const halfPages = Math.floor(maxPages / 2);
            startPage = currentPage - halfPages + 1;
            endPage = maxPages % 2 === 1 ? currentPage + halfPages + 1 : currentPage + halfPages - 1;
        }
    }

    // Calculate start and end item indexes
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = Math.min(startIndex + pageSize - 1, totalItems - 1);

    // Create an array of pages to display
    const pages = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);

    // Return object with all pager properties (preserving original format)
    return {
        boundary: boundary,
        currentPage: currentPage,
        endIndex: endIndex,
        endPage: endPage,
        totalPages: totalPages,
        pages: pages,
        pageSize: pageSize,
        startIndex: startIndex,
        startPage: startPage,
        totalItems: totalItems,
    };
}
