let btns = document.querySelectorAll(".btn1");

btns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    window.alert("Added to cart");
  });
});
document.querySelector(".sd4").addEventListener("click", function () {
  if (!document.querySelector("#subscribe-msg")) {
    const msg = document.createElement("p");
    msg.textContent = "تم الاشتراك بنجاح!";
    msg.id = "subscribe-msg";
    msg.style.color = "green";
    msg.style.fontSize = "18px";
    msg.style.marginTop = "10px";
    this.disabled = true;
    this.textContent = "تم الاشتراك ✔️";
    this.style.backgroundColor = "#4CAF50";
  }
});

// حدد الزر
let btn = document.querySelector(".btn2");

// أضف حدث الضغط على الزر
btn.addEventListener("click", function () {
  // اجلب جميع العناصر التي تمثل العروض
  let offers = document.querySelectorAll(".offer");

  // أظهر كل عرض
  offers.forEach(function (offer) {
    offer.style.display = "block";
  });

  // غيّر نص الزر
  this.textContent = "تم عرض جميع العروض ✔️";

  // عطل الزر لمنع الضغط مرة أخرى
  this.disabled = true;
});

// تنسيق الزر باستخدام JavaScript
btn.style.backgroundColor = "#77b62a"; // أزرق
btn.style.color = "#ffffff"; // أبيض
btn.style.padding = "20px 100px"; // فراغ داخلي
btn.style.border = "none"; // إزالة الحدود
btn.style.borderRadius = "15px"; // زوايا دائرية
btn.style.fontSize = "16px"; // حجم الخط
btn.style.cursor = "pointer"; // شكل اليد
btn.style.transition = "background-color 0.3s ease"; // حركة ناعمة
