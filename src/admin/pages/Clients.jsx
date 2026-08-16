import React, { useState } from "react";
import { useContent } from "../ContentContext.jsx";
import {
  EditorPage,
  EditorSection,
  InputField,
  ListEditor,
} from "../components/CmsUi.jsx";

function Clients() {
  const { content, updateSection, resetContent } = useContent();
  const [draft, setDraft] = useState(content.clients);
  const [saved, setSaved] = useState(false);

  const setListItem = (index, field, value) => {
    setDraft((prev) => {
      const items = [...prev];
      items[index] = { ...items[index], [field]: value };
      return items;
    });
  };

  const addItem = () => {
    setDraft((prev) => [...prev, {}]);
  };

  const removeItem = (index) => {
    setDraft((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    updateSection("clients", draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    resetContent();
    setDraft(content.clients);
  };

  return (
    <EditorPage
      title="Clients"
      note="Orodha ya clients inayoweza kubadilishwa."
      onSave={handleSave}
      onReset={handleReset}
      saved={saved}
    >
      <EditorSection title="Client List">
        <ListEditor
          items={draft}
          onAdd={addItem}
          onRemove={removeItem}
          renderItem={(client, i) => (
            <>
              <InputField
                label="Name"
                value={client.name || ""}
                onChange={(v) => setListItem(i, "name", v)}
              />
              <InputField
                label="Email"
                value={client.email || ""}
                onChange={(v) => setListItem(i, "email", v)}
              />
              <InputField
                label="Phone"
                value={client.phone || ""}
                onChange={(v) => setListItem(i, "phone", v)}
              />
              <InputField
                label="Project"
                value={client.project || ""}
                onChange={(v) => setListItem(i, "project", v)}
              />
            </>
          )}
        />
      </EditorSection>
    </EditorPage>
  );
}

export default Clients;