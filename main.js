// 1. تعريف المتغيرات
let hadithContainer = document.querySelector('.hadith-content p');
let nextBtn = document.querySelector('.next');
let prevBtn = document.querySelector('.prev');
let numberDisplay = document.querySelector('.number');

let hadithIndex = 0;

async function fetchHadith() {
    try {
        // تم تغيير الرابط إلى مصدر آخر أكثر استقراراً
        let response = await fetch('https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-bukhari.json');
        let data = await response.json();
        
        // ملاحظة: هذا الملف ضخم، لذا نجلب حديثاً واحداً للتجربة
        hadithContainer.innerHTML = data.hadiths[hadithIndex].text; 
        numberDisplay.innerHTML = `${hadithIndex + 1}`;
    } catch (error) {
        console.error("خطأ في الاتصال:", error);
        hadithContainer.innerHTML = "تعذر الاتصال بخادم الأحاديث. تأكد من اتصالك بالإنترنت.";
    }
}// ... الكود الخاص بك ...

// استدعاء الدالة لمرة واحدة فقط عند تحميل الصفحة
fetchHadith();

// 3. الأزرار
nextBtn.addEventListener('click', () => {
    if (hadithIndex < 99) {
        hadithIndex++;
        fetchHadith();
    }
});

prevBtn.addEventListener('click', () => {
    if (hadithIndex > 0) {
        hadithIndex--;
        fetchHadith();
    }
});
async function getPrayerTimes() {
    // يمكنك استبدال City و Country بموقعك الحالي
    let response = await fetch("https://api.aladhan.com/v1/timingsByCity?city=Cairo&country=Egypt&method=5");
    let data = await response.json();
    let t = data.data.timings;

    // مصفوفة تحتوي على الصلوات المطلوبة كما في الصورة
    let prayers = [
        { name: "Dhuhr", time: t.Dhuhr },
        { name: "Fajr", time: t.Fajr },
        { name: "Sunrise", time: t.Sunrise },
        { name: "Imsak", time: t.Imsak },
        { name: "Isha", time: t.Isha },
        { name: "Maghrib", time: t.Maghrib },
        { name: "Sunset", time: t.Sunset },
        { name: "Asr", time: t.Asr }
    ];

    let container = document.getElementById("prayer-cards");
    container.innerHTML = "";

    prayers.forEach(p => {
        container.innerHTML += `
            <div class="prayer-card">
                <div class="circle">${p.time}</div>
                <div class="prayer-name">${p.name}</div>
            </div>
        `;
    });
}
getPrayerTimes();// التحكم في شفافية الـ Header عند التمرير
let header = document.querySelector(".header");

window.onscroll = function () {
    if (window.scrollY >= 100) {
        header.classList.add("active"); // إضافة الشفافية
    } else {
        header.classList.remove("active"); // إزالة الشفافية عند العودة للأعلى
    }
};let menuBtn = document.querySelector('#menu-btn');
let navMenu = document.querySelector('#nav-menu');

menuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});document.querySelectorAll('#nav-menu li').forEach(item => {
    item.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});
        $(document).ready(function(){
            // إخفاء المحتوى عند البدء
            $('.sura-content').hide();

            // وظيفة الأزرار
            $('button').click(function(){
                $('#sor').fadeOut(500); // إخفاء الصورة
                $('.sura-content').slideUp(500); // إخفاء أي سورة مفتوحة
                
                var target = $(this).attr('id').replace('btn', '#d');
                $(target).slideDown(1000); // إظهار السورة المطلوبة
            });
        });// أضف هذا الجزء في main.js
document.querySelectorAll('#nav-menu li a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});
