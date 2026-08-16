import React, { useState } from "react";
import { useContent } from "../ContentContext.jsx";
import {
  EditorPage,
  EditorSection,
  InputField,
  ListEditor,
  ImageUpload,
} from "../components/CmsUi.jsx";

function Service() {
  const { content, updateSection, resetContent } = useContent();
  const [draft, setDraft] = useState(content.service);
  const [saved, setSaved] = useState(false);

  const set = (field, value) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
  };

  const setListItem = (index, field, value) => {
    setDraft((prev) => {
      const items = [...prev.services];
      items[index] = { ...items[index], [field]: value };
      return { ...prev, services: items };
    });
  };

  const addItem = () => {
    setDraft((prev) => ({
      ...prev,
      services: [...prev.services, {}],
    }));
  };

  const removeItem = (index) => {
    setDraft((prev) => ({
      ...prev,
      services: prev.services.filter((_, i) => i !== index),
    }));
  };

  const handleSave = () => {
    updateSection("service", draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    resetContent();
    setDraft(content.service);
  };

  return (
    <EditorPage
      title="Service Page Content"
      note="Mabadiliko haya yanaonyeshwa kwenye public Service page."
      onSave={handleSave}
      onReset={handleReset}
      saved={saved}
    >
      <EditorSection title="Page Header">
        <div className="cms-grid">
          <InputField
            label="Page Title"
            value={draft.heroTitle}
            onChange={(v) => set("heroTitle", v)}
          />
        </div>
      </EditorSection>

      <EditorSection title="Service Intro">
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
            label="Title Ending"
            value={draft.titleSuffix}
            onChange={(v) => set("titleSuffix", v)}
          />
          <div className="cms-field cms-full">
            <label>Description</label>
            <textarea
              rows="3"
              value={draft.description}
              onChange={(e) => set("description", e.target.value)}
            />
          </div>
          <InputField
            label="Button Text"
            value={draft.button}
            onChange={(v) => set("button", v)}
          />
        </div>

        <div className="cms-grid" style={{ marginTop: "16px" }}>
          <ImageUpload
            label="Main Image"
            value={draft.imageMain}
            onChange={(v) => set("imageMain", v)}
          />
          <ImageUpload
            label="Small Image"
            value={draft.imageSmall}
            onChange={(v) => set("imageSmall", v)}
          />
        </div>
      </EditorSection>

      <EditorSection title="Features">
        <ListEditor
          items={draft.features}
          onAdd={() => setDraft((prev) => ({ ...prev, features: [...prev.features, ""] }))}
          onRemove={(i) =>
            setDraft((prev) => ({
              ...prev,
              features: prev.features.filter((_, x) => x !== i),
            }))
          }
          renderItem={(item, i) => (
            <div className="cms-field">
              <label>Feature</label>
              <input
                type="text"
                value={item}
                onChange={(e) =>
                  setDraft((prev) => {
                    const features = [...prev.features];
                    features[i] = e.target.value;
                    return { ...prev, features };
                  })
                }
              />
              <input
                type="hidden"
                value={item}
                onChange={(e) => setListItem(i, "unused", e.target.value)}
              />
            </div>
          )}
        />
      </EditorSection>

      <EditorSection title="Service List">
        <ListEditor
          items={draft.services}
          onAdd={addItem}
          onRemove={removeItem}
          renderItem={(svc, i) => (
            <>
              <InputField
                label="Number"
                value={svc.number || ""}
                onChange={(v) => setListItem(i, "number", v)}
              />
              <InputField
                label="Title"
                value={svc.title || ""}
                onChange={(v) => setListItem(i, "title", v)}
              />
              <div className="cms-field">
                <label>Description</label>
                <textarea
                  rows="2"
                  value={svc.description || ""}
                  onChange={(e) => setListItem(i, "description", e.target.value)}
                />
              </div>
            </>
          )}
        />
      </EditorSection>
    </EditorPage>
  );
}

export default Service;