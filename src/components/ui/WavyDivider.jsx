export function WavyDivider({ className = '' }) {
  return (
    <div className={`wavy-divider ${className}`} style={{
      width: '100%',
      height: '20px',
      backgroundImage: `url('data:image/svg+xml;utf8,<svg viewBox="0 0 100 20" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><path d="M0,10 Q25,20 50,10 T100,10" fill="none" stroke="%23FFE4FA" stroke-width="2"/></svg>')`,
      backgroundSize: '100px 20px',
      margin: 'var(--spacing-lg) 0'
    }}></div>
  );
}

export function WavyDividerSmall({ className = '' }) {
  return (
    <div className={`wavy-divider-small ${className}`} style={{
      width: '100%',
      height: '10px',
      backgroundImage: `url('data:image/svg+xml;utf8,<svg viewBox="0 0 100 10" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><path d="M0,5 Q25,10 50,5 T100,5" fill="none" stroke="%23FFE4FA" stroke-width="2"/></svg>')`,
      backgroundSize: '50px 10px',
      margin: 'var(--spacing-md) 0'
    }}></div>
  );
}
