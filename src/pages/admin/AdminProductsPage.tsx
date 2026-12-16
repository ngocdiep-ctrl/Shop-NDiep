import { useState } from "react";
import type { FormEvent } from "react";
import AdminTabs from "../../components/AdminTabs";
import type { Product } from "../../data/products";
import { useRemote } from "../../hooks/useRemote";
import { getErrorMessage } from "../../services/api";
import { getCategories, getProducts, removeProduct, saveProduct } from "../../services/productService";
import type { ProductInput } from "../../services/productService";
import { formatPrice } from "../../utils/format";

const BLANK = { name: "", price: "", stock: "", categoryId: "", image: "", description: "" };
type Draft = typeof BLANK;

export default function AdminProductsPage() {
  const [round, setRound] = useState(0); // tăng lên để tải lại danh sách
  // shortcut: API cho tối đa 50 mẫu/lần, đủ cho tiệm nhỏ; nhiều hơn thì thêm phân trang ở bảng quản trị
  const { data: page, error: loadError } = useRemote(`p${round}`, () => getProducts({ limit: 50 }));
  const { data: categories } = useRemote("cats", getCategories);
  const [draft, setDraft] = useState<Draft>(BLANK);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);

  const finish = (text: string) => {
    setNote({ ok: true, text });
    setDraft(BLANK);
    setEditingId(null);
    setRound((r) => r + 1);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const input: ProductInput = {
      ...draft,
      price: Number(draft.price),
      stock: Number(draft.stock),
      categoryId: Number(draft.categoryId),
    };
    try {
      await saveProduct(input, editingId ?? undefined);
      finish(editingId ? "Đã lưu thay đổi mẫu hoa" : "Đã thêm mẫu hoa mới");
    } catch (err) {
      setNote({ ok: false, text: getErrorMessage(err) });
    }
  };

  const edit = (p: Product) => {
    setEditingId(p.id);
    setNote(null);
    setDraft({
      name: p.name,
      price: String(p.price),
      stock: String(p.stock),
      categoryId: String(p.categoryId ?? ""),
      image: p.image,
      description: p.description ?? "",
    });
  };

  const remove = async (p: Product) => {
    if (!window.confirm(`Xóa "${p.name}" khỏi cửa hàng?`)) return;
    try {
      await removeProduct(p.id);
      finish(`Đã xóa "${p.name}"`);
    } catch (err) {
      setNote({ ok: false, text: getErrorMessage(err) });
    }
  };

  const set = (key: keyof Draft) => (e: { target: { value: string } }) => setDraft({ ...draft, [key]: e.target.value });

  return (
    <div className="container">
      <h2 className="page-heading">Quản trị mẫu hoa</h2>
      <AdminTabs />

      <form className="delivery-form admin-form" onSubmit={submit}>
        <label>
          Tên mẫu hoa
          <input value={draft.name} onChange={set("name")} required />
        </label>
        <label>
          Giá
          <input type="number" min={0} value={draft.price} onChange={set("price")} required />
        </label>
        <label>
          Tồn kho
          <input type="number" min={0} value={draft.stock} onChange={set("stock")} required />
        </label>
        <label>
          Danh mục
          <select value={draft.categoryId} onChange={set("categoryId")} required>
            <option value="">Chọn danh mục</option>
            {categories?.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Ảnh
          <input value={draft.image} onChange={set("image")} />
        </label>
        <label>
          Mô tả
          <textarea rows={2} value={draft.description} onChange={set("description")} />
        </label>
        {note && (
          <p className={note.ok ? "note-ok form-alert" : "error form-alert"} role={note.ok ? "status" : "alert"}>
            {note.text}
          </p>
        )}
        <div className="form-buttons">
          <button className="btn" type="submit">
            {editingId ? "Lưu thay đổi" : "Thêm mẫu hoa"}
          </button>
          {editingId && (
            <button
              className="btn btn-ghost"
              type="button"
              onClick={() => {
                setEditingId(null);
                setDraft(BLANK);
              }}
            >
              Hủy
            </button>
          )}
        </div>
      </form>

      {loadError && <p className="status error">{loadError}</p>}
      {!page && !loadError && <p className="status">Đang tải danh sách...</p>}
      {page && (
        <div className="tbl-scroll">
          <table className="ledger-table">
            <thead>
              <tr>
                <th>Mẫu hoa</th>
                <th>Giá</th>
                <th>Tồn kho</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {page.items.map((p) => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td className="row-amount">{formatPrice(p.price)}</td>
                  <td>{p.stock}</td>
                  <td className="row-actions">
                    <button type="button" className="text-action" onClick={() => edit(p)}>
                      Sửa
                    </button>
                    <button type="button" className="text-action" onClick={() => remove(p)}>
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
