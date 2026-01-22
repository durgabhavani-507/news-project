import { useEffect, useState } from "react";
import { getNews } from "../services/newsApi";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 6;

export default function UserDashboard() {
  const [newsList, setNewsList] = useState([]);
  const [page, setPage] = useState(1);
  const [selectedNews, setSelectedNews] = useState(null);

  useEffect(() => {
    loadNews();
  }, []);

  async function loadNews() {
    const data = await getNews();
    setNewsList(data);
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
      <h2>User Dashboard</h2>

      <div className="news-grid">
        {Array.isArray(currentNews) &&
          currentNews.map((news) => (
            <div className="news-card" key={news.id}>
              <h3>{news.title}</h3>
              <p>{(news.description || news.body)?.slice(0, 90)}...</p>

              <button
                className="view-btn"
                onClick={() => setSelectedNews(news)}
              >
                View News
              </button>
            </div>
          ))}
      </div>

      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      {selectedNews && (
        <div className="modal-overlay" onClick={() => setSelectedNews(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedNews.title}</h2>
            <p>{selectedNews.description || selectedNews.body}</p>
            <button
              className="view-btn"
              onClick={() => setSelectedNews(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
