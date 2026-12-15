document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // 1. تحديث السنة تلقائياً
  // =====================================
  document.querySelectorAll("[data-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
  });


  // =====================================
  // 2. القائمة الرئيسية
  // =====================================
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (menu && nav) {
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("open");

      menu.setAttribute("aria-expanded", String(open));
      menu.setAttribute(
        "aria-label",
        open ? "إغلاق القائمة" : "فتح القائمة"
      );
    });
  }


  // =====================================
  // 3. فلاتر معرض التصميمات
  // =====================================
  const filters = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll(
    ".design-card[data-category]"
  );

  filters.forEach(button => {
    button.addEventListener("click", () => {
      const value = button.dataset.filter;

      filters.forEach(b => {
        b.classList.toggle("active", b === button);
      });

      cards.forEach(card => {
        card.hidden =
          value !== "all" &&
          card.dataset.category !== value;
      });
    });
  });


  // =====================================
  // 4. أيقونة فيسبوك العائمة
  // =====================================
  if (!document.getElementById("arabynex-facebook-float")) {

    const facebookStyle = document.createElement("style");

    facebookStyle.textContent = `
      .arabynex-facebook-float {
        position: fixed;
        bottom: 24px;
        left: 20px;
        z-index: 99999;
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background: #1877F2;
        color: #ffffff;
        display: flex;
        align-items: center;
        justify-content: center;
        text-decoration: none;
        box-shadow: 0 5px 25px #1877F277;
        transition: transform .25s ease,
                    background .25s ease,
                    box-shadow .25s ease;
      }

      .arabynex-facebook-float:hover {
        transform: scale(1.12);
        background: #0866FF;
        box-shadow: 0 7px 30px #1877F299;
      }

      .arabynex-facebook-float svg {
        width: 32px;
        height: 32px;
        fill: currentColor;
      }

      @media (max-width: 480px) {
        .arabynex-facebook-float {
          width: 56px;
          height: 56px;
          bottom: 18px;
          left: 15px;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .arabynex-facebook-float {
          transition: none;
        }
      }
    `;

    document.head.appendChild(facebookStyle);

    const facebookButton = document.createElement("a");

    facebookButton.id = "arabynex-facebook-float";
    facebookButton.className = "arabynex-facebook-float";
    facebookButton.href = "https://www.facebook.com/Arabynex";
    facebookButton.target = "_blank";
    facebookButton.rel = "noopener noreferrer";
    facebookButton.title = "تواصل معنا عبر فيسبوك";
    facebookButton.setAttribute(
      "aria-label",
      "افتح صفحة Arabynex على فيسبوك"
    );

    facebookButton.innerHTML = `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.097 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.026 1.792-4.7 4.533-4.7 1.312 0 2.686.236 2.686.236v2.976h-1.514c-1.49 0-1.955.93-1.955 1.885v2.263h3.328l-.532 3.49h-2.796V24C19.612 23.097 24 18.1 24 12.073z"/>
      </svg>
    `;

    document.body.appendChild(facebookButton);
  }


  // =====================================
  // 5. نموذج طلب التصميم
  // =====================================
  const form = document.getElementById("design-request");

  if (form) {

    form.addEventListener("submit", async event => {

      event.preventDefault();

      if (!form.reportValidity()) return;

      const name = document
        .getElementById("customer-name")
        .value.trim();

      const type = document
        .getElementById("design-type")
        .value;

      const details = document
        .getElementById("project-details")
        .value.trim();

      const message = `
طلب تصميم جديد من موقع Arabynex

الاسم: ${name}

نوع التصميم: ${type}

تفاصيل الفكرة:
${details}

مرسل عبر موقع Arabynex
      `.trim();

      const status = document.getElementById("form-status");
      const output = document.getElementById("message-output");

      if (output) {
        output.hidden = false;
        output.value = message;
      }

      // فتح صفحة فيسبوك مباشرة
      window.open(
        "https://www.facebook.com/Arabynex",
        "_blank",
        "noopener,noreferrer"
      );

      // نسخ تفاصيل الطلب
      try {

        if (navigator.clipboard && window.isSecureContext) {

          await navigator.clipboard.writeText(message);

          if (status) {
            status.textContent =
              "تم نسخ تفاصيل طلبك بنجاح. افتح صفحة Arabynex على فيسبوك والصق الطلب عند التواصل معنا.";
          }

        } else {

          if (status) {
            status.textContent =
              "تم تجهيز طلبك. انسخ النص الظاهر بالأسفل وتواصل معنا عبر صفحة فيسبوك.";
          }

        }

      } catch (error) {

        if (status) {
          status.textContent =
            "تم تجهيز طلبك. انسخ النص الظاهر بالأسفل وتواصل معنا عبر صفحة فيسبوك.";
        }

      }

    });

  }

});
