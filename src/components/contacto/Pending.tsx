/** "(a confirmar)" after data still to be confirmed with the winery; shown only in dev. */
function Pending({ className }: { className?: string }) {
  if (!import.meta.env.DEV) return null;
  return <span className={className}> (a confirmar)</span>;
}

export default Pending;
