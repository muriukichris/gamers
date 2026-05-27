function BookmakerBalances() {
  const balances = [
    { name: "Betika", balance: 120000 },
    { name: "SportPesa", balance: 98000 },
    { name: "Odibets", balance: 76000 },
    { name: "Mozzart Bet", balance: 54000 },
    { name: "Betway", balance: 60000 },
    { name: "1xBet", balance: 43000 },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-slate-900 p-6 shadow-xl">
        <h2 className="text-xl font-semibold text-white">Bookmaker Balances</h2>
        <p className="mt-2 text-slate-400">Monitor exposure and available funds on the bookmakers you use.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {balances.map((balance) => (
          <div key={balance.name} className="rounded-3xl bg-slate-900 p-6 shadow-xl">
            <p className="text-sm text-slate-400">{balance.name}</p>
            <p className="mt-3 text-3xl font-semibold text-white">KES {balance.balance.toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookmakerBalances;
