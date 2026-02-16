import "../globalStyles.css";
export default function rootLAyout({ children }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}
