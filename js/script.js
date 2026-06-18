document.addEventListener("DOMContentLoaded", function () {
  const menuBtn = document.getElementById("menuBtn");
  const asideMenu = document.querySelector("aside");
  const menuOverlay = document.getElementById("menuOverlay");

  // 토글 함수 (열고 닫기)
  function toggleMenu() {
    menuBtn.classList.toggle("active"); // 버튼 X 모양 변신 효과
    asideMenu.classList.toggle("open"); // 사이드바 슬라이드 효과
    if (menuOverlay) {
      menuOverlay.classList.toggle("show"); // 배경 어둡게 처리
    }
  }

  // 1. 햄버거 버튼 클릭 시 메뉴 토글
  menuBtn.addEventListener("click", toggleMenu);

  // 2. 어두운 배경 영역을 클릭해도 메뉴가 자동으로 닫히도록 설정
  if (menuOverlay) {
    menuOverlay.addEventListener("click", toggleMenu);
  }

  // 3. 모바일 상태에서 메뉴 안의 리스트(li)를 클릭하면 메뉴를 닫아줌
  const menuItems = asideMenu.querySelectorAll("ul li");
  menuItems.forEach((item) => {
    item.addEventListener("click", () => {
      if (window.innerWidth <= 768) {
        toggleMenu();
      }
    });
  });
});
