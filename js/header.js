const menus = document.querySelectorAll('nav ul li.menu')
const submenus = document.querySelectorAll('.submenu')
const toggleBtn = document.querySelector('.menu-toggle')
const nav = document.querySelector('header nav')

// 모바일 판별 (항상 최신 상태 유지)
const isMobile = () => window.matchMedia('(max-width: 768px)').matches

/* =========================
   메뉴 클릭
========================= */
menus.forEach(menu => {
  menu.addEventListener('click', e => {
    e.stopPropagation()

    const targetId = menu.dataset.target
    const submenu = document.getElementById(targetId)

    // 다른 서브메뉴 닫기
    submenus.forEach(sm => {
      if (sm !== submenu) sm.style.display = 'none'
    })

    if (isMobile()) {
      /* ✅ 모바일: 메뉴 바로 아래에 위치 */
      submenu.style.position = 'static'
      submenu.style.width = '100%'

      // menu 바로 뒤로 이동
      menu.after(submenu)
    } else {
      /* PC: 기존 드롭다운 유지 */
      const rect = menu.getBoundingClientRect()
      submenu.style.position = 'absolute'
      submenu.style.top = rect.bottom + window.scrollY + 10 + 'px'
      submenu.style.left = rect.left + window.scrollX + 'px'
    }

    submenu.style.display =
      submenu.style.display === 'block' ? 'none' : 'block'
  })
})


/* =========================
   서브메뉴 클릭 시 유지
========================= */
submenus.forEach(sub => {
  sub.addEventListener('click', e => {
    e.stopPropagation()
  })
})

/* =========================
   햄버거 버튼
========================= */
if (toggleBtn && nav) {
  toggleBtn.addEventListener('click', e => {
    e.stopPropagation()

    nav.classList.toggle('open')
    toggleBtn.textContent = nav.classList.contains('open') ? '✕' : '☰'

    // 네비 닫히면 서브메뉴도 닫기
    if (!nav.classList.contains('open')) {
      submenus.forEach(sm => sm.style.display = 'none')
    }
  })
}

/* =========================
   nav 클릭 시 닫히지 않게
========================= */
nav.addEventListener('click', e => {
  e.stopPropagation()
})

/* =========================
   바깥 클릭 시 전체 닫기
========================= */
document.addEventListener('click', () => {
  submenus.forEach(sm => sm.style.display = 'none')
  nav.classList.remove('open')
  toggleBtn.textContent = '☰'
})

/* =========================
   리사이즈 대응
========================= */
window.addEventListener('resize', () => {
  submenus.forEach(sm => {
    sm.style.display = 'none'
    sm.removeAttribute('style')
  })
})
