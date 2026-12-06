/**
 * =========================================================================
 * РКО НАВИГАТОР · 3D-КАРТА, РАСКРЫТИЕ БАНКОВ, КАЛЬКУЛЯТОР И КОРОТКАЯ ФОРМА
 * Работает совместно с js/config.js и js/app.js (все CPA-ссылки через RKO_CONFIG)
 * =========================================================================
 */
document.addEventListener("DOMContentLoaded", function () {
    initMobileDrawer();
    initHero3DCard();
    initBankDrawers();
    initShortLeadFormUX();
    initCobaltCalculator();
    initScrollReveals();
});

function initMobileDrawer() {
    const burger = document.getElementById("navBurger");
    const drawer = document.getElementById("mobileDrawer");
    if (!burger || !drawer) return;

    function close() {
        burger.classList.remove("open");
        drawer.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
    }

    burger.addEventListener("click", () => {
        const willOpen = !drawer.classList.contains("open");
        burger.classList.toggle("open", willOpen);
        drawer.classList.toggle("open", willOpen);
        burger.setAttribute("aria-expanded", String(willOpen));
        document.body.style.overflow = willOpen ? "hidden" : "";
    });

    drawer.querySelectorAll("a").forEach(a => a.addEventListener("click", close));
}

function initHero3DCard() {
    const stage = document.getElementById("stage3d");
    const rig = document.getElementById("cardRig");
    const glare = document.getElementById("cardGlare");
    const sw = document.getElementById("cardSwitcher");
    const t1 = document.getElementById("floatTag1");
    const t2 = document.getElementById("floatTag2");
    if (!stage || !rig || !sw) return;

    const previews = {
        ozon: {
            name: "Озон Банк", logo: "images/banks/ozon.png",
            sub: "Счёт ежедневных выплат", main: "0 ₽ · до 13%",
            foot: "СБП от 0,4% · бухгалтерия 0 ₽", pill: "№1 для селлеров", bg: "#0E1A36",
            tag1: '<span class="tnum" style="color:#0D9488">0 ₽</span> регистрация ИП онлайн',
            tag2: 'СБП от 0,4% · карта до 3 млн ₽'
        },
        alfa: {
            name: "Альфа-Банк", logo: "images/banks/alfa.png",
            sub: "Акция «Альфа-Выгодно»", main: "0 ₽ · 5 000 б.",
            foot: "Эквайринг 1% · терминалы 0 ₽", pill: "Рознице и сайтам", bg: "#2B1018",
            tag1: '<span class="tnum" style="color:#EF3124">5 000 б.</span> «Альфа-Выгодно»',
            tag2: 'Терминалы 0 ₽ · эквайринг 1%'
        },
        vtb: {
            name: "ВТБ Бизнес", logo: "images/banks/vtb.png",
            sub: "Вывод на личную карту ВТБ", main: "0% без лимита",
            foot: "3 мес. 0 ₽ · ЭДО 1 год 0 ₽", pill: "Крупный вывод", bg: "#0A1B47",
            tag1: '<span class="tnum" style="color:#0A2896">0 ₽</span> регистрация ИП / ООО',
            tag2: 'Без лимита на карту ВТБ 0%'
        },
        wb: {
            name: "WB Банк", logo: "images/banks/wb.svg",
            sub: "Депозит и ВЭД с Китаем 0,29%", main: "до 14,8% год.",
            foot: "АУСН 0 ₽ · кроме ИП на НПД", pill: "Импорт и WB", bg: "#261032",
            tag1: '<span class="tnum" style="color:#A81C9E">0 ₽</span> АУСН и бухгалтерия',
            tag2: 'ВЭД Китай 0,29% · не для НПД'
        }
    };

    function apply(key, animateTags) {
        const p = previews[key] || previews.ozon;
        document.getElementById("cardLogo").src = p.logo;
        document.getElementById("cardName").textContent = p.name;
        document.getElementById("cardSub").textContent = p.sub;
        document.getElementById("cardMain").textContent = p.main;
        document.getElementById("cardFoot").textContent = p.foot;
        document.getElementById("cardPill").textContent = p.pill;
        document.getElementById("cardFront").style.background = p.bg;

        if (t1 && t2) {
            if (animateTags) {
                t1.classList.add("swap");
                t2.classList.add("swap");
                setTimeout(() => {
                    t1.innerHTML = p.tag1;
                    t2.innerHTML = p.tag2;
                    t1.classList.remove("swap");
                    t2.classList.remove("swap");
                }, 130);
            } else {
                t1.innerHTML = p.tag1;
                t2.innerHTML = p.tag2;
            }
        }

        sw.querySelectorAll("button").forEach(b => b.classList.toggle("active", b.dataset.key === key));
    }

    // При старте сразу синхронизируем обе плашки с Озон Банком
    apply("ozon", false);

    sw.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-key]");
        if (btn) apply(btn.dataset.key, true);
    });

    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (!isTouch) {
        rig.style.transform = "rotateY(-8deg) rotateX(6deg)";
        stage.addEventListener("pointermove", (e) => {
            const r = stage.getBoundingClientRect();
            const nx = (e.clientX - r.left) / r.width - 0.5;
            const ny = (e.clientY - r.top) / r.height - 0.5;
            rig.style.transform = `rotateY(${nx * 22}deg) rotateX(${-ny * 16}deg)`;
            if (glare) {
                glare.style.setProperty("--mx", `${(nx + 0.5) * 100}%`);
                glare.style.setProperty("--my", `${(ny + 0.5) * 100}%`);
            }
        });
        stage.addEventListener("pointerleave", () => {
            rig.style.transform = "rotateY(-8deg) rotateX(6deg)";
        });
    } else {
        rig.style.transform = "rotateY(-4deg) rotateX(3deg)";
    }
}

