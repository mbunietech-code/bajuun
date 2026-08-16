import React, { useState } from "react";
import { useContent } from "../ContentContext.jsx";
import { EditorPage, EditorSection } from "../components/CmsUi.jsx";
import "../css/Colours.css";

function Colours() {
  const { content, updateSection } = useContent();
  const [draft, setDraft] = useState(content.colors || {});
  const [saved, setSaved] = useState(false);

  const set = (field, value) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    updateSection("colors", draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const liveStyle = (field) => {
    if (field === "navAccent") {
      return {
        "--nav-accent": draft.navAccent,
        "--preview-fallback": draft.navAccent,
      };
    }
    if (field === "accentHover") {
      return {
        "--accent-hover": draft.accentHover,
        "--preview-fallback": draft.accentHover,
      };
    }
    if (field === "sidebarBg") {
      return {
        "--sidebar-bg": draft.sidebarBg,
        "--preview-fallback": draft.sidebarBg,
      };
    }
    if (field === "danger") {
      return {
        "--danger": draft.danger,
        "--preview-fallback": draft.danger,
      };
    }
    return {
      "--accent": draft.accent,
      "--preview-fallback": draft.accent,
    };
  };

  const colours = [
    {
      field: "accent",
      key: "Accent (Kijani kikuu)",
      desc: "Rangi kuu inayotumika kwenye hero, buttons, highlights za site nzima.",
    },
    {
      field: "accentHover",
      key: "Accent Hover",
      desc: "Rangi ya accent inapobebwa (hover).",
    },
    {
      field: "navAccent",
      key: "Nav Accent (Bluu)",
      desc: "Rangi ya links ndani ya navigation bar.",
    },
    {
      field: "sidebarBg",
      key: "Admin Sidebar Background",
      desc: "Rangi ya background ya sidebar katika admin panel.",
    },
    {
      field: "danger",
      key: "Danger (Hofu/Delete)",
      desc: "Rangi ya delete na logout buttons.",
    },
  ];

  return (
    <EditorPage
      title="Colours"
      note="Dhibiti rangi za kila sehemu ya site moja kwa moja. Mabadiliko yanaonekana mara moja."
      onSave={handleSave}
      saved={saved}
    >
      <EditorSection title="Site Colours">
        <div className="colours-list">
          {colours.map(({ field, key, desc }) => (
            <div className="colours-item" key={field} style={liveStyle(field)}>
              <div className="colours-swatch-wrap">
                <div className="colours-preview" />
                <input
                  type="color"
                  className="colours-picker"
                  value={draft[field]}
                  onChange={(e) => set(field, e.target.value)}
                  aria-label={key}
                />
              </div>

              <div className="colours-info">
                <strong>{key}</strong>
                <span>{desc}</span>
                <code>{draft[field]}</code>
              </div>
            </div>
          ))}
        </div>
      </EditorSection>
    </EditorPage>
  );
}

export default Colours;