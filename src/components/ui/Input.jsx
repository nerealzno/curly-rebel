import './Input.css';

export default function Input({ label, type = 'text', className = '', ...props }) {
  return (
    <div className={`input-group ${className}`}>
      {label && <label>{label}</label>}
      <input type={type} className="input-field" {...props} />
    </div>
  );
}
