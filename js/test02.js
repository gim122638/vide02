// test02.js
document.addEventListener('DOMContentLoaded', () => {
    const main = document.getElementById('schedule-main');
    const sections = main.querySelectorAll('section');

    main.addEventListener('scroll', () => {
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const mainRect = main.getBoundingClientRect();

            // 메인 영역 안에 section이 들어오면 색상을 바꿈
            if (rect.top < mainRect.bottom && rect.bottom > mainRect.top) {
                section.style.background = 'rgba(200, 220, 200, 0.2)'; // 밝은 효과
            } else {
                section.style.background = 'rgba(0,0,0,0.4)'; // 원래 색
            }
        });
    });
});
