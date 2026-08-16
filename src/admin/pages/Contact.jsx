import React, { useState } from "react";
import { useContent } from "../ContentContext.jsx";
import {
  EditorPage,
  EditorSection,
  InputField,
} from "../components/CmsUi.jsx";

function Contact() {
  const { content, updateSection, resetContent } = useContent();
  const [draft, setDraft] = useState(content.contact);
  const [saved, setSaved] = useState(false);

  const set = (field, value) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
  };

  const setAddress = (index, value) => {
    setDraft((prev) => {
      const address = [...prev.address];
      address[index] = value;
      return { ...prev, address };
    });
  };

  const setPlaceholder = (field, value) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    updateSection("contact", draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    resetContent();
    setDraft(content.contact);
  };

  return (
    <EditorPage
      title="Contact Page Content"
      note="Mabadiliko haya yanaonyeshwa kwenye public Contact page."
      onSave={handleSave}
      onReset={handleReset}
      saved={saved}
    >
      <EditorSection title="Page Heading">
        <div className="cms-grid">
          <InputField
            label="Page Title"
            value={draft.pageTitle}
            onChange={(v) => set("pageTitle", v)}
          />
          <InputField
            label="Small Title"
            value={draft.smallTitle}
            onChange={(v) => set("smallTitle", v)}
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
          <div className="cms-field cms-full">
            <label>Description</label>
            <textarea
              rows="3"
              value={draft.description}
              onChange={(e) => set("description", e.target.value)}
            />
          </div>
        </div>
      </EditorSection>

      <EditorSection title="Office Info">
        <div className="cms-grid">
          <InputField
            label="Office Heading"
            value={draft.officeHeading}
            onChange={(v) => set("officeHeading", v)}
          />
          <InputField
            label="Email"
            value={draft.email}
            onChange={(v) => set("email", v)}
          />
          <InputField
            label="Phone"
            value={draft.phone}
            onChange={(v) => set("phone", v)}
          />
          <InputField
            label="Follow Heading"
            value={draft.followHeading}
            onChange={(v) => set("followHeading", v)}
          />
        </div>

        <div className="cms-list">
          <div className="cms-list-header">
            <h4>Address Line</h4>
          </div>
          {draft.address.map((line, i) => (
            <div className="cms-list-item" key={i}>
              <div className="cms-field">
                <label>Line {i + 1}</label>
                <input
                  type="text"
                  value={line}
                  onChange={(e) => setAddress(i, e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>
      </EditorSection>

      <EditorSection title="Form">
        <div className="cms-grid">
          <InputField
            label="Button Text"
            value={draft.formHeading}
            onChange={(v) => set("formHeading", v)}
          />
          <InputField
            label="Name Placeholder"
            value={draft.namePlaceholder}
            onChange={(v) => setPlaceholder("namePlaceholder", v)}
          />
          <InputField
            label="Email Placeholder"
            value={draft.emailPlaceholder}
            onChange={(v) => setPlaceholder("emailPlaceholder", v)}
          />
          <InputField
            label="Phone Placeholder"
            value={draft.phonePlaceholder}
            onChange={(v) => setPlaceholder("phonePlaceholder", v)}
          />
          <InputField
            label="Subject Placeholder"
            value={draft.subjectPlaceholder}
            onChange={(v) => setPlaceholder("subjectPlaceholder", v)}
          />
          <InputField
            label="Message Placeholder"
            value={draft.messagePlaceholder}
            onChange={(v) => setPlaceholder("messagePlaceholder", v)}
          />
        </div>
      </EditorSection>
    </EditorPage>
  );
}

export default Contact;