function initBankDrawers() {
    document.querySelectorAll(".bank-more-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const card = btn.closest(".bank-card");
            if (!card) return;
            const expanded = card.classList.toggle("is-expanded");
            btn.setAttribute("aria-expanded", String(expanded));
            const label = btn.querySelector("span");
            if (label) label.textContent = expanded ? "Скрыть подробности" : "Подробнее о тарифе";
        });
    });
}

function initShortLeadFormUX() {
    const form = document.getElementById("lead-form");
    if (!form) return;
    const extraWrap = document.getElementById("messengerExtraWrap");
    const contactInput = document.getElementById("lead-messenger-contact");
    const phoneInput = document.getElementById("lead-phone");
    const selectedInput = document.getElementById("selected-messenger");

    function updateVisibility(channel) {
        if (!extraWrap || !contactInput) return;
        const needExtra = channel === "telegram" || channel === "vk";
        extraWrap.classList.toggle("visible", needExtra);
        contactInput.required = needExtra;
        if (!needExtra && phoneInput) {
            contactInput.value = channel === "call"
                ? (phoneInput.value || "Звонок в рабочее время")
                : phoneInput.value;
        }
    }

    form.querySelectorAll(".messenger-pill").forEach(pill => {
        pill.addEventListener("click", () => {
            const ch = pill.getAttribute("data-channel") || "whatsapp";
            updateVisibility(ch);
        });
    });

    if (phoneInput && contactInput) {
        phoneInput.addEventListener("input", () => {
            const ch = selectedInput ? selectedInput.value : "whatsapp";
            if (ch === "whatsapp" || ch === "call") {
                contactInput.value = phoneInput.value;
            }
        });
    }

    updateVisibility(selectedInput ? selectedInput.value : "whatsapp");
}

