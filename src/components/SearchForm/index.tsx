export default function SearchForm() {
  return (
    <form
      role="search"
      className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:px-6"
    >
      <input
        type="search"
        name="query"
        aria-label="Buscar transações"
        placeholder="Busque por transações"
        className="min-w-0 rounded-md bg-surface px-4 py-3 text-heading placeholder:text-placeholder focus-visible:outline-2 focus-visible:outline-brand sm:flex-1"
      />

      <button
        type="submit"
        className="cursor-pointer rounded-md border border-brand px-8 py-3 text-sm font-bold text-green-500 transition-colors hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        Buscar
      </button>
    </form>
  );
}
