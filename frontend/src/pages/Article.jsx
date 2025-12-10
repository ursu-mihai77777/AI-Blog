import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function Article() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    const fetchArticle =() =>{
    fetch(`http://51.21.252.68:5000/articles/${id}`)
      .then(res => res.json())
      .then(data => setArticle(data))
      .catch(err => console.error("Error fetching article:", err));
    };
    fetchArticle();
    const interval = setInterval(fetchArticle, 60000); // every 60s

    return () => clearInterval(interval);  
    }, [id]);

  if (!article) {
    return <div className="container">Loading...</div>;
  }

  return (
    <div className="container">
      <Link to="/" className="back-link">← Back to Home</Link>

      <article className="article-detail">
        <h1>{article.title}</h1>
        <small>{new Date(article.date).toLocaleDateString()}</small>
        {Array.isArray(article.content)
          ? article.content.map((p, idx) => <p key={idx}>{p}</p>)
          : <p>{article.content}</p>
        }
      </article>
    </div>
  );
}

export default Article;
