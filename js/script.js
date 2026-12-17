
const btn = document.querySelector('#mode');
btn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    if(document.body.classList.contains('dark')) {
        btn.textContent = "☀️";
    }
    else {
        btn.textContent = "🌙";
    }
});

const hambergerBtn = document.getElementById('hamburger-btn'); 
const menu = document.getElementById('menu');
hambergerBtn.addEventListener('click',() => { 
    menu.classList.toggle('active');
})

const buttons = document.querySelectorAll('.tab-btn');
const panels = document.querySelectorAll('.panel');
        
buttons.forEach((btn) => {
    btn.addEventListener('click', () => {

    buttons.forEach((b) => b.classList.remove('active'));
    panels.forEach((p) => p.classList.remove('active'));

    btn.classList.add('active');
    const target = document.querySelector('#' + btn.dataset.tab);
    target.classList.add('active');
    });
});

const modalBtn = document.querySelectorAll('.details-btn');
modalBtn.forEach((btn) => {
    btn.addEventListener('click', () => {
        const modalPanel = btn.dataset.modal;
        const modal = document.getElementById(modalPanel);
        modal.style.display = 'block';
    });
});

const closeBtn = document.querySelectorAll('.close-btn');
closeBtn.forEach((btn) => {
    btn.addEventListener('click', () => {
        const modal = btn.closest('.modal');
        modal.style.display = 'none';
    });
});

document.querySelectorAll('.modal').forEach((modal) => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';  // 바깥을 눌렀을 때
    });
});