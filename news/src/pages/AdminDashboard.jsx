import { useEffect, useState } from "react";
import { getNews, addNews, updateNews, deleteNews } from "../services/newsApi";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 6;

export default function AdminDashboard() {
  const [newsList, setNewsList] = useState([]);
  const [page, setPage] = useState(1);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ title: "", description: "" });

  useEffect(() => {
     loadNews();
  }, []);

  


  async function loadNews() {
    const data = await getNews();
    setNewsList(data);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.title || !form.description) return;

    if (editingId) {
      await updateNews(editingId, form);
      setEditingId(null);
    } else {
      await addNews(form);
    }

    setForm({ title: "", description: "" });
    await loadNews();
  }

  function handleEdit(news) {
    setEditingId(news.id);
    // setForm({ title: news.title, description: news.description || news.body });
 setForm({ title: news.title, description: news.description || news.body });
 }

  // async function handleDelete(id) {
  //   await deleteNews(id);
  //   loadNews();
  // }
  async function handleDelete(id) {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this news?"
  );

  if (!confirmDelete) return;

  await deleteNews(id);
  loadNews();
}

const totalPages = Math.ceil((newsList?.length || 0) / PAGE_SIZE);

  // const totalPages = Math.ceil(newsList.length / PAGE_SIZE);
  // const currentNews = newsList.slice(
  //   (page - 1) * PAGE_SIZE,
  //   page * PAGE_SIZE
  // );
const currentNews = (newsList || []).slice(
  (page - 1) * PAGE_SIZE,
  page * PAGE_SIZE
);



  return (
    <div className="page-container">
      <h2>Admin Dashboard</h2>

      {/* ADD / EDIT FORM */}
      <form className="news-form" onSubmit={handleSubmit}>
        <h3>{editingId ? "Edit News" : "Add News"}</h3>

        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <textarea
          rows="4"
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <div style={{ display: "flex", gap: "10px" }}>
          <button type="submit">
            {editingId ? "Update" : "Add"}
          </button>

          {editingId && (
            <button
              type="button"
              className="delete-btn"
              onClick={() => {
                setEditingId(null);
                setForm({ title: "", description: "" });
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* NEWS LIST */}
      <div className="news-grid">
        {Array.isArray(currentNews) &&
          currentNews.map((news) => (
            <div className="news-card" key={news.id}>
              <h3>{news.title}</h3>
              <p>{(news.description || news.body)?.slice(0, 90)}...</p>

              <div className="admin-actions">
                <button className="edit-btn" onClick={() => handleEdit(news)}>
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(news.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
      </div>

      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
}
