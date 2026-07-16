export function RotateDeviceOverlay() {
  return (
    <div className="rotate-overlay" role="status">
      <div className="rotate-card">
        <div className="rotate-phone" aria-hidden="true" />
        <strong>Tournez votre téléphone</strong>
        <span>Ascension se joue en mode paysage.</span>
      </div>
    </div>
  );
}
