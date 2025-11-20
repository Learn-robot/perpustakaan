//Navbar-fixed
window.onscroll = function () {
  const header = this.document.querySelector('header');
  const fixedNav = header.offsetTop;

  if (window.pageYOffset > fixedNa) {
    header.classList.add('navbar-fixed');
  } else {
    header.classList.remove(navbar - fixed);
  }
};

//Hamburger
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');

if (hamburger) {
  hamburger.addEventListener('click', function () {
    // toggle class pada button sehingga CSS .hamburger-active .hamburger-line... bekerja
    this.classList.toggle('hamburger-active');
    navMenu.classList.toggle(hidden);
  });
} else {
  console.warn('Hamburger button tidak ditemukan di DOM');
}