function initCobaltCalculator() {
    const slCash = document.getElementById("slCash");
    const slPay = document.getElementById("slPay");
    const slAcq = document.getElementById("slAcq");
    const chkNewbie = document.getElementById("chkNewbie");
    const chkNpd = document.getElementById("chkNpd");
    const selRegion = document.getElementById("selRegion");
    if (!slCash) return;

    const MODELS = [
        { key: "ozon", short: "Озон Банк", logo: "images/banks/ozon.png", monthly: 0, freeCash: 150000, overPct: 0.015, freePay: 5, payCost: 49, sbp: 0.004, card: 0.022, newbie: true, npd: true, regions: null },
        { key: "alfa", short: "Альфа-Банк", logo: "images/banks/alfa.png", monthly: 0, freeCash: 100000, overPct: 0.019, freePay: 3, payCost: 99, sbp: 0.004, card: 0.01, newbie: true, npd: true, regions: null },
        { key: "vtb", short: "ВТБ Бизнес", logo: "images/banks/vtb.png", monthly: 0, freeCash: 5000000, overPct: 0, freePay: 5, payCost: 49, sbp: 0.004, card: 0.013, newbie: true, npd: true, regions: null },
        { key: "sber", short: "СберБизнес", logo: "images/banks/sber.png", monthly: 0, freeCash: 300000, overPct: 0.015, freePay: 3, payCost: 100, sbp: 0.004, card: 0.02, newbie: false, npd: false, regions: null },
        { key: "tochka", short: "Точка Банк", logo: "images/banks/tochka.svg", monthly: 700, freeCash: 1000000, overPct: 0.015, freePay: 10, payCost: 60, sbp: 0.004, card: 0.0114, newbie: true, npd: true, regions: null },
        { key: "ubrir", short: "УБРиР", logo: "images/banks/ubrir.png", monthly: 0, freeCash: 400000, overPct: 0.015, freePay: 5, payCost: 50, sbp: 0.004, card: 0.018, newbie: true, npd: true, regions: null },
        { key: "uralsib", short: "Уралсиб", logo: "images/banks/uralsib.png", monthly: 0, freeCash: 150000, overPct: 0.015, freePay: 3, payCost: 19, sbp: 0.004, card: 0.019, newbie: true, npd: true, regions: null },
        { key: "psb", short: "ПСБ", logo: "images/banks/psb.png", monthly: 0, freeCash: 1000000, overPct: 0.01, freePay: 5, payCost: 45, sbp: 0.004, card: 0.009, newbie: true, npd: true, regions: null },
        { key: "bspb", short: "БСПБ", logo: "images/banks/bspb.png", monthly: 0, freeCash: 300000, overPct: 0.012, freePay: 5, payCost: 40, sbp: 0.004, card: 0.018, newbie: true, npd: true, regions: ["spb", "msk", "klg", "nsk"] },
        { key: "wb", short: "WB Банк", logo: "images/banks/wb.svg", monthly: 0, freeCash: 350000, overPct: 0.012, freePay: 5, payCost: 49, sbp: 0.004, card: 0.02, newbie: true, npd: false, regions: null }
    ];

    const fmt = (n) => new Intl.NumberFormat("ru-RU").format(Math.round(n)) + " ₽";

    function recalc() {
        const cash = Number(slCash.value);
        const pay = Number(slPay.value);
        const acq = Number(slAcq.value);
        const isNew = chkNewbie.checked;
        const isNpd = chkNpd.checked;
        const reg = selRegion.value;

        document.getElementById("outCash").textContent = fmt(cash);
        document.getElementById("outPay").textContent = pay + " шт.";
        document.getElementById("outAcq").textContent = fmt(acq);

        const scored = MODELS.map(m => {
            const extraCash = Math.max(0, cash - m.freeCash);
            const extraPay = Math.max(0, pay - m.freePay);
            const monthly = Math.round(m.monthly + extraCash * m.overPct + extraPay * m.payCost + acq * (0.45 * m.sbp + 0.55 * m.card));
            const ok = (!isNew || m.newbie) && (!isNpd || m.npd) && (!m.regions || reg === "all" || m.regions.includes(reg));
            return { ...m, yearly: monthly * 12, ok };
        });

        scored.sort((a, b) => {
            if (a.ok !== b.ok) return a.ok ? -1 : 1;
            if (reg === "yar") {
                if (a.key === "psb") return -1;
                if (b.key === "psb") return 1;
            }
            return a.yearly - b.yearly;
        });

        const eligible = scored.filter(x => x.ok);
        const best = eligible[0] || scored[0];
        const maxY = Math.max(...eligible.map(x => x.yearly), 12000);
        const save = Math.max(0, Math.round((maxY - best.yearly) * 0.72));

        document.getElementById("resLogo").src = best.logo;
        document.getElementById("resName").textContent = best.short;
        document.getElementById("resYearly").textContent = fmt(best.yearly);
        document.getElementById("resSave").textContent = "до " + fmt(save);

        const cta = document.getElementById("resCta");
        cta.setAttribute("data-bank", best.key);
        if (reg === "yar" && best.key === "psb") {
            cta.setAttribute("data-action", "yaroslavl");
        } else {
            cta.removeAttribute("data-action");
        }
        cta.textContent = "Открыть счёт в " + best.short;
        if (typeof window.initPartnerLinksAndTracking === "function") {
            window.initPartnerLinksAndTracking();
        }

        const bars = document.getElementById("resBars");
        bars.innerHTML = eligible.slice(0, 5).map(b => {
            const pct = Math.max(8, Math.round((b.yearly / Math.max(maxY, 1)) * 100));
            return `<div class="bar-item"><span>${b.short}</span><div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div><strong class="tnum" style="text-align:right">${fmt(b.yearly)}</strong></div>`;
        }).join("");

        scored.forEach(item => {
            const costEl = document.querySelector(`[data-calc-cost="${item.key}"]`);
            if (costEl) costEl.textContent = fmt(item.yearly) + " / год";
            const card = costEl ? costEl.closest(".bank-card") : null;
            if (card) card.classList.toggle("calc-ineligible", !item.ok);
        });
    }

    [slCash, slPay, slAcq, chkNewbie, chkNpd, selRegion].forEach(el => el.addEventListener("input", recalc));
    recalc();
}

function initScrollReveals() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
        els.forEach(e => e.classList.add("in"));
        return;
    }
    const io = new IntersectionObserver((entries) => {
        entries.forEach(en => {
            if (en.isIntersecting) {
                en.target.classList.add("in");
                io.unobserve(en.target);
            }
        });
    }, { threshold: 0.08 });
    els.forEach(el => io.observe(el));
}
