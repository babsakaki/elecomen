(() => {
  // پیش از انتشار، شماره واتساپ را با کد کشور و بدون + یا صفر ابتدایی وارد کنید.
  // نمونه قالب: 989121234567
  const CONFIG = {
    whatsappNumber: "989044746276",
    contactEmail: "bab.sakaki@gmail.com"
  };

  const grid = document.getElementById("productGrid");
  const search = document.getElementById("productSearch");
  const filters = document.getElementById("categoryFilters");
  const count = document.getElementById("productCount");
  const empty = document.getElementById("emptyState");
  const products = window.ELECOMEN_PRODUCTS || [];
  let activeCategory = "all";

  const fa = value => String(value).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);
  function renderProducts() {
    const term = search.value.trim().toLocaleLowerCase("fa");
    const visible = products.filter(p => {
      const matchCategory = activeCategory === "all" || p.category === activeCategory;
      const haystack = `${p.name} ${p.description} ${p.categoryLabel} ${p.code}`.toLocaleLowerCase("fa");
      return matchCategory && haystack.includes(term);
    });
    grid.innerHTML = visible.map(p => `
      <article class="product-card">
        <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>
        <div class="product-info">
          <span class="product-category">${p.categoryLabel}</span>
          <h3>${p.name}</h3>
          <p>${p.description}</p>
          <div class="product-actions">
            <span>کد: ${p.code}</span>
            <button type="button" data-product="${p.id}">استعلام محصول ←</button>
          </div>
        </div>
      </article>`).join("");
    count.textContent = fa(visible.length);
    empty.hidden = visible.length !== 0;
  }

  search.addEventListener("input", renderProducts);
  filters.addEventListener("click", e => {
    const button = e.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    filters.querySelectorAll(".filter-btn").forEach(b => b.classList.toggle("active", b === button));
    renderProducts();
  });
  grid.addEventListener("click", e => {
    const button = e.target.closest("[data-product]");
    if (!button) return;
    const product = products.find(p => p.id === Number(button.dataset.product));
    if (product) openWhatsApp(`سلام، درباره محصول «${product.name}» با کد ${product.code} اطلاعات بیشتری می‌خواهم.`);
  });

  function openWhatsApp(message) {
    const number = CONFIG.whatsappNumber;
    if (!number || number === "989000000000") {
      alert("برای فعال‌سازی واتساپ، شماره واقعی را در فایل js/script.js و بخش CONFIG وارد کنید.");
      return;
    }
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  }

  const whatsappLink = document.getElementById("whatsappLink");
  whatsappLink.addEventListener("click", e => {
    e.preventDefault();
    openWhatsApp("سلام، برای دریافت اطلاعات درباره محصولات و خدمات ELECOMEN پیام می‌دهم.");
  });

  const form = document.getElementById("contactForm");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(`پیام وب‌سایت الکامن - ${data.get("subject")}`);
    const body = encodeURIComponent(
      `نام: ${data.get("name")}\nشماره تماس: ${data.get("phone")}\nموضوع: ${data.get("subject")}\n\nپیام:\n${data.get("message")}`
    );
    if (CONFIG.contactEmail === "info@example.com") {
      document.getElementById("formMessage").textContent =
        "برای دریافت پیام‌ها، ایمیل واقعی را در فایل js/script.js و بخش CONFIG جایگزین کنید.";
      return;
    }
    window.location.href = `mailto:${CONFIG.contactEmail}?subject=${subject}&body=${body}`;
    document.getElementById("formMessage").textContent = "در حال باز کردن برنامه ایمیل...";
  });

  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));

  document.getElementById("year").textContent = new Date().getFullYear();
  renderProducts();
})();
