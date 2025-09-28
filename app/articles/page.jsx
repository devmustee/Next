async function getArticles() {
    const res = await fetch('https://api.example.com/articles');
    return res.json();
  }
  
  export default async function ArticlesPage() {
    const articles = await getArticles();
  
    return (
      <div>
        <h1>Articles</h1>
        <ul>
          {articles.map((a) => (
            <li key={a.id}>{a.title}</li>
          ))}
        </ul>
      </div>
    );
  }