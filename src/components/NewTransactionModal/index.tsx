import { useState } from "react";
import { Dialog, RadioGroup } from "radix-ui";
import * as z from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const newTransactionModalSchema = z.object({
  description: z.string().trim().min(1, "Informe a descrição"),
  category: z.string().trim().min(1, "Informe a categoria"),
  type: z.enum(["income", "outcome"]),
  price: z
    .number({ message: "Informe o preço" })
    .positive("O preço deve ser maior que zero"),
});

type NewTransactionInputs = z.infer<typeof newTransactionModalSchema>;

export function NewTransactionModal() {
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewTransactionInputs>({
    resolver: zodResolver(newTransactionModalSchema),
    defaultValues: { type: "income" },
  });

  function handleCreateTransaction(data: NewTransactionInputs) {
    console.log(data); // depois, enviar para a API
    reset();
    setOpen(false);
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="cursor-pointer rounded-md bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Nova Transação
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

          <form
            noValidate
            onSubmit={handleSubmit(handleCreateTransaction)}
            className="mt-6 flex flex-col gap-4"
          >
            <label className="flex flex-col gap-1.5 text-sm text-text">
              Descrição
              <input
                type="text"
                className="rounded-md bg-surface px-4 py-3 text-heading focus-visible:outline-2 focus-visible:outline-brand"
                {...register("description")}
              />
              {errors.description && (
                <span className="text-red-400">
                  {errors.description.message}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-1.5 text-sm text-text">
              Preço
              <input
                type="number"
                min="0"
                step="0.01"
                className="rounded-md bg-surface px-4 py-3 text-heading focus-visible:outline-2 focus-visible:outline-brand"
                {...register("price", { valueAsNumber: true })}
              />
              {errors.price && (
                <span className="text-red-400">{errors.price.message}</span>
              )}
            </label>

            <label className="flex flex-col gap-1.5 text-sm text-text">
              Categoria
              <input
                type="text"
                className="rounded-md bg-surface px-4 py-3 text-heading focus-visible:outline-2 focus-visible:outline-brand"
                {...register("category")}
              />
              {errors.category && (
                <span className="text-red-400">{errors.category.message}</span>
              )}
            </label>

            <Controller
              control={control}
              name="type"
              render={({ field }) => (
                <RadioGroup.Root
                  name={field.name}
                  value={field.value}
                  onValueChange={field.onChange}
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
              )}
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="cursor-pointer rounded-md bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60"
            >
              Cadastrar
            </button>
          </form>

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
  );
}
