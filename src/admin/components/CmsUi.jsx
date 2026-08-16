import React, { useRef } from "react";
import "../css/Home.css";

export function InputField({ label, value, onChange, textarea, rows }) {
  return (
    <div className="cms-field">
      <label>{label}</label>
      {textarea ? (
        <textarea
          rows={rows || 3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  );
}

export function ImageUpload({ label, value, onChange }) {
  const fileRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      onChange(reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="cms-field">
      <label>{label}</label>

      <div className="cms-image-upload">
        {value ? (
          <img src={value} alt={label} className="cms-image-preview" />
        ) : (
          <div className="cms-image-empty">No image selected</div>
        )}

        <div className="cms-image-actions">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={(e) => handleFile(e.target.files[0])}
          />

          <button
            type="button"
            className="cms-btn add"
            onClick={() => fileRef.current?.click()}
          >
            Choose Image
          </button>

          {value && (
            <button
              type="button"
              className="cms-btn reset"
              onClick={() => onChange("")}
            >
              Remove
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function EditorPage({ title, note, onSave, onReset, saved, children }) {
  return (
    <div className="cms-page">
      <div className="cms-actions">
        <h2>{title}</h2>

        <div>
          <button className="cms-btn reset" onClick={onReset}>
            Reset Defaults
          </button>

          <button className="cms-btn save" onClick={onSave}>
            {saved ? "Saved ✓" : "Save Changes"}
          </button>
        </div>
      </div>

      {note && <p className="cms-note">{note}</p>}

      {children}
    </div>
  );
}

export function EditorSection({ title, children }) {
  return (
    <section className="cms-section">
      <h3>{title}</h3>
      {children}
    </section>
  );
}

export function ListEditor({
  items,
  onAdd,
  onRemove,
  renderItem,
}) {
  return (
    <div className="cms-list">
      <div className="cms-list-header">
        <h4>Items</h4>
        <button className="cms-btn add" onClick={onAdd}>
          + Add
        </button>
      </div>

      {items.map((item, i) => (
        <div className="cms-list-item" key={i}>
          {renderItem(item, i)}
          <button className="cms-remove" onClick={() => onRemove(i)}>
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}