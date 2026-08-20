import React, { useEffect, useState } from "react";
import {
  Eye,
  EyeOff,
  RefreshCw,
  Send,
  Wallet,
  Info,
} from "lucide-react";
import { getAuthToken } from "../ProtectedRoute.jsx";
import {
  apiGetSmsSettings,
  apiSaveSmsSettings,
  apiGetSmsBalance,
  apiTestSms,
} from "../api.js";
import "../css/Settings.css";

const EMPTY = {
  enabled: false,
  api_key: "",
  secret_key: "",
  sender_id: "BAJUUN",
  recipient: "",
};

function Settings() {
  const token = getAuthToken();

  const [draft, setDraft] = useState(EMPTY);
  const [showKey, setShowKey] = useState(false);
  const [showSecret, setShowSecret] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [saved, setSaved] = useState(false);
  const [notice, setNotice] = useState(null);
  const [balance, setBalance] = useState(null);
  const [balanceLoading, setBalanceLoading] = useState(false);

  const set = (field, value) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
  };

  const refreshBalance = async () => {
    setBalanceLoading(true);
    setNotice(null);

    try {
      const res = await apiGetSmsBalance(token);

      if (res.success && res.credit_balance !== null && res.credit_balance !== undefined) {
        setBalance(res);
      } else {
        setBalance(null);
        setNotice({ type: "error", text: res.error || "Could not load SMS balance." });
      }
    } catch (err) {
      setBalance(null);
      setNotice({ type: "error", text: err.message });
    } finally {
      setBalanceLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      try {
        const settings = await apiGetSmsSettings(token);
        setDraft((prev) => ({ ...prev, ...settings }));
      } catch (err) {
        setNotice({ type: "error", text: err.message });
      } finally {
        setLoaded(true);
      }
    })();
  }, [token]);

  useEffect(() => {
    if (loaded && draft.api_key && draft.secret_key && !balance) {
      refreshBalance();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded]);

  const validate = () => {
    if (!draft.api_key.trim()) return "API Key is required.";
    if (!draft.secret_key.trim()) return "Secret Key is required.";
    if (!draft.sender_id.trim()) return "Sender ID is required.";
    if (!draft.recipient.trim()) return "Recipient phone number is required.";
    return null;
  };

  const handleSave = async () => {
    const invalid = validate();
    if (invalid) {
      setNotice({ type: "error", text: invalid });
      return;
    }

    setSaving(true);
    setNotice(null);

    try {
      await apiSaveSmsSettings(draft, token);
      setSaved(true);
      setNotice({ type: "success", text: "SMS settings saved successfully." });
      setTimeout(() => setSaved(false), 2000);
      refreshBalance();
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleTest = async () => {
    const invalid = validate();
    if (invalid) {
      setNotice({ type: "error", text: invalid });
      return;
    }

    setTesting(true);
    setNotice(null);

    try {
      const res = await apiTestSms(draft, token);
      if (res.success) {
        setNotice({ type: "success", text: "Test SMS sent successfully." });
      } else {
        setNotice({ type: "error", text: res.error || "Test SMS failed to send." });
      }
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    } finally {
      setTesting(false);
    }
  };

  const formatBalance = () => {
    const value = Number(balance?.credit_balance);
    if (Number.isNaN(value)) return balance?.credit_balance;
    return value.toLocaleString(undefined, { maximumFractionDigits: 2 });
  };

  return (
    <div className="cms-page">
      <div className="cms-actions">
        <h2>Settings</h2>

        <div>
          <button className="cms-btn reset" onClick={handleTest} disabled={testing}>
            <Send size={14} />
            {testing ? "Sending..." : "Send Test SMS"}
          </button>

          <button className="cms-btn save" onClick={handleSave} disabled={saving}>
            {saved ? "Saved ✓" : saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>

      {notice && (
        <div className={`sms-notice ${notice.type}`}>
          {notice.text}
        </div>
      )}

      <section className="cms-section">
        <h3>Beem SMS</h3>

        <div className="sms-balance-card">
          <div className="sms-balance-left">
            <div className="sms-balance-icon">
              <Wallet size={18} />
            </div>

            <div>
              <span>SMS Balance</span>
              {balanceLoading ? (
                <strong className="sms-balance-loading">Loading...</strong>
              ) : balance ? (
                <strong>
                  {formatBalance()} <small>{balance.currency}</small>
                </strong>
              ) : (
                <strong className="sms-balance-empty">Not loaded</strong>
              )}
            </div>
          </div>

          <button
            className="sms-balance-refresh"
            onClick={refreshBalance}
            disabled={balanceLoading}
          >
            <RefreshCw size={15} className={balanceLoading ? "sms-spin" : ""} />
            Refresh
          </button>
        </div>

        <div className="cms-field">
          <label>Enable SMS Notifications</label>
          <div className="sms-toggle-row">
            <label className="sms-toggle">
              <input
                type="checkbox"
                checked={draft.enabled}
                onChange={(e) => set("enabled", e.target.checked)}
              />
              <span className="sms-toggle-track" />
            </label>

            <span className="sms-toggle-text">
              {draft.enabled
                ? "Send SMS to the recipient below whenever a visitor submits the contact form."
                : "SMS is currently disabled. No SMS will be sent."}
            </span>
          </div>
        </div>

        <div className="cms-field">
          <label>API Key</label>
          <div className="sms-password-wrap">
            <input
              type={showKey ? "text" : "password"}
              value={draft.api_key}
              onChange={(e) => set("api_key", e.target.value)}
              placeholder="Beem API key"
            />
            <button
              type="button"
              className="sms-toggle-visibility"
              onClick={() => setShowKey((prev) => !prev)}
              aria-label={showKey ? "Hide API key" : "Show API key"}
            >
              {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <div className="cms-field">
          <label>Secret Key</label>
          <div className="sms-password-wrap">
            <input
              type={showSecret ? "text" : "password"}
              value={draft.secret_key}
              onChange={(e) => set("secret_key", e.target.value)}
              placeholder="Beem secret key"
            />
            <button
              type="button"
              className="sms-toggle-visibility"
              onClick={() => setShowSecret((prev) => !prev)}
              aria-label={showSecret ? "Hide secret key" : "Show secret key"}
            >
              {showSecret ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <div className="cms-field">
          <label>Sender ID</label>
          <input
            type="text"
            value={draft.sender_id}
            onChange={(e) => set("sender_id", e.target.value)}
            placeholder="BAJUUN"
            maxLength={11}
          />
          <p className="sms-hint">
            Sender name must be registered and active on your Beem portal (max 11 characters).
          </p>
        </div>

        <div className="cms-field">
          <label>Recipient Phone (receive SMS)</label>
          <input
            type="text"
            value={draft.recipient}
            onChange={(e) => set("recipient", e.target.value)}
            placeholder="0717xxxxxx or 2557xxxxxxxx"
          />
          <p className="sms-hint">
            The phone number that receives a notification when a visitor sends a message.
            Write any format — 0717..., 2557... or even +255 — it will be
            converted automatically (e.g. 0717505502 → 255717505502).
          </p>
        </div>

        <div className="sms-info">
          <Info size={15} />
          <span>
            Get your API key and secret key from your Beem Africa account (
            <a href="https://beem.africa" target="_blank" rel="noreferrer">beem.africa</a>).
          </span>
        </div>
      </section>
    </div>
  );
}

export default Settings;
