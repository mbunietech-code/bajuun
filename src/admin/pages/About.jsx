import React, { useState } from "react";
import { useContent } from "../ContentContext.jsx";
import {
  EditorPage,
  EditorSection,
  InputField,
  ImageUpload,
} from "../components/CmsUi.jsx";

function About() {
  const { content, updateSection, resetContent } = useContent();
  const [draft, setDraft] = useState(content.about);
  const [saved, setSaved] = useState(false);

  const set = (field, value) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
  };

  const setArrayItem = (key, index, value) => {
    setDraft((prev) => {
      const arr = [...prev[key]];
      arr[index] = value;
      return { ...prev, [key]: arr };
    });
  };

  const addArrayItem = (key) => {
    setDraft((prev) => ({ ...prev, [key]: [...prev[key], ""] }));
  };

  const removeArrayItem = (key, index) => {
    setDraft((prev) => ({
      ...prev,
      [key]: prev[key].filter((_, i) => i !== index),
    }));
  };

  const handleSave = () => {
    updateSection("about", draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    resetContent();
    setDraft(content.about);
  };

  const renderStringList = (label, key) => (
    <div className="cms-list">
      <div className="cms-list-header">
        <h4>{label}</h4>
        <button
          className="cms-btn add"
          onClick={() => addArrayItem(key)}
        >
          + Add
        </button>
      </div>

      {draft[key].map((item, i) => (
        <div className="cms-list-item" key={i}>
          <div className="cms-field">
            <label>Item</label>
            <input
              type="text"
              value={item}
              onChange={(e) => setArrayItem(key, i, e.target.value)}
            />
          </div>
          <button
            className="cms-remove"
            onClick={() => removeArrayItem(key, i)}
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );

  return (
    <EditorPage
      title="About Page Content"
      note="Mabadiliko haya yanaonyeshwa kwenye public About page."
      onSave={handleSave}
      onReset={handleReset}
      saved={saved}
    >
      <EditorSection title="Page Heading">
        <div className="cms-grid">
          <InputField
            label="Heading Top Text"
            value={draft.headingTop}
            onChange={(v) => set("headingTop", v)}
          />
          <InputField
            label="Heading Title"
            value={draft.headingTitle}
            onChange={(v) => set("headingTitle", v)}
          />
          <InputField
            label="Heading Strong"
            value={draft.headingStrong}
            onChange={(v) => set("headingStrong", v)}
          />
          <div className="cms-field cms-full">
            <ImageUpload
              label="About Image"
              value={draft.image}
              onChange={(v) => set("image", v)}
            />
          </div>
        </div>
      </EditorSection>

      <EditorSection title="About Content">
        <div className="cms-grid">
          <InputField
            label="Label"
            value={draft.label}
            onChange={(v) => set("label", v)}
          />
          <InputField
            label="Title"
            value={draft.titlePrefix}
            onChange={(v) => set("titlePrefix", v)}
          />
          <InputField
            label="Title Highlight"
            value={draft.titleHighlight}
            onChange={(v) => set("titleHighlight", v)}
          />
          <InputField
            label="Title Highlight 2"
            value={draft.titleHighlight2}
            onChange={(v) => set("titleHighlight2", v)}
          />
          <InputField
            label="Title Ending"
            value={draft.titleSuffix}
            onChange={(v) => set("titleSuffix", v)}
          />
          <div className="cms-field cms-full">
            <label>Description 1</label>
            <textarea
              rows="3"
              value={draft.description1}
              onChange={(e) => set("description1", e.target.value)}
            />
          </div>
          <div className="cms-field cms-full">
            <label>Description 2</label>
            <textarea
              rows="3"
              value={draft.description2}
              onChange={(e) => set("description2", e.target.value)}
            />
          </div>
        </div>
      </EditorSection>

      <EditorSection title="Skills List">
        <div className="cms-grid">
          <div>{renderStringList("Left Column", "skillsLeft")}</div>
          <div>{renderStringList("Right Column", "skillsRight")}</div>
        </div>
      </EditorSection>

      <EditorSection title="Experience Cards">
        <div className="cms-grid">
          <InputField
            label="Role 1"
            value={draft.role1}
            onChange={(v) => set("role1", v)}
          />
          <InputField
            label="Role 2"
            value={draft.role2}
            onChange={(v) => set("role2", v)}
          />
          <InputField
            label="Role 3"
            value={draft.role3}
            onChange={(v) => set("role3", v)}
          />
          <InputField
            label="Badge Years"
            value={draft.badgeYears}
            onChange={(v) => set("badgeYears", v)}
          />
        </div>

        <div className="cms-list">
          <div className="cms-list-header">
            <h4>Badge Text</h4>
            <button
              className="cms-btn add"
              onClick={() => addArrayItem("badgeText")}
            >
              + Add
            </button>
          </div>

          {draft.badgeText.map((item, i) => (
            <div className="cms-list-item" key={i}>
              <div className="cms-field">
                <label>Text</label>
                <input
                  type="text"
                  value={item}
                  onChange={(e) => setArrayItem("badgeText", i, e.target.value)}
                />
              </div>
              <button
                className="cms-remove"
                onClick={() => removeArrayItem("badgeText", i)}
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        <div className="cms-grid">
          <InputField
            label="Button Text"
            value={draft.button}
            onChange={(v) => set("button", v)}
          />
        </div>
      </EditorSection>
    </EditorPage>
  );
}

export default About;