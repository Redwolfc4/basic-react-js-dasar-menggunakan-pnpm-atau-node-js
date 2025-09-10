import { useState } from "react";
function ButtonClick() {
  // buat state variabel likesnya
  const [likes, setLikes] = useState(0);

  //saat tombol di klik
  function handleClick() {
    setLikes(likes + 1);
  }

  return (
    <div>
      <button type="submit" onClick={handleClick}>
        Suka : {likes}
      </button>
    </div>
  );
}

export default ButtonClick;
