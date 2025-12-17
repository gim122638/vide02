// era-row 애니메이션 활성화
const eraRows = document.querySelectorAll('.era-row');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('active');
        }
    });
},{threshold:0.2});

eraRows.forEach(row => observer.observe(row));

// note-card 등장 애니메이션
const noteCards = document.querySelectorAll('.note-card');
const cardObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('active');
        }
    });
},{threshold:0.2});

noteCards.forEach(card => cardObserver.observe(card));
