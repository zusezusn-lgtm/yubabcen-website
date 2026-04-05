// ===== 轮播图功能 =====
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    slides.forEach(function(slide) {
        slide.classList.remove('active');
    });
    dots.forEach(function(dot) {
        dot.classList.remove('active');
    });
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
}

document.querySelector('.next-btn').addEventListener('click', function() {
    let next = currentSlide + 1;
    if (next >= slides.length) next = 0;
    showSlide(next);
});

document.querySelector('.prev-btn').addEventListener('click', function() {
    let prev = currentSlide - 1;
    if (prev < 0) prev = slides.length - 1;
    showSlide(prev);
});

dots.forEach(function(dot) {
    dot.addEventListener('click', function() {
        showSlide(parseInt(dot.dataset.index));
    });
});

setInterval(function() {
    let next = currentSlide + 1;
    if (next >= slides.length) next = 0;
    showSlide(next);
}, 3000);

// ===== 滚动渐入动画（修复版） =====
function handleScrollAnimation() {
    var fadeElements = document.querySelectorAll('.fade-in');
    for (var i = 0; i < fadeElements.length; i++) {
        var el = fadeElements[i];
        var rect = el.getBoundingClientRect();
        var windowHeight = window.innerHeight || document.documentElement.clientHeight;
        if (rect.top < windowHeight - 50) {
            el.classList.add('visible');
        }
    }
}

// 页面加载完就执行一次
handleScrollAnimation();
// 滚动时持续检测
window.addEventListener('scroll', handleScrollAnimation);
// 额外保险：延迟500毫秒再执行一次
setTimeout(handleScrollAnimation, 500);

// ===== 联系表单提交 =====
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('感谢您的留言！我们会尽快与您联系。');
    this.reset();
});

// ===== 导航栏点击平滑滚动 =====
document.querySelectorAll('.nav-links a').forEach(function(link) {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        var targetId = this.getAttribute('href');
        var target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});