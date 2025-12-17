fetch('json/result.json') // JSON 경로
    .then(res => res.json())
    .then(data => {
        const tbody = document.getElementById('result-tbody');

        data.forEach(item => {
            const tr = document.createElement('tr');

            tr.innerHTML = `
                <td>${item.division}</td>
                <td>${item.examDate}</td>
                <td style="color: ${item.pass ? '#7CFC00' : '#FF6347'}">
                    ${item.pass ? '합격' : '불합격'}
                </td>
            `;

            tbody.appendChild(tr);
        });
    })
    .catch(err => console.error('JSON 불러오기 오류:', err));
