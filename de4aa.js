// التعامل مع نموذج الحجز وإظهار رسالة النجاح التفاعلية
const form = document.getElementById('bookingForm');
const popup = document.getElementById('successPopup');

form.addEventListener('submit', function(e) {
    e.preventDefault(); // منع إعادة تحميل الصفحة
    
    // إظهار نافذة النجاح
    popup.style.display = 'flex';
    
    // إعادة تعيين الحقول بعد الإرسال الناجح
    form.reset();
});

function closePopup() {
    popup.style.display = 'none';
}

// إغلاق النافذة عند النقر في أي مكان خارجها
window.addEventListener('click', function(e) {
    if (e.target === popup) {
        popup.style.display = 'none';
    }
});

// نظام التبديل التفاعلي لآراء العملاء (Reviews Slider)
let currentSlide = 0;
const reviews = document.querySelectorAll('.review-card');
const dots = document.querySelectorAll('.dot');

function showReview(index) {
    reviews.forEach(review => review.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    reviews[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
}

function currentReview(index) {
    showReview(index);
}

// التبديل التلقائي للتقييمات كل 4 ثواني
setInterval(() => {
    currentSlide = (currentSlide + 1) % reviews.length;
    showReview(currentSlide);
}, 4000);