// menu2-2.js
// URL에서 quiz 인덱스 가져오기
const urlParams = new URLSearchParams(window.location.search);
const quizIndex = parseInt(urlParams.get("quiz"), 10);

// 테이블 바디
const quizTable = document.getElementById("quizTable").querySelector("tbody");

// 경로 보정: 절대경로이면 그대로, 아니면 /src/file/ 을 붙임
function normalizePath(p) {
    if (!p) return null;

    // 1) 절대경로(http 포함)
    if (p.startsWith("http")) return p;

    // 2) 이미 /src/file/ 로 시작하면 그대로 사용
    if (p.startsWith("/src/file/")) return p;

    // 3) 앞에 / 없고 src/file/ 로 시작하면 앞에 /만 붙여서 처리
    if (p.startsWith("src/file/")) return `/${p}`;

    // 4) 파일명만 왔을 경우 기본 폴더
    return `/src/file/${p}`;
}


// (선택) 서버에 파일 존재 여부 확인. true면 존재, false면 없음.
// HEAD 요청으로 체크. 실패하면 false 반환.
// 주의: 동일 출처(same-origin)일 때만 정상 동작.
async function fileExists(url) {
    try {
        const res = await fetch(url, { method: "HEAD" });
        return res.ok;
    } catch (e) {
        // 네트워크 에러 등은 false 처리
        return false;
    }
}

// 링크 요소에 'unavailable' 표시 처리 함수
function markUnavailable(anchorEl) {
    if (!anchorEl) return;
    anchorEl.classList.add("disabled");
    anchorEl.removeAttribute("download");
    anchorEl.setAttribute("aria-disabled", "true");
    anchorEl.href = "javascript:void(0)";
    anchorEl.textContent = anchorEl.dataset.origText ? `${anchorEl.dataset.origText} (없음)` : "파일 없음";
}

// JSON 불러오기 및 렌더링
fetch("json/quizzes.json")
    .then(res => {
        if (!res.ok) throw new Error("quizzes.json을 불러오는 중 오류 발생");
        return res.json();
    })
    .then(async data => {
        // 인덱스 유효성 검사
        if (isNaN(quizIndex) || quizIndex < 0 || quizIndex >= data.length) {
            quizTable.innerHTML = `
                <tr><td colspan="3">유효하지 않은 회차입니다.</td></tr>
            `;
            return;
        }

        const item = data[quizIndex];

        // 테이블에 추가할 행 배열
        const rows = [];

        // helper: 행 HTML 생성 (type: '기본' or '심화', obj: {quiz, answer})
        const makeRowHTML = (typeLabel, obj) => {
            const qPath = normalizePath(obj?.quiz);
            const aPath = normalizePath(obj?.answer);

            // anchor에 원문 텍스트를 data-orig-text로 저장해두면 markUnavailable에서 사용 가능
            return `
                <tr class="quiz-row ${typeLabel === '기본' ? 'basic-row' : 'adv-row'}">
                    <td>${typeLabel}</td>
                    <td>
                        <strong>${item.title}</strong><br>
                        <small>${item.desc}</small>
                    </td>
                    <td class="download-col">
                        ${qPath ? `<a class="download-btn question-link" href="${qPath}" download data-orig-text="문제지 다운로드">문제지 다운로드</a>` : `<span class="no-file">문제지 없음</span>`}
                        ${aPath ? `<a class="download-btn answer-link" href="${aPath}" download data-orig-text="정답지 다운로드">정답지 다운로드</a>` : `<span class="no-file">정답지 없음</span>`}
                    </td>
                </tr>
            `;
        };

        // basic 있으면 추가
        if (item.basic) rows.push(makeRowHTML("기본", item.basic));
        // advanced 있으면 추가
        if (item.advanced) rows.push(makeRowHTML("심화", item.advanced));

        // 둘 다 없으면 안내
        if (rows.length === 0) {
            quizTable.innerHTML = `<tr><td colspan="3">다운로드 가능한 파일이 없습니다.</td></tr>`;
            return;
        }

        // 테이블에 출력
        quizTable.innerHTML = rows.join("");

        // --- (선택) 파일 존재 여부 검사 후 존재하지 않으면 링크 비활성화 ---
        // 링크 노드 수집
        const questionLinks = Array.from(document.querySelectorAll(".question-link"));
        const answerLinks = Array.from(document.querySelectorAll(".answer-link"));
        const allLinks = [...questionLinks, ...answerLinks];

        // 비어있지 않은 링크들에 대해 HEAD 검사 병렬 수행
        // await Promise.all(allLinks.map(async a => {
        //     const url = a.getAttribute("href");
        //     const ok = await fileExists(url);
        //     if (!ok) markUnavailable(a);
        // }));
        // -------------------------------------------------------------------

    })
    .catch(err => {
        console.error("데이터 로딩 실패:", err);
        quizTable.innerHTML = `
            <tr><td colspan="3">데이터를 불러오는 중 오류가 발생했습니다.</td></tr>
        `;
    });
