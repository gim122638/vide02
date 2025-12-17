/* ---------------- 카드 슬라이드 (슬라이더가 있을 때만 실행) ---------------- */
const track = document.querySelector('.card-track');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

if (track && prevBtn && nextBtn) {
    let slideIdx = 0;
    const cardWidth = 220;
    const maxIdx = Math.max(0, track.children.length - 3);

    function moveSlide() {
        slideIdx = (slideIdx >= maxIdx) ? 0 : slideIdx + 1;
        updateSlide();
    }

    let timer = setInterval(moveSlide, 3500);

    function updateSlide() {
        slideIdx = Math.max(0, Math.min(slideIdx, maxIdx));
        track.style.transform = `translateX(-${slideIdx * cardWidth}px)`;
    }

    track.addEventListener('mouseenter', () => clearInterval(timer));
    track.addEventListener('mouseleave', () => timer = setInterval(moveSlide, 3500));

    nextBtn.addEventListener('click', () => { slideIdx++; updateSlide(); resetTimer(); });
    prevBtn.addEventListener('click', () => { slideIdx--; updateSlide(); resetTimer(); });

    function resetTimer() {
        clearInterval(timer);
        timer = setInterval(moveSlide, 3500);
    }
}

/* ---------------- 오늘의 한 줄 ---------------- */
const facts = [
    "광개토대왕은 391년에 즉위하여 영토 확장을 이끌었다.",
    "고려는 935년 왕건이 후삼국을 통합하며 건국되었다.",
    "조선은 1392년에 이성계가 조선을 세우며 건국되었다.",
    "불교는 고구려(372), 백제(384), 신라(527) 순으로 전래되었다.",
    "신라의 화랑도는 청소년의 수양과 리더십 양성에 중요한 역할을 했다."
];

document.getElementById('factText').textContent =
    facts[Math.floor(Math.random() * facts.length)];

/* ---------------- D-day ---------------- */
const testDate = new Date(2026, 0, 10);
const cdEl = document.getElementById('cd-time');

function updateCountdown() {
    const now = new Date();
    const diff = testDate - now;

    if (diff <= 0) {
        cdEl.textContent = "시험 진행 중 또는 종료됨";
        return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    cdEl.textContent = `D - ${d}  ${h}h ${m}m ${s}s`;
}

setInterval(updateCountdown, 1000);
updateCountdown();

/* ---------------- 퀵 메뉴 클릭 ---------------- */
document.querySelectorAll('.quick-item').forEach(item => {
    item.addEventListener('click', () => {
        const action = item.dataset.action;

        if (action === "go-summary") location.href = "page01.html";
        if (action === "go-questions") location.href = "menu2-1.html";
        if (action === "go-schedule") location.href = "test01.html";
        if (action === "go-board") location.href = "note01.html";
    });
});

/* ---------------- 공지 클릭 ---------------- */
document.getElementById('noticeList').addEventListener('click', e => {
    const li = e.target.closest('li');
    if (!li) return;
    alert('공지사항 내용 보기: ' + li.textContent.trim());
});
