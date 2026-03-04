import { useState } from "react";

function Item({ data }) {
  const [liked, setLiked] = useState(false);
  const [showDesc, setShowDesc] = useState(false);

  return (
    <div className="card">
      <h2>{data.title}</h2>
      {data.media_type === "image" && (
        <img src={data.url} alt={data.title} width="300" />
      )}

      <div>
        <button onClick={() => setLiked(!liked)}>
          {liked ? "❤️ Liked" : "🤍 Like"}
        </button>

        <button onClick={() => setShowDesc(!showDesc)}>
          {showDesc ? "Hide Description" : "Show Description"}
        </button>
      </div>

      {showDesc && <p>{data.explanation}</p>}
    </div>
  );
}

export default Item;