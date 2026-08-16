import React, { useState } from "react";
import { useContent } from "../ContentContext.jsx";
import {
  EditorPage,
  EditorSection,
  InputField,
} from "../components/CmsUi.jsx";

function Settings() {
  const { content, updateSection, resetContent } = useContent();
  const [draft, setDraft] = useState(content.settings);
  const [saved, setSaved] = useState(false);

  const set = (field, value) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
  };

  const setSocial = (field, value) => {
    setDraft((prev) => ({
      ...prev,
      socials: { ...prev.socials, [field]: value },
    }));
  };

  const handleSave = () => {
    updateSection("settings", draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    resetContent();
    setDraft(content.settings);
  };

  return (
    <EditorPage
      title="Settings"
      note="Mipangilio ya jumla ya site."
      onSave={handleSave}
      onReset={handleReset}
      saved={saved}
    >
      <EditorSection title="Site Information">
        <div className="cms-grid">
          <InputField
            label="Site Name"
            value={draft.siteName}
            onChange={(v) => set("siteName", v)}
          />
          <InputField
            label="Site Title"
            value={draft.siteTitle}
            onChange={(v) => set("siteTitle", v)}
          />
          <InputField
            label="Contact Email"
            value={draft.contactEmail}
            onChange={(v) => set("contactEmail", v)}
          />
          <InputField
            label="Contact Phone"
            value={draft.contactPhone}
            onChange={(v) => set("contactPhone", v)}
          />
          <div className="cms-field cms-full">
            <label>Address</label>
            <input
              type="text"
              value={draft.address}
              onChange={(e) => set("address", e.target.value)}
            />
          </div>
        </div>
      </EditorSection>

      <EditorSection title="Social Links">
        <div className="cms-grid">
          <InputField
            label="Facebook"
            value={draft.socials.facebook}
            onChange={(v) => setSocial("facebook", v)}
          />
          <InputField
            label="Twitter"
            value={draft.socials.twitter}
            onChange={(v) => setSocial("twitter", v)}
          />
          <InputField
            label="LinkedIn"
            value={draft.socials.linkedin}
            onChange={(v) => setSocial("linkedin", v)}
          />
          <InputField
            label="Instagram"
            value={draft.socials.instagram}
            onChange={(v) => setSocial("instagram", v)}
          />
        </div>
      </EditorSection>
    </EditorPage>
  );
}

export default Settings;