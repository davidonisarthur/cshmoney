import { TransactionsProvider } from "./contexts/TransactionsProvider";
import { Transactions } from "./pages/Transactions";

export default function App() {
  return (
    <>
      <TransactionsProvider>
        <Transactions />
      </TransactionsProvider>
    </>
  );
}
