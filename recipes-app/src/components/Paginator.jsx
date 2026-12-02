function Pagination({ page, totalPages, onChange }) {

    if (totalPages <= 1) {
        return null
    }

    return (
        <nav className="pagination is-centered mt-5" aria-label="Сторінки">
            <button
                type="button"
                className="pagination-previous"
                disabled={page <= 1}
                onClick={() => onChange(page - 1)}
            >
                ← Попередня
            </button>
            <button
                type="button"
                className="pagination-next"
                disabled={page >= totalPages}
                onClick={() => onChange(page + 1)}
            >
                Наступна →
            </button>
            <ul className="pagination-list">
                <li>
                    <span className="pagination-link is-current">
                        {page} з {totalPages}
                    </span>
                </li>
            </ul>
        </nav>

    )

}

export default Pagination;
