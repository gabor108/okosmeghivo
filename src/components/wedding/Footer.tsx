export function Footer({
  brideName,
  groomName,
}: {
  brideName: string;
  groomName: string;
}) {
  return (
    <footer className="px-6 py-12 text-center">
      <p className="font-serif text-2xl text-forest">
        {brideName} <span className="italic text-sage">&amp;</span> {groomName}
      </p>
    </footer>
  );
}
