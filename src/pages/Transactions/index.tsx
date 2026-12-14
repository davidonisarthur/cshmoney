import { useEffect, useState } from "react";
import { Header } from "../../components/Header";
import { SearchForm } from "../../components/SearchForm";
import { Summary } from "../../components/Summary";

interface Transaction {
  id: string;
  description: string;
  type: "income" | "outcome";
  price: number;
  category: string;
  createdAt: string;
}

export function Transactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    async function loadTransactions() {
      try {
        const response = await fetch("http://localhost:3000/transactions");

        if (!response.ok) {
          throw new Error(`Erro ao buscar transações: ${response.status}`);
        }

        const data: Transaction[] = await response.json();
        setTransactions(data);
      } catch (error) {
        console.error(error);
      }
    }

    loadTransactions();
  }, []);

  return (
    <>
      <Header />
      <Summary />
      <SearchForm />

      <div className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-gray-4 text-gray-5">
              <th scope="col" className="px-4 py-3 font-normal">
                Descrição
              </th>
              <th scope="col" className="px-4 py-3 text-right font-normal">
                Valor
              </th>
              <th scope="col" className="px-4 py-3 font-normal">
                Tipo
              </th>
              <th scope="col" className="px-4 py-3 font-normal">
                Data
              </th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((transaction) => (
              <tr
                key={transaction.id}
                className="border-b border-gray-4 text-text transition-colors hover:bg-gray-2"
              >
                <td className="px-4 py-4 text-heading">
                  {transaction.description}
                </td>
                <td
                  className={`px-4 py-4 text-right font-bold tabular-nums ${
                    transaction.type === "income"
                      ? "text-green-500"
                      : "text-red-400"
                  }`}
                >
                  {transaction.price.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </td>
                <td className="px-4 py-4">{transaction.category}</td>
                <td className="px-4 py-4 tabular-nums">
                  {new Date(transaction.createdAt).toLocaleDateString("pt-BR")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
