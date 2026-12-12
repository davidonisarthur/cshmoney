import { Header } from "../../components/Header";
import { SearchForm } from "../../components/SearchForm";
import { Summary } from "../../components/Summary";

export function Transactions() {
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
            <tr className="border-b border-gray-4 text-text transition-colors hover:bg-gray-2">
              <td className="px-4 py-4 text-heading">
                Desenvolvimento de site
              </td>
              <td className="px-4 py-4 text-right font-bold tabular-nums text-green-500">
                R$ 12.000,00
              </td>
              <td className="px-4 py-4">Venda</td>
              <td className="px-4 py-4 tabular-nums">13/06/2026</td>
            </tr>

            <tr className="border-b border-gray-4 text-text transition-colors hover:bg-gray-2">
              <td className="px-4 py-4 text-heading">Aluguel do escritório</td>
              <td className="px-4 py-4 text-right font-bold tabular-nums text-red-400">
                R$ 2.500,00
              </td>
              <td className="px-4 py-4">Despesa</td>
              <td className="px-4 py-4 tabular-nums">10/06/2026</td>
            </tr>

            <tr className="border-b border-gray-4 text-text transition-colors hover:bg-gray-2">
              <td className="px-4 py-4 text-heading">
                Consultoria de marketing
              </td>
              <td className="px-4 py-4 text-right font-bold tabular-nums text-green-500">
                R$ 4.800,00
              </td>
              <td className="px-4 py-4">Venda</td>
              <td className="px-4 py-4 tabular-nums">08/06/2026</td>
            </tr>

            <tr className="border-b border-gray-4 text-text transition-colors hover:bg-gray-2">
              <td className="px-4 py-4 text-heading">Assinatura de software</td>
              <td className="px-4 py-4 text-right font-bold tabular-nums text-red-400">
                R$ 149,90
              </td>
              <td className="px-4 py-4">Despesa</td>
              <td className="px-4 py-4 tabular-nums">05/06/2026</td>
            </tr>

            <tr className="border-b border-gray-4 text-text transition-colors hover:bg-gray-2">
              <td className="px-4 py-4 text-heading">Manutenção de servidor</td>
              <td className="px-4 py-4 text-right font-bold tabular-nums text-red-400">
                R$ 780,00
              </td>
              <td className="px-4 py-4">Despesa</td>
              <td className="px-4 py-4 tabular-nums">02/06/2026</td>
            </tr>

            <tr className="border-b border-gray-4 text-text transition-colors hover:bg-gray-2">
              <td className="px-4 py-4 text-heading">Design de logotipo</td>
              <td className="px-4 py-4 text-right font-bold tabular-nums text-green-500">
                R$ 3.200,00
              </td>
              <td className="px-4 py-4">Venda</td>
              <td className="px-4 py-4 tabular-nums">30/05/2026</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
