export default function Loader({ label = 'Loading...' }) {
  return (
    <div style={{ padding: '2rem 0', textAlign: 'center', color: 'var(--color-text-muted)' }}>
      {label}
    </div>
  );
}
