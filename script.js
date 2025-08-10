// Если мы открыли не внутри Telegram — делаем "заглушку", чтобы не было ошибок
const tg = (window.Telegram && window.Telegram.WebApp) ? window.Telegram.WebApp : {
  sendData: (d)=> alert("sendData: " + d),
  expand: ()=>{}
};
tg.expand();

const profiles = [
  { name: "Аня, 18", photo: "https://placekitten.com/300/301" },
  { name: "Миша, 20", photo: "https://placekitten.com/300/302" },
  { name: "Катя, 19", photo: "https://placekitten.com/300/303" },
];

let i = 0;
function show() {
  if (i >= profiles.length) {
    document.getElementById("profile").innerHTML = "<h2>Анкет нет 😢</h2>";
    document.querySelector(".buttons").style.display = "none";
    return;
  }
  document.getElementById("name").textContent = profiles[i].name;
  document.getElementById("photo").src = profiles[i].photo;
}
document.getElementById("likeBtn").onclick = () => {
  tg.sendData("like:" + profiles[i].name);
  i++; show();
};
document.getElementById("dislikeBtn").onclick = () => {
  tg.sendData("dislike:" + profiles[i].name);
  i++; show();
};

show();
