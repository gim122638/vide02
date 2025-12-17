const openModalBtn = document.getElementById('openQuestionModal');
const modalBg = document.getElementById('modalBg');
const cancelQuestionBtn = document.getElementById('cancelQuestion');
const saveQuestionBtn = document.getElementById('saveQuestion');
const questionTitle = document.getElementById('questionTitle');
const questionContent = document.getElementById('questionContent');
const questionList = document.getElementById('questionList');
const pagination = document.getElementById('pagination');

// -------------------------------
// 🔥 1. localStorage 초기 설정
// -------------------------------
let questions = JSON.parse(localStorage.getItem('questions')) || [];

// 샘플 질문 없는 경우 자동 추가
if (!questions.find(q => q.id === "_sample")) {
    questions.unshift({
        id: "_sample",
        title: "📌 시험 난이도 질문",
        content: "이번 76회 시험 난이도가 전 회차에 비해 어떤가요?",
        answers: []
    });
    localStorage.setItem('questions', JSON.stringify(questions));
}

// HTML 샘플 제거
const htmlSample = document.querySelector('.question-box[data-id="_sample"]');
if (htmlSample) htmlSample.remove();

// -------------------------------
// 🔥 페이지네이션 설정
// -------------------------------
const PAGE_SIZE = 10;
let currentPage = 1;

// 질문 렌더링
function renderQuestions(page = 1) {
    currentPage = page;
    questionList.innerHTML = "";

    const start = (page - 1) * PAGE_SIZE;
    const end = start + PAGE_SIZE;

    const pageItems = questions.slice(start, end);

    pageItems.forEach(q => questionList.appendChild(createQuestionBox(q)));

    renderPagination();
}

// 페이지 버튼 생성
function renderPagination() {
    pagination.innerHTML = "";
    const totalPages = Math.ceil(questions.length / PAGE_SIZE);

    if (totalPages <= 1) return;

    // 이전 버튼
    const prevBtn = document.createElement("button");
    prevBtn.textContent = "〈";
    prevBtn.disabled = currentPage === 1;
    prevBtn.onclick = () => renderQuestions(currentPage - 1);
    pagination.appendChild(prevBtn);

    // 번호 버튼
    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement("button");
        btn.textContent = i;

        if (i === currentPage) btn.classList.add("active");

        btn.onclick = () => renderQuestions(i);
        pagination.appendChild(btn);
    }

    // 다음 버튼
    const nextBtn = document.createElement("button");
    nextBtn.textContent = "〉";
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.onclick = () => renderQuestions(currentPage + 1);
    pagination.appendChild(nextBtn);
}

// -------------------------------
// 초기 렌더링
// -------------------------------
renderQuestions(1);

// -------------------------------
// 모달 열기/닫기
// -------------------------------
openModalBtn.addEventListener('click', () => {
    modalBg.style.display = 'flex';
    questionTitle.value = '';
    questionContent.value = '';
    questionTitle.focus();
});

cancelQuestionBtn.addEventListener('click', () => modalBg.style.display = 'none');

modalBg.addEventListener('click', e => {
    if (e.target === modalBg) modalBg.style.display = 'none';
});

// -------------------------------
// 🔥 질문 저장
// -------------------------------
saveQuestionBtn.addEventListener('click', () => {
    const title = questionTitle.value.trim();
    const content = questionContent.value.trim();

    if (!title || !content) return alert('제목과 내용을 입력해주세요.');

    const newQuestion = {
        id: generateID(),
        title,
        content,
        answers: []
    };

    questions.unshift(newQuestion);
    localStorage.setItem('questions', JSON.stringify(questions));

    renderQuestions(1);  // 다시 첫 페이지 표시
    modalBg.style.display = 'none';
});

// -------------------------------
// 질문 박스 생성
// -------------------------------
function createQuestionBox(question) {
    const box = document.createElement('div');
    box.className = 'question-box';
    box.dataset.id = question.id;

    box.innerHTML = `
        <h3>${question.title}</h3>
        <p>${question.content}</p>
        <div class="answers"></div>
        <div class="question-buttons">
            <button class="answer-btn">답변 달기</button>
            <button class="btn btn-delete-question">질문 삭제</button>
        </div>
    `;

    const answersDiv = box.querySelector('.answers');

    question.answers.forEach(ans => {
        answersDiv.appendChild(createAnswerBox(ans, question));
    });

    // 질문 삭제
    box.querySelector('.btn-delete-question').addEventListener('click', () => {
        if (confirm('질문을 삭제하시겠습니까?')) {
            questions = questions.filter(q => q.id !== question.id);
            localStorage.setItem('questions', JSON.stringify(questions));
            renderQuestions(currentPage); // 삭제 후 다시 표시
        }
    });

    return box;
}

// -------------------------------
// 답변 박스 생성
// -------------------------------
function createAnswerBox(answer, question) {
    const ansDiv = document.createElement('div');
    ansDiv.className = 'answer-box';
    ansDiv.dataset.id = answer.id;
    ansDiv.innerHTML = `
        <div>${answer.content}</div>
        <button class="btn btn-delete-answer">삭제</button>
    `;

    ansDiv.querySelector('.btn-delete-answer').addEventListener('click', () => {
        question.answers = question.answers.filter(a => a.id !== answer.id);
        localStorage.setItem('questions', JSON.stringify(questions));
        ansDiv.remove();
    });

    return ansDiv;
}

// -------------------------------
// 🔥 답변 입력
// -------------------------------
questionList.addEventListener('click', e => {
    if (!e.target.classList.contains('answer-btn')) return;

    const questionBox = e.target.closest('.question-box');

    if (questionBox.querySelector('.answer-input-area')) return;

    const inputArea = document.createElement('div');
    inputArea.className = 'answer-input-area';
    inputArea.style.marginTop = '10px';
    inputArea.innerHTML = `
        <textarea placeholder="답변 내용을 입력하세요..."></textarea>
        <div style="text-align:right; margin-top:5px;">
            <button class="btn btn-save">저장</button>
            <button class="btn btn-cancel">취소</button>
        </div>
    `;

    questionBox.appendChild(inputArea);
    const textarea = inputArea.querySelector('textarea');

    inputArea.querySelector('.btn-save').addEventListener('click', () => {
        const content = textarea.value.trim();
        if (!content) return alert('내용을 입력해주세요.');

        const qId = questionBox.dataset.id;
        const question = questions.find(q => q.id === qId);

        const newAnswer = { id: generateID(), content };

        question.answers.unshift(newAnswer);
        localStorage.setItem('questions', JSON.stringify(questions));

        questionBox.querySelector('.answers').prepend(createAnswerBox(newAnswer, question));
        inputArea.remove();
    });

    inputArea.querySelector('.btn-cancel').addEventListener('click', () => inputArea.remove());
});

// -------------------------------
// 고유 ID
// -------------------------------
function generateID() {
    return "_" + Math.random().toString(36).substr(2, 9);
}
