"use client";

import { useState } from "react";
import styles from "./share-modal.module.css";

type ShareProjectModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onShare: (email: string) => Promise<void>;
};

export default function ShareProjectModal({ isOpen, onClose, onShare }: ShareProjectModalProps) {
  const [email, setEmail] = useState("");
  const [sharing, setSharing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError("Email is required");
      return;
    }

    setSharing(true);
    setError(null);
    try {
      await onShare(email.trim());
      setEmail("");
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to share project");
    } finally {
      setSharing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>Share project</h2>
          <button className={styles.closeButton} onClick={onClose} disabled={sharing}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.modalForm}>
          <label className={styles.label} htmlFor="memberEmail">
            Invite by email
          </label>
          <input
            id="memberEmail"
            type="email"
            className={styles.input}
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={sharing}
          />

          {error && <div className={styles.error}>{error}</div>}

          <div className={styles.modalFooter}>
            <button
              type="button"
              className={`${styles.button} ${styles.buttonSecondary}`}
              onClick={onClose}
              disabled={sharing}
            >
              Cancel
            </button>
            <button type="submit" className={styles.button} disabled={sharing}>
              {sharing ? "Sharing..." : "Share"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
