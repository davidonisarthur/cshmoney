import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

const searchFormSchema = z.object({
  query: z.string().min(2, "Digite ao menos 2 caracteres"),
});

type SearchFormInputs = z.infer<typeof searchFormSchema>;

export function SearchForm() {
  const { register, handleSubmit } = useForm<SearchFormInputs>({
    resolver: zodResolver(searchFormSchema),
  });

  async function handleSearchTransactions(data: SearchFormInputs) {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log(data);
  }

  return (
    <form
      role="search"
      className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:px-6"
      onSubmit={handleSubmit(handleSearchTransactions)}
    >
      <input
        type="search"
        aria-label="Buscar transações"
        placeholder="Busque por transações"
        className="min-w-0 rounded-md bg-surface px-4 py-3 text-heading placeholder:text-placeholder focus-visible:outline-2 focus-visible:outline-brand sm:flex-1"
        {...register("query")}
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
