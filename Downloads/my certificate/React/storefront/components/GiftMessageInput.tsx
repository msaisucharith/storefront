"use client";

import { useState, useEffect } from "react";
import axios from "axios";

type Props = {
  cartId: string;
};

export default function GiftMessageInput({ cartId }: Props) {
  const [message, setMessage] = useState("");
  const [savedMessage, setSavedMessage] = useState("");
  const [saving, setSaving] = useState(false);

  // Fetch existing message from API on load
  useEffect(() => {
    const fetchMessage = async () => {
      try {
        const res = await axios.get(`/api/gift-message?cart_id=${cartId}`);
        if (res.data && res.data[cartId]) {
          setMessage(res.data[cartId]);
          setSavedMessage(res.data[cartId]);
        }
      } catch (err) {
        console.error("Error fetching gift message:", err);
      }
    };
    fetchMessage();
  }, [cartId]);

  // Save message to API
  const handleSave = async () => {
    if (!message.trim()) return; // prevent empty message
    setSaving(true);
    try {
      await axios.post("/api/gift-message", {
        cart_id: cartId,
        gift_message: message,
      });
      setSavedMessage(message); // update saved message
    } catch (error) {
      console.error("Error saving gift message:", error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-6 border rounded max-w-xl mx-auto mt-6">
      <label className="block font-semibold mb-2">Enter Gift Message</label>

      <textarea
        className="w-full p-3 border rounded focus:outline-none focus:ring-1 focus:ring-black transition"
        rows={4}
        placeholder="Write your gift note here..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button
        onClick={handleSave}
        disabled={saving}
        className={`mt-4 w-full py-2 rounded font-semibold text-white ${
          saving
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-black hover:bg-gray-800 transition"
        }`}
      >
        {saving ? "Saving..." : "Save Message"}
      </button>

      {/* Live Preview */}
      {message && (
        <div className="mt-4 p-3 border rounded">
          <strong>Preview:</strong>
          <p className="mt-1">{message}</p>
        </div>
      )}

      {/* Saved Message */}
      {savedMessage && (
        <div className="mt-4 p-3 border rounded">
          <strong>Saved Message:</strong>
          <p className="mt-1">{savedMessage}</p>
        </div>
      )}
    </div>
  );
}
