
/* =================================
   絵本のページデータ
   ここを編集するだけでページを変更できます
================================= */

const pages = [

  {
    type: "cover",
    title: "小さな出会い",
    text: "ある日のこと、\n子犬とうさぎが出会いました。",
    image: "images/虹の下で寄り添う犬と黒うさぎ.png"
  },

  {
    type: "story",
    title: "遊ぼうね",
    text: "子犬はドッキー・プルン。\n子うさぎはピョンティ。\n仲良くあそびたいなあ。",
    image: "images/ふわふわ仲良し子犬とうさぎ.png"
  },

  {
    type: "story",
    title: "うれしいなぁ",
    text: "ドッキー・プルンとピョンティは\nおおはしゃぎ。",
    image: "images/ドッキーと黒うさぎの花畑ランニング.png"
  },

  {
    type: "story",
    title: "楽しい時間",
    text: "ふたりは一緒に遊びながら\n楽しい時間を過ごしました。",
    image: "images/子犬と黒うさぎの庭かけっこ.png"
  },

  {
    type: "story",
    title: "あ！",
    text: "はしゃぎすぎて、ドッキーのお口が\nピョンティのお耳にふれてしまいました。",
    image: "images/庭を駆ける子犬と黒うさぎ.png"
  },

  {
    type: "story",
    title: "痛いよお",
    text: "ピョンティはびっくり。\nお耳が痛くて隠れてしまいました。",
    image: "images/しょんぼりダックスと隠れうさぎ.png"
  },

  {
    type: "story",
    title: "ごめんね、ごめんね…",
    text: "ピョンティはお耳のけがで\nしばらく寝込んでしまいました。",
    image: "images/涙するダックスと眠るうさぎ.png"
  },
  
  {
    type: "story",
    title: "早くよくなってね",
    text: "ごめんね、ごめんね…\n心配したドッキーは\nそのまま\nピョンティのそばで寝てしまいました。",
    image: "images/ごめんね、仲良し夢の花園.png"
  },

  {
    type: "story",
    title: "ドッキー、ドッキー…",
    text: "痛みが治まったピョンティが目を覚ますと\n泣きながらドッキーが寝ています。",
    image: "images/涙する子犬を見守る黒うさぎ.png"
  },

  {
    type: "story",
    title: "また、あそうぼうね！",
    text: "ピョンティは少し\nギザギザのお耳になってしまいました。\nでも、ドッキーがけがのことを\nとても心配していたのがよくわかりました。",
    image: "images/また遊ぼうね！仲良しガーデン.png"
  },

  {
    type: "back",
    title: "おしまい",
    text: "ドッキーはずっと「ごめんね。ごめんね。」\nと、けがさせてしまったことを忘れません。\nピョンティはドッキーが大好きだったので\n元気になってまた一緒にあそびました。",
    image: "images/子犬と黒うさぎの跳ねる庭遊び.png"
  },
];


/* =================================
   絵本の表示処理
================================= */

let currentPage = 0;
let isTurning = false;

const leftContent = document.getElementById("leftContent");
const rightContent = document.getElementById("rightContent");

const flipPage = document.getElementById("flipPage");
const flipFront = document.getElementById("flipFront");
const flipBack = document.getElementById("flipBack");

const pageNumber = document.getElementById("pageNumber");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");


/* ページのHTMLを作る */

function createPageHTML(page, number) {

  if (!page) {
    return "";
  }

  let imageHTML = "";

  if (page.image) {
    imageHTML = `
      <img
        src="${page.image}"
        alt="${page.title || "絵本のイラスト"}"
        onerror="this.style.display='none'"
      >
    `;
  }

  return `
    ${imageHTML}
    <h2>${page.title || ""}</h2>
    <p>${page.text || ""}</p>
    <span class="page-number">${number}</span>
  `;
}


/* ページを画面に表示 */

function renderBook() {

  const previous = pages[currentPage - 1];
  const current = pages[currentPage];

  leftContent.innerHTML = previous
    ? createPageHTML(previous, currentPage)
    : "<p>♡</p>";

  rightContent.innerHTML = createPageHTML(
    current,
    currentPage + 1
  );

  pageNumber.textContent =
    `${currentPage + 1} / ${pages.length}`;

  prevBtn.disabled = currentPage === 0;
  nextBtn.disabled = currentPage === pages.length - 1;
}


/* =================================
   次のページへ
================================= */

function nextPage() {

  if (isTurning || currentPage >= pages.length - 1) {
    return;
  }

  isTurning = true;

  flipFront.innerHTML = createPageHTML(
    pages[currentPage],
    currentPage + 1
  );

  flipBack.innerHTML = createPageHTML(
    pages[currentPage + 1],
    currentPage + 2
  );

  flipPage.classList.remove("active");

  // アニメーションを再スタート
  void flipPage.offsetWidth;

  flipPage.classList.add("active");

  setTimeout(() => {

    currentPage++;

    renderBook();

    flipPage.classList.remove("active");

    isTurning = false;

  }, 800);
}


/* =================================
   前のページへ
================================= */

function previousPage() {

  if (isTurning || currentPage <= 0) {
    return;
  }

  isTurning = true;

  currentPage--;

  renderBook();

  isTurning = false;
}


/* =================================
   最初のページに戻る
================================= */

function restartBook() {

  if (isTurning) return;

  currentPage = 0;

  renderBook();
}


/* =================================
   キーボードでもページをめくる
================================= */

document.addEventListener("keydown", (event) => {

  if (event.key === "ArrowRight") {
    nextPage();
  }

  if (event.key === "ArrowLeft") {
    previousPage();
  }

});


/* 最初の表示 */

renderBook();
