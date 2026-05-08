import './Blobs.css';

export function Blob({ color = 'primary', className = '', style = {} }) {
  return (
    <div 
      className={`blob blob-${color} ${className}`} 
      style={style}
    ></div>
  );
}
