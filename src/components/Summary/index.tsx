import { useContext } from "react";
import { TransactionContext } from "../../contexts/TransactionContext";
import { priceFormatter } from "../../utils/formatter";

export function Summary() {
  const { transactions } = useContext(TransactionContext);

  const summary = transactions.reduce(
    (acc, transaction) => {
      if (transaction.type === "income") {
        acc.income += transaction.price;
        acc.total += transaction.price;
      } else {
        acc.outcome += transaction.price;
        acc.total -= transaction.price;
      }
      return acc;
    },
    {
      income: 0,
      outcome: 0,
      total: 0,
    },
  );

  return (
    <section
      aria-label="Resumo financeiro"
      className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 py-8 sm:grid-cols-3 sm:px-6"
    >
      <article className="rounded-lg border border-gray-4 bg-gray-2 p-5">
        <header className="flex items-center justify-between">
          <h2 className="text-sm text-text">Entradas</h2>
          <span aria-hidden="true" className="text-xl text-green-500">
            ↑
          </span>
        </header>
        <p className="mt-2 text-2xl font-bold tabular-nums text-heading">
          {priceFormatter.format(summary.income)}
        </p>
      </article>

      <article className="rounded-lg border border-gray-4 bg-gray-2 p-5">
        <header className="flex items-center justify-between">
          <h2 className="text-sm text-text">Saídas</h2>
          <span aria-hidden="true" className="text-xl text-red-400">
            ↓
          </span>
        </header>
        <p className="mt-2 text-2xl font-bold tabular-nums text-heading">
          {priceFormatter.format(summary.outcome)}
        </p>
      </article>

      <article className="rounded-lg bg-brand p-5 text-white">
        <header className="flex items-center justify-between">
          <h2 className="text-sm">Total</h2>
          <span aria-hidden="true" className="text-xl">
            $
          </span>
        </header>
        <p className="mt-2 text-2xl font-bold tabular-nums">
          {priceFormatter.format(summary.total)}
        </p>
      </article>
    </section>
  );
}
