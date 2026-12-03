import React, {useState, useEffect} from "react";
import {useLocation} from "react-router-dom";
import {supabase} from "../supabaseClient";
import "./PublicAdvertisements.css";

export default function PublicAdvertisements({placement}) {
  const [ads,setAds] = useState([]);
  const [closed,setClosed] = useState([]);
  const {pathname} = useLocation();

  useEffect(() => {
    let mounted = true;

    async function load() {
      const {data,error} = await supabase
        .from("advertisements")
        .select("*")
        .eq("placement",placement)
        .eq("is_active",true)
        .order("sort_order");

      if (!mounted || error) return;

      const now = Date.now();

      setAds((data || []).filter(ad =>
        (!ad.start_at || Date.parse(ad.start_at) <= now) &&
        (!ad.end_at || Date.parse(ad.end_at) > now)
      ));
    }

    load();
    const timer = setInterval(load,60000);

    return () => {
      mounted = false;
      clearInterval(timer);
    };
  },[placement,pathname]);

  if (placement === "homepage" && pathname !== "/") return null;
  if (placement === "products" && pathname !== "/products") return null;

  function dismiss(ad) {
    setClosed(old => [...old,ad.id]);
    try {
      sessionStorage.setItem("hv-ad-closed-"+ad.id,"1");
    } catch {}
  }

  function wasClosed(ad) {
    if (closed.includes(ad.id)) return true;
    try {
      return sessionStorage.getItem("hv-ad-closed-"+ad.id) === "1";
    } catch {
      return false;
    }
  }

  function content(ad) {
    const safeLink = /^(https?:\/\/|\/(?!\/))/i
      .test(ad.target_url || "");

    return (
      <>
        {ad.image_url &&
          <img src={ad.image_url} alt={ad.title}/>}
        <div className="hv-public-ad-content">
          <h3>{ad.title}</h3>
          {ad.description && <p>{ad.description}</p>}
          {safeLink &&
            <a href={ad.target_url} className="hv-public-ad-button">
              {ad.button_text || "Learn More"}
            </a>}
        </div>
      </>
    );
  }

  if (placement === "popup") {
    const ad = ads.find(a => !wasClosed(a));
    if (!ad) return null;

    return (
      <div className="hv-ad-overlay"
        onClick={() => dismiss(ad)}
        onKeyDown={e => {
          if (e.key === "Escape") dismiss(ad);
        }}>
        <div className="hv-ad-popup"
          role="dialog"
          aria-modal="true"
          aria-label={ad.title}
          onClick={e => e.stopPropagation()}>
          <button autoFocus className="hv-ad-close"
            aria-label="Close advertisement"
            onClick={() => dismiss(ad)}>×</button>
          {content(ad)}
        </div>
      </div>
    );
  }

  if (!ads.length) return null;

  return (
    <div className={`hv-public-ads hv-public-${placement}`}>
      {ads.map(ad =>
        <article className="hv-public-ad" key={ad.id}>
          {content(ad)}
        </article>
      )}
    </div>
  );
}
