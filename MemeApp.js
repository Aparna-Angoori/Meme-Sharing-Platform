import React, { useState } from "react";

function MemeApp({ setLoggedIn }) {
  const [memes, setMemes] = useState([]);
  const [url, setUrl] = useState("");
  const [caption, setCaption] = useState("");

  const user = localStorage.getItem("user");

  const upload = () => {
    if (!url || !caption) return;

    const newMeme = {
      id: Date.now(),
      url,
      caption,
      likes: 0,
      comments: []
    };

    setMemes([newMeme, ...memes]);
    setUrl("");
    setCaption("");
  };

  return (
    <div className="container mt-4">
      <h3>Welcome, {user}</h3>

      <button
        className="btn btn-danger mb-3"
        onClick={() => {
          localStorage.removeItem("user");
          setLoggedIn(false);
        }}
      >
        Logout
      </button>

      <input
        className="form-control mb-2"
        placeholder="Image URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <input
        className="form-control mb-2"
        placeholder="Caption"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
      />

      <button className="btn btn-success mb-4" onClick={upload}>
        Upload Meme
      </button>

      <div className="row">
        {memes.map((meme) => (
          <div className="col-md-4" key={meme.id}>
            <div className="card mb-3">
              <img src={meme.url} alt="meme" />

              <div className="card-body">
                <p>{meme.caption}</p>
                <button className="btn btn-danger">
                  ❤️ {meme.likes}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MemeApp;