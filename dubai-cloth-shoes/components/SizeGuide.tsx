const adult = [
  ["36", "3.5", "22.5"],
  ["37", "4", "23.0"],
  ["38", "5", "23.5"],
  ["39", "6", "24.5"],
  ["40", "6.5", "25.0"],
  ["41", "7.5", "25.5"],
  ["42", "8", "26.5"],
  ["43", "9", "27.0"],
  ["44", "10", "27.5"],
  ["45", "11", "28.5"],
];

const kids = [
  ["28", "10", "17.5"],
  ["29", "11", "18.2"],
  ["30", "11.5", "19.0"],
  ["31", "12.5", "19.6"],
  ["32", "13", "20.3"],
  ["33", "1", "21.0"],
  ["34", "2", "21.6"],
  ["35", "3", "22.2"],
];

export default function SizeGuide({ kidsSizes }: { kidsSizes: boolean }) {
  const rows = kidsSizes ? kids : adult;
  return (
    <div className="mt-3 rounded-xl border border-ink/10 bg-mist p-3 text-sm">
      <p className="font-semibold text-ink">{kidsSizes ? "Kids' shoe size guide" : "Shoe size guide"}</p>
      <p className="mt-1 text-xs text-ink/65">
        Stand on a sheet of paper, mark your longest toe and heel, then measure the gap in cm. Sizes are approximate and vary by style.
        If you are between sizes, choose the larger one.
      </p>
      <table className="mt-2 w-full text-center text-xs">
        <thead>
          <tr className="text-ink/60">
            <th className="py-1 font-medium">EU size</th>
            <th className="py-1 font-medium">UK size</th>
            <th className="py-1 font-medium">Foot length (cm)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([eu, uk, cm]) => (
            <tr key={eu} className="border-t border-ink/10">
              <td className="py-1 font-semibold">{eu}</td>
              <td className="py-1">{uk}</td>
              <td className="py-1">{cm}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
