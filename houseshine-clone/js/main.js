/* House Shine — comportamento da home
   Banner rotativo, menu, revelação no scroll, vídeo sob demanda, formulário. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ── Cabeçalho: sombra ao rolar ─────────────────────────────────── */
  var head = document.querySelector(".site-head");
  var toTop = document.getElementById("backToTop");

  function onScroll() {
    var y = window.scrollY;
    if (head) head.classList.toggle("is-stuck", y > 8);
    if (toTop) toTop.hidden = y < 400;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
    });
  }

  /* ── Menu mobile ────────────────────────────────────────────────── */
  var burger = document.querySelector(".burger");
  var navList = document.getElementById("menu-principal");

  function closeNav() {
    if (!burger) return;
    burger.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
  }

  if (burger) {
    burger.addEventListener("click", function () {
      var open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!open));
      document.body.classList.toggle("nav-open", !open);
    });

    navList.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeNav();
        document.querySelectorAll(".dropdown.is-open").forEach(function (d) {
          d.classList.remove("is-open");
          var t = d.querySelector(".dropdown__toggle");
          if (t) t.setAttribute("aria-expanded", "false");
        });
      }
    });
  }

  /* ── Dropdown de serviços ───────────────────────────────────────── */
  var dropdown = document.querySelector(".dropdown");
  var dropToggle = document.querySelector(".dropdown__toggle");

  if (dropdown && dropToggle) {
    function isDesktop() {
      return window.innerWidth > 900;
    }

    function setOpen(state) {
      dropdown.classList.toggle("is-open", state);
      dropToggle.setAttribute("aria-expanded", String(state));
    }

    // desktop: hover e foco abrem o painel; clique fecha não é usado
    dropToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      if (isDesktop()) return;
      setOpen(!dropdown.classList.contains("is-open"));
    });

    dropdown.addEventListener("mouseenter", function () {
      if (isDesktop()) setOpen(true);
    });
    dropdown.addEventListener("mouseleave", function () {
      if (isDesktop()) setOpen(false);
    });
    dropdown.addEventListener("focusin", function () {
      if (isDesktop()) setOpen(true);
    });
    dropdown.addEventListener("focusout", function (e) {
      if (isDesktop() && !dropdown.contains(e.relatedTarget)) setOpen(false);
    });

    document.addEventListener("click", function (e) {
      if (!dropdown.contains(e.target)) setOpen(false);
    });
  }

  /* ── Banner rotativo ────────────────────────────────────────────── */
  var slides = Array.prototype.slice.call(document.querySelectorAll(".hero__slide"));
  var dots = Array.prototype.slice.call(document.querySelectorAll(".hero__dot"));
  var countNow = document.querySelector(".hero__count-now");
  var hero = document.querySelector(".hero");
  var current = 0;
  var timer = null;
  var DELAY = 6500;

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function goTo(index) {
    if (!slides.length) return;
    current = (index + slides.length) % slides.length;

    slides.forEach(function (slide, i) {
      var active = i === current;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", active ? "false" : "true");
    });

    dots.forEach(function (dot, i) {
      var active = i === current;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));
    });

    if (countNow) countNow.textContent = pad(current + 1);
  }

  function start() {
    stop();
    if (reduceMotion.matches || document.hidden) return;
    timer = window.setInterval(function () {
      goTo(current + 1);
    }, DELAY);
  }

  function stop() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  if (slides.length) {
    goTo(0);

    document.querySelectorAll(".hero__arrow").forEach(function (btn) {
      btn.addEventListener("click", function () {
        goTo(current + Number(btn.dataset.dir));
        start();
      });
    });

    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () {
        goTo(i);
        start();
      });
    });

    if (hero) {
      hero.addEventListener("mouseenter", stop);
      hero.addEventListener("mouseleave", start);
      hero.addEventListener("focusin", stop);
      hero.addEventListener("focusout", start);
    }

    document.addEventListener("visibilitychange", function () {
      document.hidden ? stop() : start();
    });

    // gesto horizontal no celular
    var startX = null;
    if (hero) {
      hero.addEventListener("touchstart", function (e) {
        startX = e.touches[0].clientX;
      }, { passive: true });

      hero.addEventListener("touchend", function (e) {
        if (startX === null) return;
        var dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 55) goTo(current + (dx < 0 ? 1 : -1));
        startX = null;
        start();
      }, { passive: true });
    }

    start();
    reduceMotion.addEventListener("change", start);
  }

  /* ── Revelação no scroll ────────────────────────────────────────── */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

  if (revealItems.length) {
    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
      revealItems.forEach(function (el) { el.classList.add("is-visible"); });
    } else {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.01 });

      revealItems.forEach(function (el) { observer.observe(el); });
    }
  }

  /* ── Vídeo sob demanda ──────────────────────────────────────────── */
  var facade = document.querySelector(".video__facade");
  if (facade) {
    facade.addEventListener("click", function () {
      var id = facade.dataset.video;
      var frame = document.createElement("iframe");
      frame.src = "https://www.youtube.com/embed/" + id + "?autoplay=1&rel=0&modestbranding=1";
      frame.title = "Apresentação House Shine";
      frame.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture");
      frame.setAttribute("allowfullscreen", "");
      facade.replaceWith(frame);
    });
  }

  /* ── Serviço escolhido pré-preenche o formulário ────────────────── */
  var form = document.getElementById("form-orcamento");
  var servicoField = form ? form.querySelector('[name="servico"]') : null;

  function fieldOf(el) {
    return el.closest(".field");
  }

  function setError(el, message) {
    var wrap = fieldOf(el);
    var slot = wrap ? wrap.querySelector('[data-error-for="' + el.name + '"]') : null;
    if (wrap) wrap.classList.add("is-invalid");
    if (slot) slot.textContent = message;
    el.setAttribute("aria-invalid", "true");
  }

  function clearError(el) {
    var wrap = fieldOf(el);
    var slot = wrap ? wrap.querySelector('[data-error-for="' + el.name + '"]') : null;
    if (wrap) wrap.classList.remove("is-invalid");
    if (slot) slot.textContent = "";
    el.removeAttribute("aria-invalid");
  }

  function pickService(name) {
    if (!servicoField || !name) return;
    Array.prototype.slice.call(servicoField.options).some(function (opt) {
      if (opt.value === name || opt.textContent.trim() === name) {
        servicoField.value = opt.value || opt.textContent.trim();
        return true;
      }
      return false;
    });
    if (servicoField.value === name) clearError(servicoField);
  }

  document.querySelectorAll("[data-servico]").forEach(function (link) {
    link.addEventListener("click", function () {
      pickService(link.dataset.servico);
      closeNav();
    });
  });

  /* ── Formulário de orçamento ────────────────────────────────────── */
  if (form) {
    var success = document.getElementById("form-success");
    var successText = success ? success.querySelector("[data-success-text]") : null;

    var rules = {
      nome: function (v) {
        return v.trim().length >= 3 ? "" : "Informe seu nome.";
      },
      whatsapp: function (v) {
        var digits = v.replace(/\D/g, "");
        return digits.length >= 10 ? "" : "Informe um WhatsApp com DDD.";
      },
      cep: function (v) {
        var digits = v.replace(/\D/g, "");
        return digits.length === 8 ? "" : "Informe um CEP válido (8 dígitos).";
      },
      servico: function (v) {
        return v ? "" : "Selecione o tipo de serviço.";
      }
    };

    form.querySelectorAll("input, select").forEach(function (el) {
      el.addEventListener("input", function () { clearError(el); });
      el.addEventListener("change", function () { clearError(el); });
    });

    var cep = form.querySelector('[name="cep"]');
    if (cep) {
      cep.addEventListener("input", function () {
        var d = cep.value.replace(/\D/g, "").slice(0, 8);
        cep.value = d.length > 5 ? d.slice(0, 5) + "-" + d.slice(5) : d;
      });
    }

    var whats = form.querySelector('[name="whatsapp"]');
    if (whats) {
      whats.addEventListener("input", function () {
        var d = whats.value.replace(/\D/g, "").slice(0, 11);
        if (d.length > 7) {
          whats.value = "(" + d.slice(0, 2) + ") " + d.slice(2, 7) + "-" + d.slice(7);
        } else if (d.length > 2) {
          whats.value = "(" + d.slice(0, 2) + ") " + d.slice(2);
        } else {
          whats.value = d;
        }
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var firstBad = null;

      Object.keys(rules).forEach(function (name) {
        var el = form.querySelector('[name="' + name + '"]');
        if (!el) return;
        var message = rules[name](el.value);
        if (message) {
          setError(el, message);
          if (!firstBad) firstBad = el;
        } else {
          clearError(el);
        }
      });

      if (firstBad) {
        if (success) success.hidden = true;
        firstBad.focus();
        return;
      }

      var nome = form.querySelector('[name="nome"]').value.trim().split(" ")[0];
      var servico = form.querySelector('[name="servico"]').value;
      var cepValue = form.querySelector('[name="cep"]').value;

      if (successText) {
        successText.textContent =
          nome + ", recebemos seu pedido de " + servico.toLowerCase() +
          " para o CEP " + cepValue +
          ". A unidade responsável pela sua região entra em contato pelo WhatsApp.";
      }
      if (success) {
        success.hidden = false;
        success.scrollIntoView({ block: "nearest", behavior: reduceMotion.matches ? "auto" : "smooth" });
      }

      form.querySelectorAll("input, textarea").forEach(function (el) {
        if (el.name !== "servico") el.value = "";
      });
      form.querySelectorAll('select').forEach(function (el) { el.value = ""; });
    });
  }
})();
