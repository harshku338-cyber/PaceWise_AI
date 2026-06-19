import { useState } from "react";

function FlashCard({ front, back }) {
  const [flip, setFlip] = useState(false);

  return (
    <div
      className="flash-card"
      onClick={() => setFlip(!flip)}
    >
      {flip ? back : front}
    </div>
  );
}

export default FlashCard;