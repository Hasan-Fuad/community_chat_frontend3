export default function InputField({ label, placeholder, type = "text", name, value, onChange }) {
    return (
        <label className="form-group">
            {label}
            <input type={type} name={name} placeholder={placeholder} value={value} onChange={onChange} required />
        </label>
    );
}