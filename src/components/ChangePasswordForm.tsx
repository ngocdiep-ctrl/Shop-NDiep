import { useState } from "react";
import type { FormEvent } from "react";
import { getErrorMessage } from "../services/api";
import { changePassword } from "../services/authService";

export default function ChangePasswordForm() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const text = await changePassword(oldPassword, newPassword);
      setNote({ ok: true, text: text || "Đã đổi mật khẩu" });
      setOldPassword("");
      setNewPassword("");
    } catch (err) {
      setNote({ ok: false, text: getErrorMessage(err) });
    }
  };

  return (
    <form className="delivery-form pw-form" onSubmit={submit}>
      <h3>Đổi mật khẩu</h3>
      <label>
        Mật khẩu hiện tại
        <input type="password" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} required />
      </label>
      <label>
        Mật khẩu mới
        <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
      </label>
      {note && (
        <p className={note.ok ? "note-ok form-alert" : "error form-alert"} role={note.ok ? "status" : "alert"}>
          {note.text}
        </p>
      )}
      <button className="btn" type="submit">
        Lưu mật khẩu mới
      </button>
    </form>
  );
}
