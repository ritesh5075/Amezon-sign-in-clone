let button = document.querySelectorAll("#btn");
let dark = document.querySelectorAll("#btn_dark");
let body_html = document.querySelectorAll("body");


button.forEach((btn) => {
    btn.addEventListener('click', () => {
        alert('hellow'); 
    });
});

dark.forEach((btn_dark) => {
    btn_dark.addEventListener('click', () => {
        alert('KAAM KAR NAA REE KAY 3-3 DAA BUTTON DABAYLA')
    });
});