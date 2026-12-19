/**
 * =========================================================================
 * РКО НАВИГАТОР · 3D-КАРТА, CRO-ПРЕСЕТЫ, СВЯЗКА 2 БАНКОВ, UTM MESSAGE MATCH
 * Работает совместно с js/config.js и js/app.js (все CPA-ссылки через RKO_CONFIG)
 * =========================================================================
 */
document.addEventListener("DOMContentLoaded", function () {
    initMobileDrawer();
    const utmPreset = initUtmMessageMatch();
    initHero3DCard(utmPreset.heroBank);
    initBankDrawers();
    initShortLeadFormUX();
    initCobaltCalculator(utmPreset.calcPreset);
    initScrollReveals();
    initMetrikaGoals();
    initVerticalOffers();
});

function reachYmGoal(goal, params) {
    try {
        const counterId = (window.RKO_CONFIG && window.RKO_CONFIG.yandexMetrikaId) || 114728691;
        if (typeof window.ym === "function") {
            if (params) {
                window.ym(counterId, "reachGoal", goal, params);
            } else {
                window.ym(counterId, "reachGoal", goal);
            }
        }
    } catch (e) {}
}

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

/**
 * CRO #6: Персонализация заголовка и пресета под UTM-источник (Message Match)
 */
function initUtmMessageMatch() {
    const params = new URLSearchParams(window.location.search);
    const content = (params.get("utm_content") || "").toLowerCase();
    const city = (params.get("city") || "").toLowerCase();
    const h1 = document.getElementById("heroTitle");
    const lead = document.getElementById("heroLead");
    let heroBank = "ozon";
    let calcPreset = null;

    if (city === "yaroslavl" || content.includes("yaroslavl") || content.includes("article_14")) {
        if (h1) h1.textContent = "Счёт для бизнеса в Ярославле с выводом до 1 млн ₽";
        if (lead) lead.textContent = "Сравнили 10 банков для ИП и ООО в Ярославской области: спецтариф ПСБ с 6 месяцами безлимитного вывода, Озон, Альфа и ВТБ.";
        calcPreset = "yaroslavl";
    } else if (content.includes("115") || content.includes("article_21") || content.includes("article_2")) {
        if (h1) h1.textContent = "Основной и резервный счёт за 0 ₽ для защиты от 115-ФЗ";
        if (lead) lead.textContent = "Калькулятор подберёт основную связку и второй бесплатный банк заранее, чтобы запрос документов не остановил работу бизнеса.";
        calcPreset = "sellers";
    } else if (content.includes("acq") || content.includes("article_18") || content.includes("article_5")) {
        if (h1) h1.textContent = "Эквайринг от 0,4% по СБП и счёт для бизнеса за 0 ₽";
        if (lead) lead.textContent = "Сравните торговый и интернет-эквайринг Озон Банка, Альфы и ВТБ без аренды терминалов и наценок агрегаторов.";
        heroBank = "alfa";
        calcPreset = "retail";
    } else if (content.includes("ved") || content.includes("1688") || content.includes("article_19")) {
        if (h1) h1.textContent = "Счёт для закупок в Китае и ВЭД с комиссией от 0,12%";
        if (lead) lead.textContent = "Сравните БСПБ (от 0,12% в 4 регионах) и WB Банк (Китай от 0,29%) с бесплатными резервными счетами для селлеров.";
        heroBank = "wb";
        calcPreset = "china";
    } else if (content.includes("cashout") || content.includes("article_17")) {
        if (h1) h1.textContent = "Вывод 500 000–1 000 000 ₽ на личную карту под 0%";
        if (lead) lead.textContent = "Подберите банк без скрытых 2–3% за перевод собственных денег: ВТБ без лимита, ПСБ до 1 млн ₽ и Точка.";
        heroBank = "vtb";
        calcPreset = "cashout";
    }

    return { heroBank, calcPreset };
}

/**
 * CRO #1: Интерактивная 3D-карта + динамические плашки + прямая CPA-кнопка
 */
