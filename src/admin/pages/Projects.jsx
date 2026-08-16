import React, { useState } from "react";
import { useContent } from "../ContentContext.jsx";
import {
  EditorPage,
  EditorSection,
  InputField,
  ListEditor,
  ImageUpload,
} from "../components/CmsUi.jsx";

function Projects() {
  const { content, updateSection, resetContent } = useContent();
  const [draft, setDraft] = useState(content.projects);
  const [saved, setSaved] = useState(false);

  const set = (field, value) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
  };

  const setListItem = (index, field, value) => {
    setDraft((prev) => {
      const items = [...prev.projects];
      items[index] = { ...items[index], [field]: value };
      return { ...prev, projects: items };
    });
  };

  const addItem = () => {
    setDraft((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        { id: prev.projects.length + 1 },
      ],
    }));
  };

  const removeItem = (index) => {
    setDraft((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index),
    }));
  };

  const handleSave = () => {
    updateSection("projects", draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    resetContent();
    setDraft(content.projects);
  };

  return (
    <EditorPage
      title="Projects Page Content"
      note="Mabadiliko haya yanaonyeshwa kwenye public Projects page."
      onSave={handleSave}
      onReset={handleReset}
      saved={saved}
    >
      <EditorSection title="Page Header">
        <div className="cms-grid">
          <InputField
            label="Page Title"
            value={draft.pageTitle}
            onChange={(v) => set("pageTitle", v)}
          />
        </div>
      </EditorSection>

      <EditorSection title="Project Items">
        <ListEditor
          items={draft.projects}
          onAdd={addItem}
          onRemove={removeItem}
          renderItem={(p, i) => (
            <>
              <InputField
                label="Title"
                value={p.title || ""}
                onChange={(v) => setListItem(i, "title", v)}
              />
              <InputField
                label="Category"
                value={p.category || ""}
                onChange={(v) => setListItem(i, "category", v)}
              />
              <ImageUpload
                label="Project Image"
                value={p.image || ""}
                onChange={(v) => setListItem(i, "image", v)}
              />
            </>
          )}
        />
      </EditorSection>
    </EditorPage>
  );
}

export default Projects;