
const btn = document.getElementById("playBtn");
const info = document.querySelector(".info");
const music = document.getElementById("bgMusic");

btn.onclick = () => {
  info.classList.add("show"); // hiện thông tin
  btn.style.display = "none"; // ẩn nút
  if (music) music.play();    // bật nhạc
};