function initHero3DCard(initialBank) {
    const stage = document.getElementById("stage3d");
    const rig = document.getElementById("cardRig");
    const glare = document.getElementById("cardGlare");
    const sw = document.getElementById("cardSwitcher");
    const t1 = document.getElementById("floatTag1");
    const t2 = document.getElementById("floatTag2");
    const directCta = document.getElementById("cardDirectCta");
    if (!stage || !rig || !sw) return;

    const previews = {
        ozon: {
            name: "Озон Банк", logo: "images/banks/ozon.png",
            sub: "Счёт ежедневных выплат", main: "0 ₽ · до 13%",
            foot: "СБП от 0,4% · бухгалтерия 0 ₽", pill: "№1 для селлеров", bg: "#0E1A36",
            tag1: '<span class="tnum" style="color:#0D9488">0 ₽</span> регистрация ИП онлайн',
            tag2: 'СБП от 0,4% · карта до 3 млн ₽',
            ctaLabel: "Открыть счёт в Озон Банке"
        },
        alfa: {
            name: "Альфа-Банк", logo: "images/banks/alfa.png",
            sub: "Акция «Альфа-Выгодно»", main: "0 ₽ · 5 000 б.",
            foot: "Эквайринг 1% · терминалы 0 ₽", pill: "Рознице и сайтам", bg: "#2B1018",
            tag1: '<span class="tnum" style="color:#EF3124">5 000 б.</span> «Альфа-Выгодно»',
            tag2: 'Терминалы 0 ₽ · эквайринг 1%',
            ctaLabel: "Открыть счёт в Альфа-Банке"
        },
        vtb: {
            name: "ВТБ Бизнес", logo: "images/banks/vtb.png",
            sub: "Вывод на личную карту ВТБ", main: "0% без лимита",
            foot: "3 мес. 0 ₽ · ЭДО 1 год 0 ₽", pill: "Крупный вывод", bg: "#0A1B47",
            tag1: '<span class="tnum" style="color:#0A2896">0 ₽</span> регистрация ИП / ООО',
            tag2: 'Без лимита на карту ВТБ 0%',
            ctaLabel: "Открыть счёт в ВТБ Бизнес"
        },
        wb: {
            name: "WB Банк", logo: "images/banks/wb.svg",
            sub: "Депозит и ВЭД с Китаем 0,29%", main: "до 14,8% год.",
            foot: "АУСН 0 ₽ · кроме ИП на НПД", pill: "Импорт и WB", bg: "#261032",
            tag1: '<span class="tnum" style="color:#A81C9E">0 ₽</span> АУСН и бухгалтерия',
            tag2: 'ВЭД Китай 0,29% · не для НПД',
            ctaLabel: "Открыть счёт в WB Банке"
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

        if (directCta) {
            directCta.setAttribute("data-bank", key);
            directCta.textContent = p.ctaLabel;
            if (typeof window.initPartnerLinksAndTracking === "function") {
                window.initPartnerLinksAndTracking();
            }
        }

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

    apply(initialBank || "ozon", false);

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

/**
 * CRO #2, #3, #4: Пресеты 1-клик + связка 2 счетов + автосортировка рейтинга
 */
function initCobaltCalculator(initialPreset) {
    const slCash = document.getElementById("slCash");
    const slPay = document.getElementById("slPay");
    const slAcq = document.getElementById("slAcq");
    const slBalance = document.getElementById("slBalance");
    const chkNewbie = document.getElementById("chkNewbie");
    const chkNpd = document.getElementById("chkNpd");
    const selRegion = document.getElementById("selRegion");
    const sortToggle = document.getElementById("sortByCalcBtn");
    if (!slCash) return;

    const MODELS = [
        { key: "ozon", short: "Озон Банк", logo: "images/banks/ozon.png", monthly: 0, freeCash: 150000, overPct: 0.015, freePay: 5, payCost: 49, sbp: 0.004, card: 0.022, balanceRate: 0.13, newbie: true, npd: true, regions: null, freeTariff: true },
        { key: "alfa", short: "Альфа-Банк", logo: "images/banks/alfa.png", monthly: 0, freeCash: 100000, overPct: 0.019, freePay: 3, payCost: 99, sbp: 0.004, card: 0.01, balanceRate: 0, newbie: true, npd: true, regions: null, freeTariff: true },
        { key: "vtb", short: "ВТБ Бизнес", logo: "images/banks/vtb.png", monthly: 0, freeCash: 5000000, overPct: 0, freePay: 5, payCost: 49, sbp: 0.004, card: 0.013, balanceRate: 0, newbie: true, npd: true, regions: null, freeTariff: true },
        { key: "sber", short: "СберБизнес", logo: "images/banks/sber.png", monthly: 0, freeCash: 300000, overPct: 0.015, freePay: 3, payCost: 100, sbp: 0.004, card: 0.02, balanceRate: 0, newbie: false, npd: false, regions: null, freeTariff: true },
        { key: "tochka", short: "Точка Банк", logo: "images/banks/tochka.svg", monthly: 700, freeCash: 1000000, overPct: 0.015, freePay: 10, payCost: 60, sbp: 0.004, card: 0.0114, balanceRate: 0, newbie: true, npd: false, regions: null, freeTariff: false },
        { key: "ubrir", short: "УБРиР", logo: "images/banks/ubrir.png", monthly: 0, freeCash: 400000, overPct: 0.015, freePay: 5, payCost: 50, sbp: 0.004, card: 0.018, balanceRate: 0, newbie: true, npd: true, regions: null, freeTariff: true },
        { key: "uralsib", short: "Уралсиб", logo: "images/banks/uralsib.png", monthly: 0, freeCash: 150000, overPct: 0.015, freePay: 3, payCost: 19, sbp: 0.004, card: 0.019, balanceRate: 0, newbie: true, npd: true, regions: null, freeTariff: true },
        { key: "psb", short: "ПСБ", logo: "images/banks/psb.png", monthly: 0, freeCash: 1000000, overPct: 0.01, freePay: 5, payCost: 45, sbp: 0.004, card: 0.009, balanceRate: 0, newbie: true, npd: true, regions: null, freeTariff: true },
        { key: "bspb", short: "БСПБ", logo: "images/banks/bspb.png", monthly: 0, freeCash: 300000, overPct: 0.012, freePay: 5, payCost: 40, sbp: 0.004, card: 0.018, balanceRate: 0, newbie: true, npd: true, regions: ["spb", "msk", "klg", "nsk"], freeTariff: true },
        { key: "wb", short: "WB Банк", logo: "images/banks/wb.svg", monthly: 0, freeCash: 350000, overPct: 0.012, freePay: 5, payCost: 49, sbp: 0.004, card: 0.02, balanceRate: 0.1411, newbie: true, npd: false, regions: null, freeTariff: true },
        { key: "sovcom", short: "Совкомбанк", logo: "images/banks/sovcom.svg", monthly: 370, freeCash: 300000, overPct: 0.015, freePay: 15, payCost: 39, sbp: 0.004, card: 0.018, balanceRate: 0, newbie: true, npd: true, regions: null, freeTariff: false },
        { key: "rshb", short: "РСХБ", logo: "images/banks/rshb.svg", monthly: 650, freeCash: 150000, overPct: 0.015, freePay: 20, payCost: 55, sbp: 0.004, card: 0.019, balanceRate: 0, newbie: true, npd: true, regions: null, freeTariff: false },
        { key: "tbank", short: "Т-Банк (эквайринг)", logo: "images/banks/tbank.svg", monthly: 0, freeCash: 300000, overPct: 0.015, freePay: 5, payCost: 49, sbp: 0.002, card: 0.012, balanceRate: 0, newbie: false, npd: false, regions: null, freeTariff: true }
    ];

    const PRESETS = {
        start:     { cash: 100000, pay: 3,  acq: 50000,  bal: 50000,  newbie: true,  npd: false, reg: "all" },
        sellers:   { cash: 300000, pay: 5,  acq: 0,      bal: 300000, newbie: false, npd: false, reg: "all" },
        cashout:   { cash: 700000, pay: 8,  acq: 0,      bal: 150000, newbie: false, npd: false, reg: "all" },
        retail:    { cash: 200000, pay: 10, acq: 600000, bal: 200000, newbie: false, npd: false, reg: "all" },
        ooo:       { cash: 150000, pay: 25, acq: 0,      bal: 0,      newbie: false, npd: false, reg: "all" },
        china:     { cash: 300000, pay: 15, acq: 0,      bal: 400000, newbie: false, npd: false, reg: "spb" },
        yaroslavl: { cash: 400000, pay: 8,  acq: 150000, bal: 200000, newbie: false, npd: false, reg: "yar" }
    };

    const fmt = (n) => new Intl.NumberFormat("ru-RU").format(Math.round(n)) + " ₽";
    let autoSort = false;
    let lastScored = [];

    function applySort() {
        const list = document.querySelector(".cards-list");
        if (!list || !lastScored.length) return;
        const orderKeys = autoSort ? lastScored.map(x => x.key) : MODELS.map(x => x.key);
        const cardsByKey = {};
        list.querySelectorAll(".bank-card").forEach(c => {
            const btn = c.querySelector("[data-bank]");
            if (btn) cardsByKey[btn.getAttribute("data-bank")] = c;
        });
        orderKeys.forEach((k, idx) => {
            const c = cardsByKey[k];
            if (!c) return;
            list.appendChild(c);
            const num = c.querySelector(".rank-num");
            if (num) num.textContent = "#" + (idx + 1);
        });
    }

    function recalc(shouldSortNow) {
        const cash = Number(slCash.value);
        const pay = Number(slPay.value);
        const acq = Number(slAcq.value);
        const bal = slBalance ? Number(slBalance.value) : 0;
        const isNew = chkNewbie.checked;
        const isNpd = chkNpd.checked;
        const reg = selRegion.value;

        document.getElementById("outCash").textContent = fmt(cash);
        document.getElementById("outPay").textContent = pay + " шт.";
        document.getElementById("outAcq").textContent = fmt(acq);
        const outBalEl = document.getElementById("outBalance");
        if (outBalEl) outBalEl.textContent = fmt(bal);

        const scored = MODELS.map(m => {
            const extraCash = Math.max(0, cash - m.freeCash);
            const extraPay = Math.max(0, pay - m.freePay);
            const monthly = Math.round(m.monthly + extraCash * m.overPct + extraPay * m.payCost + acq * (0.45 * m.sbp + 0.55 * m.card));
            const yearly = monthly * 12;
            const yearlyIncome = Math.round(bal * (m.balanceRate || 0));
            const netYearly = yearly - yearlyIncome;
            const ok = (!isNew || m.newbie) && (!isNpd || m.npd) && (!m.regions || reg === "all" || m.regions.includes(reg));
            return { ...m, yearly, yearlyIncome, netYearly, ok };
        });

        scored.sort((a, b) => {
            if (a.ok !== b.ok) return a.ok ? -1 : 1;
            if (reg === "yar") {
                if (a.key === "psb") return -1;
                if (b.key === "psb") return 1;
            }
            return a.netYearly - b.netYearly;
        });
        lastScored = scored;

        const eligible = scored.filter(x => x.ok);
        const best = eligible[0] || scored[0];
        // Второй бесплатный резервный банк под 115-ФЗ (приоритет: Озон -> Альфа -> ВТБ)
        const reservePref = ["ozon", "alfa", "vtb", "uralsib"];
        let reserve = reservePref
            .map(k => eligible.find(x => x.key === k && x.key !== best.key))
            .find(Boolean) || eligible[1] || scored[1];

        const maxY = Math.max(...eligible.map(x => x.yearly), 12000);
        const save = Math.max(0, Math.round((maxY - best.yearly) * 0.72));

        document.getElementById("resLogo").src = best.logo;
        document.getElementById("resName").textContent = best.short;
        const resYearlyEl = document.getElementById("resYearly");
        if (best.netYearly < 0) {
            resYearlyEl.textContent = "+" + fmt(Math.abs(best.netYearly));
            resYearlyEl.style.color = "#5EEAD4";
        } else {
            resYearlyEl.textContent = fmt(best.netYearly);
            resYearlyEl.style.color = "";
        }
        document.getElementById("resSave").textContent = "до " + fmt(save);

        const cta = document.getElementById("resCta");
        cta.setAttribute("data-bank", best.key);
        if (reg === "yar" && best.key === "psb") cta.setAttribute("data-action", "yaroslavl");
        else cta.removeAttribute("data-action");
        cta.textContent = "Открыть счёт в " + best.short;

        const resNameEl = document.getElementById("resReserveName");
        const resCtaEl = document.getElementById("resReserveCta");
        if (resNameEl && resCtaEl && reserve) {
            resNameEl.textContent = reserve.short + " (0 ₽ навсегда / старт)";
            resCtaEl.setAttribute("data-bank", reserve.key);
            resCtaEl.textContent = "Открыть резерв";
        }

        if (typeof window.initPartnerLinksAndTracking === "function") {
            window.initPartnerLinksAndTracking();
        }

        const bars = document.getElementById("resBars");
        bars.innerHTML = eligible.slice(0, 6).map(b => {
            const pct = Math.max(8, Math.round((b.yearly / Math.max(maxY, 1)) * 100));
            return `<div class="bar-item"><span>${b.short}</span><div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div><strong class="tnum" style="text-align:right">${fmt(b.yearly)}</strong></div>`;
        }).join("");

        scored.forEach(item => {
            const costEl = document.querySelector(`[data-calc-cost="${item.key}"]`);
            if (costEl) costEl.textContent = fmt(item.yearly) + " / год";
            const card = costEl ? costEl.closest(".bank-card") : null;
            if (card) {
                card.classList.toggle("calc-ineligible", !item.ok);
                card.classList.toggle("is-best-pick", item.key === best.key);
            }
        });

        if (shouldSortNow) {
            autoSort = true;
            if (sortToggle) sortToggle.classList.add("active");
        }
        if (autoSort) applySort();
    }

    function applyPreset(name) {
        const p = PRESETS[name];
        if (!p) return;
        slCash.value = p.cash;
        slPay.value = p.pay;
        slAcq.value = p.acq;
        if (slBalance && p.bal !== undefined) slBalance.value = p.bal;
        chkNewbie.checked = p.newbie;
        chkNpd.checked = p.npd;
        selRegion.value = p.reg;
        document.querySelectorAll(".preset-btn").forEach(b => b.classList.toggle("active", b.dataset.preset === name));
        recalc(true);
    }

    document.querySelectorAll(".preset-btn").forEach(btn => {
        btn.addEventListener("click", () => applyPreset(btn.dataset.preset));
    });

    if (sortToggle) {
        sortToggle.addEventListener("click", () => {
            autoSort = !autoSort;
            sortToggle.classList.toggle("active", autoSort);
            applySort();
        });
    }

    [slCash, slPay, slAcq, slBalance, chkNewbie, chkNpd, selRegion].filter(Boolean).forEach(el => {
        el.addEventListener("input", () => {
            document.querySelectorAll(".preset-btn").forEach(b => b.classList.remove("active"));
            recalc(true);
        });
    });

    if (initialPreset && PRESETS[initialPreset]) {
        applyPreset(initialPreset);
    } else {
        recalc(false);
    }

    // Автоотключение акций по дате (data-expires / data-after-expire)
    const now = new Date();
    document.querySelectorAll("[data-expires]").forEach(el => {
        if (now > new Date(el.getAttribute("data-expires"))) el.style.display = "none";
    });
    document.querySelectorAll("[data-after-expire]").forEach(el => {
        if (now > new Date(el.getAttribute("data-after-expire"))) el.style.display = "";
    });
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

/**
 * Трекинг целей Яндекс.Метрики (114728691) для всех CRO-элементов и кликов по банкам
 */
function initMetrikaGoals() {
    // 1. Переключение банка на 3D-карте
    const sw = document.getElementById("cardSwitcher");
    if (sw) {
        sw.addEventListener("click", (e) => {
            const btn = e.target.closest("button[data-key]");
            if (btn) reachYmGoal("hero_3d_card_switch", { bank: btn.dataset.key });
        });
    }

    // 2. Прямая CPA-кнопка на 3D-карте
    const directCta = document.getElementById("cardDirectCta");
    if (directCta) {
        directCta.addEventListener("click", () => {
            const bank = directCta.getAttribute("data-bank") || "unknown";
            reachYmGoal("hero_3d_direct_cta", { bank });
            reachYmGoal("bank_click_" + bank);
        });
    }

    // 3. Пресеты калькулятора в 1 клик
    document.querySelectorAll(".preset-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            reachYmGoal("calc_preset_click", { preset: btn.getAttribute("data-preset") || "custom" });
        });
    });

    // 4. Главная и резервная CTA-кнопки калькулятора
    const resCta = document.getElementById("resCta");
    if (resCta) {
        resCta.addEventListener("click", () => {
            const bank = resCta.getAttribute("data-bank") || "unknown";
            reachYmGoal("calc_primary_cta", { bank });
            reachYmGoal("bank_click_" + bank);
        });
    }
    const resReserveCta = document.getElementById("resReserveCta");
    if (resReserveCta) {
        resReserveCta.addEventListener("click", () => {
            const bank = resReserveCta.getAttribute("data-bank") || "unknown";
            reachYmGoal("calc_reserve_cta", { bank });
            reachYmGoal("bank_click_" + bank);
        });
    }

    // 5. Переключение сортировки рейтинга по калькулятору
    const sortToggle = document.getElementById("sortByCalcBtn");
    if (sortToggle) {
        sortToggle.addEventListener("click", () => {
            const mode = sortToggle.classList.contains("active") ? "calc_best" : "default_rating";
            reachYmGoal("rating_sort_toggle", { mode });
        });
    }

    // 6. Раскрытие подробностей банка (стрелочка в карточке)
    document.querySelectorAll(".bank-more-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const card = btn.closest(".bank-card");
            if (!card || !card.classList.contains("is-expanded")) return;
            const bankEl = card.querySelector("[data-bank]");
            const bank = bankEl ? bankEl.getAttribute("data-bank") : "unknown";
            reachYmGoal("bank_drawer_open", { bank });
        });
    });

    // 7. Делегированный трекинг всех партнёрских кликов [data-bank] (рейтинг, таблица, эквайринг, внутренние страницы)
    document.addEventListener("click", (e) => {
        const a = e.target.closest("a[data-bank]");
        if (!a) return;
        if (a.id === "cardDirectCta" || a.id === "resCta" || a.id === "resReserveCta") return;
        const bank = a.getAttribute("data-bank") || "unknown";
        const action = a.getAttribute("data-action") || "rko";
        reachYmGoal("bank_card_cta", { bank, action });
        reachYmGoal("bank_click_" + bank);
    });

    // 8. Отправка короткой формы консультации
    const leadForm = document.getElementById("lead-form");
    if (leadForm) {
        leadForm.addEventListener("submit", () => {
            reachYmGoal("lead_form_submit");
        });
    }
}

