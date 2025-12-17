const openModalBtn = document.getElementById('openModal');
const modalBg = document.getElementById('modalBg');
const cancelNoteBtn = document.getElementById('cancelNote');
const saveNoteBtn = document.getElementById('saveNote');
const noteTitle = document.getElementById('noteTitle');
const noteContent = document.getElementById('noteContent');
const noteList = document.getElementById('noteList');
const pagination = document.getElementById("pagination");

let editTarget = null;

// 로컬스토리지 글 불러오기
let notes = JSON.parse(localStorage.getItem('notes')) || [];

// 페이지네이션 변수
let currentPage = 1;
const postsPerPage = 10;

// ⭐ HTML에 존재하는 static 게시글을 배열로 변환 후 보관
const staticPosts = [...document.querySelectorAll(".post-box.static")].map((el, index) => ({
    title: el.querySelector("h3").textContent.trim(),
    content: el.querySelector("p").textContent.trim(),
    type: "static",
    order: -(index + 1)
}));

// DOM에 있는 static 요소들은 이후 삭제 (배열로만 사용)
document.querySelectorAll(".post-box.static").forEach(el => el.remove());


// ================================
// 게시글 출력
// ================================
function renderPosts() {

    // ⭐ 출력 영역 전체 비움
    noteList.innerHTML = "";

    // 동적 + static 통합 리스트 생성
    const combinedList = [

        // 동적 글
        ...notes.map((note, index) => ({
            title: note.title,
            content: note.content,
            type: "dynamic",
            order: notes.length - index
        })),

        // static 글
        ...staticPosts
    ];

    // 최신 → 오래된 순 정렬
    combinedList.sort((a, b) => b.order - a.order);

    // 페이지 항목 계산
    const start = (currentPage - 1) * postsPerPage;
    const end = start + postsPerPage;
    const pageItems = combinedList.slice(start, end);

    // 페이지에 items 출력
    pageItems.forEach(item => {
        if (item.type === "dynamic") {
            noteList.appendChild(createPost(item.title, item.content, true));
        } else {
            noteList.appendChild(createPost(item.title, item.content, false));
        }
    });

    renderPagination(combinedList.length);
}


// ================================
// 페이지네이션 출력
// ================================
function renderPagination(totalPosts) {
    pagination.innerHTML = "";

    const totalPages = Math.ceil(totalPosts / postsPerPage);
    if (totalPages <= 1) return;

    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement("button");
        btn.className = "page-btn";
        btn.textContent = i;

        if (i === currentPage) btn.classList.add("active");

        btn.addEventListener("click", () => {
            currentPage = i;
            renderPosts();
        });

        pagination.appendChild(btn);
    }
}


// ================================
// 게시글 생성 함수
// ================================
function createPost(title, content, isDynamic = false) {
    const postBox = document.createElement('div');
    postBox.className = 'post-box';

    postBox.innerHTML = `
        <h3>${title}</h3>
        <p>${content}</p>
    `;

    // 동적 글만 수정/삭제 버튼 추가
    if (isDynamic) {
        const btnWrap = document.createElement("div");
        btnWrap.className = "post-buttons";
        btnWrap.innerHTML = `
            <button class="btn btn-edit">수정</button>
            <button class="btn btn-delete">삭제</button>
        `;
        postBox.appendChild(btnWrap);

        // 삭제
        btnWrap.querySelector('.btn-delete').addEventListener('click', () => {
            if (confirm('정말 삭제하시겠습니까?')) {
                const index = notes.findIndex(n => n.title === title && n.content === content);
                if (index > -1) {
                    notes.splice(index, 1);
                    localStorage.setItem('notes', JSON.stringify(notes));
                }
                renderPosts();
            }
        });

        // 수정
        btnWrap.querySelector('.btn-edit').addEventListener('click', () => {
            modalBg.style.display = 'flex';
            noteTitle.value = title;
            noteContent.value = content;
            editTarget = { title, content };
        });
    }

    return postBox;
}


// ================================
// 새 글 또는 수정 저장
// ================================
saveNoteBtn.addEventListener('click', () => {
    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();
    if (!title || !content) return alert('제목과 내용을 모두 입력해주세요.');

    if (editTarget) {
        const index = notes.findIndex(n => n.title === editTarget.title && n.content === editTarget.content);
        if (index > -1) {
            notes[index] = { title, content };
            localStorage.setItem('notes', JSON.stringify(notes));
        }
    } else {
        notes.unshift({ title, content });
        localStorage.setItem('notes', JSON.stringify(notes));
        currentPage = 1;
    }

    modalBg.style.display = 'none';
    renderPosts();
});


// ================================
// 모달 열기/닫기
// ================================
openModalBtn.addEventListener('click', () => {
    modalBg.style.display = 'flex';
    noteTitle.value = '';
    noteContent.value = '';
    noteTitle.focus();
    editTarget = null;
});

cancelNoteBtn.addEventListener('click', () => modalBg.style.display = 'none');


// 첫 화면 출력
renderPosts();
