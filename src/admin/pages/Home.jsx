import React, { useState } from "react";
import { useContent } from "../ContentContext.jsx";
import { ImageUpload } from "../components/CmsUi.jsx";
import "../css/Home.css";

function InputField({ label, value, onChange, textarea }) {
  return (
    <div className="cms-field">
      <label>{label}</label>
      {textarea ? (
        <textarea
          rows="3"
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

function Home() {
  const { content, updateSection, resetContent } = useContent();

  const [draft, setDraft] = useState(content);
  const [saved, setSaved] = useState(false);

  const set = (section, field, value) => {
    setDraft((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const setListItem = (section, key, index, field, value) => {
    setDraft((prev) => {
      const items = [...prev[section][key]];
      items[index] = { ...items[index], [field]: value };
      return {
        ...prev,
        [section]: { ...prev[section], [key]: items },
      };
    });
  };

  const addListItem = (section, key) => {
    setDraft((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: [...prev[section][key], {}],
      },
    }));
  };

  const removeListItem = (section, key, index) => {
    setDraft((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: prev[section][key].filter((_, i) => i !== index),
      },
    }));
  };

  const handleSave = () => {
    updateSection("hero", draft.hero);
    updateSection("resume", draft.resume);
    updateSection("services", draft.services);
    updateSection("skills", draft.skills);
    updateSection("company", draft.company);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    resetContent();
    setDraft(content);
  };

  return (
    <div className="cms-page">
      <div className="cms-actions">
        <h2>Home Page Content</h2>

        <div>
          <button className="cms-btn reset" onClick={handleReset}>
            Reset Defaults
          </button>

          <button className="cms-btn save" onClick={handleSave}>
            {saved ? "Saved ✓" : "Save Changes"}
          </button>
        </div>
      </div>

      <p className="cms-note">
        Mabadiliko haya yanaonyeshwa mara moja kwenye{" "}
        <strong>public home page</strong> (data imehifadhiwa kwa localStorage).
      </p>

      {/* ================= HERO ================= */}
      <section className="cms-section">
        <h3>Hero Section</h3>

        <div className="cms-grid">
          <InputField
            label="Background Text"
            value={draft.hero.bgText}
            onChange={(v) => set("hero", "bgText", v)}
          />
          <InputField
            label="Title Line 1"
            value={draft.hero.titleLine1}
            onChange={(v) => set("hero", "titleLine1", v)}
          />
          <InputField
            label="Title Line 2"
            value={draft.hero.titleLine2}
            onChange={(v) => set("hero", "titleLine2", v)}
          />
          <InputField
            label="Title Line 3"
            value={draft.hero.titleLine3}
            onChange={(v) => set("hero", "titleLine3", v)}
          />
          <div className="cms-field cms-full">
            <label>Description</label>
            <textarea
              rows="3"
              value={draft.hero.description}
              onChange={(e) => set("hero", "description", e.target.value)}
            />
          </div>
          <InputField
            label="Button Text"
            value={draft.hero.button}
            onChange={(v) => set("hero", "button", v)}
          />
          <div className="cms-field cms-full">
            <ImageUpload
              label="Hero Image"
              value={draft.hero.image}
              onChange={(v) => set("hero", "image", v)}
            />
          </div>
        </div>
      </section>

      {/* ================= RESUME ================= */}
      <section className="cms-section">
        <h3>Resume Section</h3>

        <div className="cms-grid">
          <InputField
            label="Label"
            value={draft.resume.label}
            onChange={(v) => set("resume", "label", v)}
          />
          <InputField
            label="Title"
            value={draft.resume.titlePrefix}
            onChange={(v) => set("resume", "titlePrefix", v)}
          />
          <InputField
            label="Title Highlight"
            value={draft.resume.titleHighlight}
            onChange={(v) => set("resume", "titleHighlight", v)}
          />
          <InputField
            label="Title Ending"
            value={draft.resume.titleSuffix}
            onChange={(v) => set("resume", "titleSuffix", v)}
          />
          <div className="cms-field cms-full">
            <ImageUpload
              label="Resume Circle Image"
              value={draft.resume.image}
              onChange={(v) => set("resume", "image", v)}
            />
          </div>
        </div>

        <div className="cms-list">
          <div className="cms-list-header">
            <h4>Experience Items</h4>
            <button
              className="cms-btn add"
              onClick={() => addListItem("resume", "experiences")}
            >
              + Add
            </button>
          </div>

          {draft.resume.experiences.map((exp, i) => (
            <div className="cms-list-item" key={i}>
              <InputField
                label="Date"
                value={exp.date || ""}
                onChange={(v) =>
                  setListItem("resume", "experiences", i, "date", v)
                }
              />
              <InputField
                label="Title"
                value={exp.title || ""}
                onChange={(v) =>
                  setListItem("resume", "experiences", i, "title", v)
                }
              />
              <InputField
                label="Company"
                value={exp.company || ""}
                onChange={(v) =>
                  setListItem("resume", "experiences", i, "company", v)
                }
              />
              <button
                className="cms-remove"
                onClick={() =>
                  removeListItem("resume", "experiences", i)
                }
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="cms-section">
        <h3>Services Section</h3>

        <div className="cms-grid">
          <InputField
            label="Label"
            value={draft.services.label}
            onChange={(v) => set("services", "label", v)}
          />
          <InputField
            label="Title"
            value={draft.services.titlePrefix}
            onChange={(v) => set("services", "titlePrefix", v)}
          />
          <InputField
            label="Title Highlight"
            value={draft.services.titleHighlight}
            onChange={(v) => set("services", "titleHighlight", v)}
          />
          <InputField
            label="Title Ending"
            value={draft.services.titleSuffix}
            onChange={(v) => set("services", "titleSuffix", v)}
          />
        </div>

        <div className="cms-list">
          <div className="cms-list-header">
            <h4>Service Items</h4>
            <button
              className="cms-btn add"
              onClick={() => addListItem("services", "services")}
            >
              + Add
            </button>
          </div>

          {draft.services.services.map((svc, i) => (
            <div className="cms-list-item" key={i}>
              <InputField
                label="Number"
                value={svc.number || ""}
                onChange={(v) =>
                  setListItem("services", "services", i, "number", v)
                }
              />
              <InputField
                label="Title"
                value={svc.title || ""}
                onChange={(v) =>
                  setListItem("services", "services", i, "title", v)
                }
              />
              <div className="cms-field">
                <label>Description</label>
                <textarea
                  rows="2"
                  value={svc.description || ""}
                  onChange={(e) =>
                    setListItem(
                      "services",
                      "services",
                      i,
                      "description",
                      e.target.value
                    )
                  }
                />
              </div>
              <button
                className="cms-remove"
                onClick={() =>
                  removeListItem("services", "services", i)
                }
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SKILLS ================= */}
      <section className="cms-section">
        <h3>Skills Section</h3>

        <div className="cms-grid">
          <InputField
            label="Label"
            value={draft.skills.label}
            onChange={(v) => set("skills", "label", v)}
          />
          <InputField
            label="Title"
            value={draft.skills.titlePrefix}
            onChange={(v) => set("skills", "titlePrefix", v)}
          />
          <InputField
            label="Title Highlight"
            value={draft.skills.titleHighlight}
            onChange={(v) => set("skills", "titleHighlight", v)}
          />
          <InputField
            label="Button Text"
            value={draft.skills.button}
            onChange={(v) => set("skills", "button", v)}
          />
          <div className="cms-field cms-full">
            <label>Description</label>
            <textarea
              rows="3"
              value={draft.skills.description}
              onChange={(e) => set("skills", "description", e.target.value)}
            />
          </div>
        </div>

        <div className="cms-list">
          <div className="cms-list-header">
            <h4>Skill Items</h4>
            <button
              className="cms-btn add"
              onClick={() => addListItem("skills", "skills")}
            >
              + Add
            </button>
          </div>

          {draft.skills.skills.map((skill, i) => (
            <div className="cms-list-item" key={i}>
              <InputField
                label="Name"
                value={skill.name || ""}
                onChange={(v) => setListItem("skills", "skills", i, "name", v)}
              />
              <InputField
                label="Level"
                value={skill.level || ""}
                onChange={(v) => setListItem("skills", "skills", i, "level", v)}
              />
              <InputField
                label="Icon"
                value={skill.icon || ""}
                onChange={(v) => setListItem("skills", "skills", i, "icon", v)}
              />
              <button
                className="cms-remove"
                onClick={() => removeListItem("skills", "skills", i)}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ================= COMPANY / CLIENTS ================= */}
      <section className="cms-section">
        <h3>Clients Section</h3>

        <div className="cms-list">
          <div className="cms-list-header">
            <h4>Client Items</h4>
            <button
              className="cms-btn add"
              onClick={() => addListItem("company", "clients")}
            >
              + Add
            </button>
          </div>

          {draft.company.clients.map((client, i) => (
            <div className="cms-list-item" key={i}>
              <InputField
                label="Short Name"
                value={client.name || ""}
                onChange={(v) => setListItem("company", "clients", i, "name", v)}
              />
              <InputField
                label="Full Name"
                value={client.fullName || ""}
                onChange={(v) =>
                  setListItem("company", "clients", i, "fullName", v)
                }
              />
              <button
                className="cms-remove"
                onClick={() => removeListItem("company", "clients", i)}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;