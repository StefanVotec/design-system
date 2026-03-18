export function PageHeader({ title }: { title: string }) {
  return (
    <div style={{
      padding: "16px",
      borderBottom: "1px solid #eee",
      fontSize: "20px",
      fontWeight: "bold"
    }}>
      {title}
    </div>
  );
}
