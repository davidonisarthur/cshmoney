import { Dialog } from "radix-ui";

export default function Header() {
  return (
    <header className="w-full bg-surface text-on-surface">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6 sm:px-6">
        <h1 className="text-xl font-bold tracking-tight">cshmoney</h1>

        <Dialog.Root>
          <Dialog.Trigger asChild>
            <button
              type="button"
              className="cursor-pointer rounded-md bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              New Transaction
            </button>
          </Dialog.Trigger>

          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-black/70" />
            <Dialog.Content className="fixed top-1/2 left-1/2 w-[90vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg border border-gray-4 bg-gray-2 p-6 text-text focus:outline-none">
              <Dialog.Title className="text-lg font-bold text-heading">
                Nova Transação
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-placeholder">
                Preencha os dados da transação.
              </Dialog.Description>

              <div className="mt-6 flex justify-end gap-3">
                <Dialog.Close asChild>
                  <button
                    type="button"
                    className="cursor-pointer rounded-md px-4 py-2 text-sm text-text transition-colors hover:bg-gray-3"
                  >
                    Cancelar
                  </button>
                </Dialog.Close>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
