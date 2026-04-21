import { useState, useRef } from "react";
import { supabase, isSupabaseConfigured } from "../supabaseClient";

export default function EditProfile({ user, onSave, onCancel }) {
  const [form, setForm] = useState({
    full_name: user?.full_name || "",
    email: user?.email || "",
    avatar_url: user?.avatar_url || "",
  });
  const [avatarPreview, setAvatarPreview] = useState(form.avatar_url);
  const [avatarFile, setAvatarFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef();

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  }

  function handleAvatarChange(e) {
    const file = e.target.files[0];
    if (file) {
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onload = ev => setAvatarPreview(ev.target.result);
      reader.readAsDataURL(file);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    let avatar_url = form.avatar_url;

    try {
      // Upload avatar to Supabase Storage if a new file was selected
      if (avatarFile && isSupabaseConfigured) {
        const ext = avatarFile.name.split('.').pop().toLowerCase();
        // Fixed path per user so storage doesn't accumulate files; upsert overwrites it
        const filePath = `${user?.id || 'user'}/avatar.${ext}`;

        const { error: uploadError } = await supabase.storage
          .from('avatars')
          .upload(filePath, avatarFile, {
            upsert: true,
            contentType: avatarFile.type,
            cacheControl: '0', // disable CDN caching so the new image is served immediately
          });

        if (uploadError) throw new Error(`Avatar upload failed: ${uploadError.message}`);

        const { data: urlData } = supabase.storage
          .from('avatars')
          .getPublicUrl(filePath);

        // Append cache-buster so browser doesn't serve the old avatar from cache
        avatar_url = `${urlData.publicUrl}?t=${Date.now()}`;
      }

      const updatedProfile = { ...form, avatar_url };

      // Save profile to Supabase users table
      if (isSupabaseConfigured && user?.id) {
        const { error: dbError } = await supabase
          .from('users')
          .update({ full_name: updatedProfile.full_name, email: updatedProfile.email, avatar_url: updatedProfile.avatar_url })
          .eq('id', user.id);

        if (dbError) throw new Error(`Profile save failed: ${dbError.message}`);
      }

      onSave(updatedProfile);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div style={{ maxWidth: 420, margin: "40px auto", background: "#0f172a", borderRadius: 16, boxShadow: "0 8px 32px 0 rgba(0,0,0,0.18)", padding: 32 }}>
      <h2 style={{ color: "#fff", fontSize: 22, fontWeight: 700, marginBottom: 24, letterSpacing: 1 }}>Edit Profile</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 24 }}>
          <div style={{ position: "relative", width: 96, height: 96, marginBottom: 8 }}>
            <img
              src={avatarPreview || "/assets/default_avatar.png"}
              alt="Avatar Preview"
              style={{ width: 96, height: 96, borderRadius: "50%", objectFit: "cover", border: "3px solid #38bdf8", background: "#1e293b" }}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current.click()}
              style={{ position: "absolute", bottom: 0, right: 0, background: "#38bdf8", color: "#fff", border: "none", borderRadius: "50%", width: 32, height: 32, fontSize: 18, cursor: "pointer", boxShadow: "0 2px 8px #0ea5e9a0" }}
              title="Change Avatar"
            >
              ✎
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleAvatarChange}
            />
          </div>
          <div style={{ color: "#38bdf8", fontSize: 13, fontWeight: 600 }}>
            {avatarFile ? `Selected: ${avatarFile.name}` : "Change Avatar"}
          </div>
        </div>

        {error && (
          <div style={{ background: "#450a0a", border: "1px solid #f87171", borderRadius: 8, padding: "10px 14px", marginBottom: 16, color: "#f87171", fontSize: 13 }}>
            {error}
          </div>
        )}

        <div style={{ marginBottom: 16 }}>
          <label style={{ color: "#94a3b8", fontSize: 13, fontWeight: 600 }}>Full Name</label>
          <input name="full_name" value={form.full_name} onChange={handleChange} required style={inputStyle} />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={{ color: "#94a3b8", fontSize: 13, fontWeight: 600 }}>Email</label>
          <input name="email" value={form.email} onChange={handleChange} type="email" required style={inputStyle} />
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
          <button type="button" onClick={onCancel} disabled={saving} style={cancelBtnStyle}>Cancel</button>
          <button type="submit" disabled={saving} style={{ ...saveBtnStyle, opacity: saving ? 0.7 : 1, cursor: saving ? "not-allowed" : "pointer" }}>
            {saving ? "Saving…" : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid #334155",
  background: "#1e293b",
  color: "#e2e8f0",
  fontSize: 14,
  marginTop: 4,
  marginBottom: 2,
  outline: "none",
  fontFamily: "inherit",
};

const saveBtnStyle = {
  background: "#38bdf8",
  color: "#fff",
  border: "none",
  borderRadius: 8,
  padding: "10px 24px",
  fontWeight: 700,
  fontSize: 15,
  cursor: "pointer",
  boxShadow: "0 2px 8px #0ea5e9a0",
  transition: "background 0.2s",
};

const cancelBtnStyle = {
  background: "#1e293b",
  color: "#94a3b8",
  border: "1px solid #334155",
  borderRadius: 8,
  padding: "10px 24px",
  fontWeight: 600,
  fontSize: 15,
  cursor: "pointer",
  transition: "background 0.2s",
};
