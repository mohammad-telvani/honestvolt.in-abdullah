import React, { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";
import "./Advertisements.css";

const emptyForm = {
  title: "",
  description: "",
  image_url: "",
  button_text: "Learn More",
  target_url: "",
  placement: "homepage",
  is_active: true,
  start_at: "",
  end_at: "",
  sort_order: 0
};

const placements = {
  homepage: "Homepage Banner",
  popup: "Popup Advertisement",
  products: "Products Page Banner",
  announcement: "Announcement Bar"
};

export default function Advertisements() {
  const [ads, setAds] = useState([]);
  const [form, setForm] = useState({...emptyForm});
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function loadAds() {
    const {data, error} = await supabase
      .from("advertisements")
      .select("*")
      .order("sort_order");

    if (error) setMessage(error.message);
    else setAds(data || []);
  }

  useEffect(() => {
    loadAds();
  }, []);

  function change(key, value) {
    setForm(old => ({...old, [key]: value}));
  }

  function localDate(value) {
    if (!value) return "";
    const d = new Date(value);
    return new Date(
      d.getTime() - d.getTimezoneOffset() * 60000
    ).toISOString().slice(0,16);
  }

  function openForm(ad = null) {
    setEditing(ad?.id || null);
    setForm(ad ? {
      ...emptyForm,
      ...ad,
      start_at: localDate(ad.start_at),
      end_at: localDate(ad.end_at)
    } : {...emptyForm});
    setMessage("");
    setShowForm(true);
  }


async function uploadImage(e) {
  const file = e.target.files?.[0];
  if (!file) return;

  setBusy(true);
  setMessage("Uploading image...");

  try {
    const extension = {
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp"
    }[file.type];

    if (!extension) {
      throw new Error("Only JPG, PNG and WEBP allowed.");
    }

    if (file.size > 5 * 1024 * 1024) {
      throw new Error("Maximum image size is 5 MB.");
    }

    const fileName = `${crypto.randomUUID()}.${extension}`;

    const { data, error } = await supabase.storage
      .from("advertisement-images")
      .upload(fileName, file, {
        contentType: file.type,
        cacheControl: "3600",
        upsert: false
      });

    if (error) throw error;

    console.log("Uploaded file:", data);

    const { data: urlData } = supabase.storage
      .from("advertisement-images")
      .getPublicUrl(data.path);

    const imageUrl = urlData.publicUrl;

    if (!imageUrl) {
      throw new Error("Image URL not generated.");
    }

    console.log("Advertisement Image URL:", imageUrl);

    setForm(prev => ({
      ...prev,
      image_url: imageUrl
    }));

    setMessage("Image uploaded successfully. Now click Save Advertisement.");

  } catch (error) {
    console.error("Image upload failed:", error);
    setMessage("Upload failed: " + error.message);
  } finally {
    setBusy(false);
  }
}


  async function save(e) {
    e.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      if (form.target_url &&
          !/^https?:\/\//i.test(form.target_url) &&
          !/^\/(?!\/)/.test(form.target_url)) {
        throw new Error("Enter a valid HTTP, HTTPS or internal link.");
      }

      const payload = {
        title: form.title.trim(),
        description: form.description,
        image_url: form.image_url,
        button_text: form.button_text,
        target_url: form.target_url,
        placement: form.placement,
        is_active: form.is_active,
        sort_order: Number(form.sort_order) || 0,
        start_at: form.start_at
          ? new Date(form.start_at).toISOString()
          : null,
        end_at: form.end_at
          ? new Date(form.end_at).toISOString()
          : null
      };

      if (payload.start_at && payload.end_at &&
          payload.end_at <= payload.start_at) {
        throw new Error("Expiry must be after the starting date.");
      }

      const query = editing
        ? supabase.from("advertisements")
            .update(payload).eq("id", editing)
        : supabase.from("advertisements").insert(payload);

      const {error} = await query.select("id").single();
      if (error) throw error;

      setShowForm(false);
      setMessage("Advertisement saved successfully.");
      await loadAds();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function toggle(ad) {
    const {error} = await supabase
      .from("advertisements")
      .update({is_active: !ad.is_active})
      .eq("id", ad.id)
      .select("id")
      .single();

    if (error) setMessage(error.message);
    else loadAds();
  }

  async function remove(ad) {
    if (!window.confirm(`Delete ${ad.title}?`)) return;

    const {error} = await supabase
      .from("advertisements")
      .delete()
      .eq("id", ad.id)
      .select("id")
      .single();

    if (error) setMessage(error.message);
    else loadAds();
  }

  return (
    <div className="hv-ad-admin">
      <div className="hv-ad-toolbar">
        <h2>Advertisement Management</h2>
        <button onClick={() => openForm()}>
          + Add Advertisement
        </button>
      </div>

      {message && <div className="hv-ad-message">{message}</div>}

      {showForm && (
        <form className="hv-ad-form" onSubmit={save}>
          <h2>{editing ? "Edit" : "New"} Advertisement</h2>

          <label>Advertisement Title</label>
          <input required value={form.title}
            onChange={e => change("title",e.target.value)}/>

          <label>Description</label>
          <textarea value={form.description}
            onChange={e => change("description",e.target.value)}/>

          <label>Advertisement Placement</label>
          <select value={form.placement}
            onChange={e => change("placement",e.target.value)}>
            {Object.entries(placements).map(([key,value]) =>
              <option key={key} value={key}>{value}</option>
            )}
          </select>

          <label>Upload Banner Image</label>
          <input type="file"
            accept="image/jpeg,image/png,image/webp"
            disabled={busy}
            onChange={uploadImage}/>

          {form.image_url &&
            <img className="hv-ad-preview"
              src={form.image_url} alt="Advertisement preview"/>}

          <label>Button Text</label>
          <input value={form.button_text}
            onChange={e => change("button_text",e.target.value)}/>

          <label>Redirect Link</label>
          <input value={form.target_url}
            placeholder="/products or https://..."
            onChange={e => change("target_url",e.target.value)}/>

          <label>Starting Date (Optional)</label>
          <input type="datetime-local" value={form.start_at}
            onChange={e => change("start_at",e.target.value)}/>

          <label>Expiry Date (Optional)</label>
          <input type="datetime-local" value={form.end_at}
            onChange={e => change("end_at",e.target.value)}/>

          <label>Display Order</label>
          <input type="number" value={form.sort_order}
            onChange={e => change("sort_order",e.target.value)}/>

          <label>
            <input type="checkbox" checked={form.is_active}
              onChange={e => change("is_active",e.target.checked)}/>
            {" "}Publish Advertisement
          </label>

          <div className="hv-ad-actions">
            <button type="submit" disabled={busy}>
              {busy ? "Please wait..." : "Save Advertisement"}
            </button>
            <button type="button"
              onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </form>
      )}

      <div className="hv-ad-grid">
        {ads.map(ad => (
          <article className="hv-ad-card" key={ad.id}>
            {ad.image_url &&
              <img src={ad.image_url} alt={ad.title}/>}
            <div className="hv-ad-card-body">
              <h3>{ad.title}</h3>
              <p>{placements[ad.placement]}</p>
              <p>{ad.is_active ? "Enabled" : "Disabled"}</p>
              <div className="hv-ad-actions">
                <button onClick={() => openForm(ad)}>Edit</button>
                <button onClick={() => toggle(ad)}>
                  {ad.is_active ? "Disable" : "Enable"}
                </button>
                <button className="hv-ad-delete"
                  onClick={() => remove(ad)}>Delete</button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {!ads.length && <p>No advertisements added yet.</p>}
    </div>
  );
}
