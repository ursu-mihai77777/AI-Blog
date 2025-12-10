import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [articles, setArticles] = useState([]);
  useEffect(() => {
    const fetchArticles = () => { 
      fetch("http://51.21.252.68:5000/articles")
        .then((res) => res.json())
        .then((data) => setArticles(data))
        .catch((err) => console.error("Error fetching articles:", err));
    };

    fetchArticles(); 
    const interval = setInterval(fetchArticles, 60000); 

    return () => clearInterval(interval);
  }, []);
    return (
    <div className="container">
        <h1>AI-Generated Articles</h1>
        <div className="grid">
            {articles.map((article) => (
                <div key={article.id} className="card">
                    <h2>{article.title}</h2>
                    <p>{article.content.substring(0, 100)}...</p>
                    <Link to={`/articles/${article.id}`} className="read-more">
                    Read Full Article 
                    </Link>
                </div>
            ))}
        </div>
    </div>
    );
}

export default Home;