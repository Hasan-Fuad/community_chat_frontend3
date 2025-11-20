import "./textarea.styles.css";

export default function ({placeholder}) {
    return (
        <div className="textareaContainer">
            <textarea placeholder={placeholder}></textarea>
        </div>
    )
}