/**
 * Инициализация ссылок и целей для дополнительных вертикалей (/cards/, /osago/)
 */
function initVerticalOffers() {
    const cfg = (window.RKO_CONFIG && window.RKO_CONFIG.verticals) || {};
    const params = new URLSearchParams(window.location.search);
    const sub1 = params.get("utm_source") || "direct_web";
    const sub2 = params.get("utm_content") || "vertical_hub";

    document.querySelectorAll("[data-vertical-offer]").forEach(el => {
        const key = el.getAttribute("data-vertical-offer");
        let targetUrl = "";
        if (key === "osago" && cfg.osago) {
            targetUrl = cfg.osago.partnerUrl || "";
        } else if (cfg.cards && cfg.cards[key]) {
            targetUrl = cfg.cards[key].url || "";
        }
        if (targetUrl && targetUrl !== "#lead-form") {
            const sep = targetUrl.includes("?") ? "&" : "?";
            el.setAttribute("href", `${targetUrl}${sep}sub1=${encodeURIComponent(sub1)}&sub2=${encodeURIComponent(sub2)}`);
            el.setAttribute("target", "_blank");
            el.setAttribute("rel", "noopener nofollow");
        } else {
            el.setAttribute("href", "../#lead-form");
            el.removeAttribute("target");
        }
        el.addEventListener("click", () => {
            if (key === "osago") {
                reachYmGoal("osago_cta_click");
            } else {
                reachYmGoal("card_cta_click", { offer: key });
            }
        });
    });

    const osagoWrap = document.getElementById("osagoWidgetContainer");
    if (osagoWrap && cfg.osago && cfg.osago.pampaduWidgetUrl) {
        const s = document.createElement("script");
        s.src = cfg.osago.pampaduWidgetUrl;
        s.async = true;
        osagoWrap.innerHTML = "";
        osagoWrap.appendChild(s);
    }
}
