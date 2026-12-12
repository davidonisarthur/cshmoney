export default function Header() {
  return (
    <header className="w-full bg-surface text-on-surface">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6 sm:px-6">
        <h1 className="text-xl font-bold tracking-tight">cshmoney</h1>

        <button
          type="button"
          className="cursor-pointer rounded-md bg-brand px-4 py-2.5 text-sm font-medium transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          New Transaction
        </button>
      </div>
    </header>
  );
}
