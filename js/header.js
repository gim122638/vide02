const menus = document.querySelectorAll('nav ul li.menu');
const submenus = document.querySelectorAll('.submenu');

// 클릭하면 해당 서브메뉴 토글
menus.forEach(menu => {
    menu.addEventListener('click', () => {
        const targetId = menu.getAttribute('data-target');
        const submenu = document.getElementById(targetId);

        // 다른 서브메뉴는 닫기
        submenus.forEach(sm => {
            if (sm !== submenu) sm.style.display = 'none';
        });

        // 메뉴 위치 계산
        const rect = menu.getBoundingClientRect();
        submenu.style.top = (rect.bottom + window.scrollY + 40) + 'px'; // 약간 여유
        submenu.style.left = (rect.left + window.scrollX - 40) + 'px';

        // 현재 서브메뉴 토글
        if(submenu.style.display === 'block') {
            submenu.style.display = 'none';
        } else {
            submenu.style.display = 'block';
        }
    });
});

// 서브메뉴 영역 클릭 외부에서 클릭 시 닫기
document.addEventListener('click', e => {
    if (!e.target.closest('nav')) { // nav 외부 클릭 시
        submenus.forEach(sm => sm.style.display = 'none');
    }
});
