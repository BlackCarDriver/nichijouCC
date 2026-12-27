export default function SiteFooter({ overlay = false }: { overlay?: boolean }) {
  return (
    <footer className={`scene-footer${overlay ? ' scene-footer--overlay' : ''}`}>
      <p className="footer-copy">
        <span className="footer-brand">日常 × Nichijou</span>
        <span className="footer-note">平凡的每一天，也有不平凡的快乐！</span>
      </p>
    </footer>
  )
}
