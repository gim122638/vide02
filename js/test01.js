const jsonPath = 'json/schedule.json';
const tbody = document.querySelector('#scheduleTable tbody');

function getDDay(examDate) {
    const today = new Date();
    const exam = new Date(examDate);
    const diff = Math.ceil((exam - today) / (1000 * 60 * 60 * 24));
    return diff >= 0 ? `D-${diff}` : '시험 종료';
}

fetch(jsonPath)
    .then(res => res.json())
    .then(data => {
        data.forEach((item, index) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${item.division ? item.division : index + 1}</td>
                <td><span>${item.registration}</span></td>
                <td><span>${item.examDate}</span></td>
                <td><span>${item.resultDate}</span></td>
                <td>${getDDay(item.examDate)}</td>
            `;
            tbody.appendChild(tr);
        });
    })
    .catch(err => {
        tbody.innerHTML = '<tr><td colspan="6">시험 일정을 불러오는 데 실패했습니다.</td></tr>';
        console.error(err);
    });
