const quizList = document.getElementById('quizList');
const pagination = document.getElementById('pagination');
const quizzesPerPage = 9; // 한 페이지에 표시할 카드 수
let currentPage = 1;

// JSON 데이터 가져오기
fetch('json/quizzes.json')
    .then(response => response.json())
    .then(quizzes => {
        const totalPages = Math.ceil(quizzes.length / quizzesPerPage);

        // 카드 표시 함수
        function showPage(page) {
        quizList.innerHTML = '';
        currentPage = page;

        const start = (page - 1) * quizzesPerPage;
        const end = start + quizzesPerPage;
        const pageQuizzes = quizzes.slice(start, end);

        pageQuizzes.forEach((q, index) => {
            const card = document.createElement('div');
            card.className = 'quiz-card';
            card.innerHTML = `
                <h4>${q.title}</h4>
                <p>${q.desc}</p>
                <a class="download-btn" href="menu2-2.html?quiz=${start + index}">
                    다운로드
                </a>
            `;
            quizList.appendChild(card);
        });

        renderPagination(totalPages);

        // 🔥 페이지 전환 후 최상단으로 스크롤
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }


        // 페이지 버튼 생성
        function renderPagination(totalPages) {
            pagination.innerHTML = '';
            for (let i = 1; i <= totalPages; i++) {
                const btn = document.createElement('button');
                btn.textContent = i;
                btn.className = 'page-btn';
                if (i === currentPage) btn.classList.add('active');
                btn.addEventListener('click', () => showPage(i));
                pagination.appendChild(btn);
            }
        }

        // 첫 페이지 표시
        showPage(1);
    })
    .catch(error => console.error('퀴즈 데이터 로딩 실패:', error));
