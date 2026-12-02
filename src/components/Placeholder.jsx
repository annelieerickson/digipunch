export default function Placeholder({ title, note }) {
  return (
    <section className="placeholder">
      <h2>{title}</h2>
      <p>{note}</p>
    </section>
  );
}
