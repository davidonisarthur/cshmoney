import { NewTransactionModal } from "../NewTranscationModal";

export function Header() {
  return (
    <header className="w-full bg-surface text-on-surface">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6 sm:px-6">
        <h1 className="text-xl font-bold tracking-tight">cshmoney</h1>

        <NewTransactionModal />
      </div>
    </header>
  );
}
