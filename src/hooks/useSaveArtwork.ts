import { useState, useRef } from "react";
import { ArtworkDetail } from "../api/museum";
import { saveArtwork } from "../db/artworkStorage";

export function useSaveArtwork() {
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const busy = useRef(false);

  const save = async (artwork: ArtworkDetail) => {
    if (busy.current) return;

    busy.current = true;
    setSaving(true);
    setMessage("");

    try {
      await saveArtwork(artwork);
      setMessage("Artwork saved successfully.");
    } catch {
      setMessage(
        "Could not save artwork. Please try again."
      );
    } finally {
      setSaving(false);
      busy.current = false;
    }
  };

  return { save, saving, message };
}
