const Pagination = ({page, setPage}) => (
  <div>
    <button
      type="button"
      onClick={() => setPage(page - 1)}
      disabled={page === 1}
    >
      Prev
    </button>

    <p>{page}</p>

    <button type="button" onClick={() => setPage(page + 1)}>
      Next
    </button>
  </div>
)

export default Pagination
