import { useState, useEffect } from 'react';
import axios from 'axios';
import { BookOpen, X } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import './index.css';

function App() {
  const [articles, setArticles] = useState([]);
  const [selectedArticle, setSelectedArticle] = useState(null);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const { data } = await axios.get('http://localhost:3000/api/articles');
      setArticles(data);
    } catch (error) {
      console.error("Failed to fetch articles", error);
    }
  };

  return (
    <div className="container">
      <header>
        <h1>BeyondChats Blog</h1>
        <p>Insights on Chatbots and Customer Interaction.</p>
      </header>

      <div className="grid">
        {articles.map((article) => (
          <div key={article._id} className="article-card" onClick={() => setSelectedArticle(article)}>
            <div className="card-date">
              {new Date(article.publishedDate).toLocaleDateString()}
            </div>

            <h2>{article.title}</h2>
            <p>
              {article.content.replace(/[#*`]/g, '').substring(0, 150)}...
            </p>

            <div className="read-more">
              Read Article <BookOpen size={16} style={{ marginLeft: '6px' }} />
            </div>
          </div>
        ))}
      </div>

      {selectedArticle && (
        <div className="modal-overlay" onClick={() => setSelectedArticle(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{selectedArticle.title}</h3>
              <button onClick={() => setSelectedArticle(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#4a5568' }}>
                <X size={24} />
              </button>
            </div>

            <div className="modal-body">
              <div className="markdown-content">
                <ReactMarkdown>{selectedArticle.content}</ReactMarkdown>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
