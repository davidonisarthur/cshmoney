import { Dialog, RadioGroup } from "radix-ui";

export function NewTransactionModal() {
  return (
    <>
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

            <div className="mt-6 flex flex-col gap-4">
              <label className="flex flex-col gap-1.5 text-sm text-text">
                Descrição
                <input
                  type="text"
                  name="description"
                  className="rounded-md bg-surface px-4 py-3 text-heading focus-visible:outline-2 focus-visible:outline-brand"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-sm text-text">
                Preço
                <input
                  type="number"
                  name="price"
                  min="0"
                  step="0.01"
                  className="rounded-md bg-surface px-4 py-3 text-heading focus-visible:outline-2 focus-visible:outline-brand"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-sm text-text">
                Categoria
                <input
                  type="text"
                  name="category"
                  className="rounded-md bg-surface px-4 py-3 text-heading focus-visible:outline-2 focus-visible:outline-brand"
                />
              </label>

              <RadioGroup.Root
                name="type"
                aria-label="Tipo da transação"
                className="grid grid-cols-2 gap-3 py-2"
              >
                <RadioGroup.Item
                  value="income"
                  className="cursor-pointer rounded-md border border-gray-4 bg-surface px-4 py-3 text-sm font-medium text-green-500 transition-colors hover:bg-gray-3 focus-visible:outline-2 focus-visible:outline-brand data-[state=checked]:border-green-700 data-[state=checked]:bg-green-700 data-[state=checked]:text-white"
                >
                  Entrada
                </RadioGroup.Item>
                <RadioGroup.Item
                  value="outcome"
                  className="cursor-pointer rounded-md border border-gray-4 bg-surface px-4 py-3 text-sm font-medium text-red-400 transition-colors hover:bg-gray-3 focus-visible:outline-2 focus-visible:outline-brand data-[state=checked]:border-red-700 data-[state=checked]:bg-red-700 data-[state=checked]:text-white"
                >
                  Saída
                </RadioGroup.Item>
              </RadioGroup.Root>

              <button className="cursor-pointer rounded-md bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
                Cadastrar
              </button>
            </div>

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
    </>
  );
}
