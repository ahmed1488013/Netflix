/* eslint-disable react-hooks/exhaustive-deps */
import "./playear.css";
import backArrow from "../../assets/back_arrow_icon.png";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Players = () => {
  const {id} = useParams();
  const navigate=useNavigate();
  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    type: "",
  });

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmMjA3ZmY3ZDkzYmVjM2Y3MGQ1Y2Y5NjlkM2FlZWFkYSIsIm5iZiI6MTczMDE0MzA2Mi4xNTkwODcsInN1YiI6IjY2ZTgyMjJkMzc2OGE3M2Y4ZDkxZDJiNyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ._sGkbATVe_zJGK2qR3lDwjFpqFnFyF4_H0cZT98fBLo",
    },
  };

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then((res) => res.json())
      .then((res) => setApiData(res.results[0]))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="player">
      <img src={backArrow} alt="" onClick={()=>{navigate(-2)}}/>
      <iframe
        width={"90%"}
        height={"90%"}
        src={`https://www.youtube.com/embed/${apiData.key}`}
        title="vedio"
        frameBorder="0"
        allowFullScreen></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0, 10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  );
};

export default Players;
