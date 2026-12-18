/**
 * =======================================================================
 * ГЛАВНЫЙ ФАЙЛ НАСТРОЕК ВИТРИНЫ РКО (MASTER CONFIG 2026–2027)
 * =======================================================================
 * Все ссылки, счетчики и отображаемые условия банков настраиваются ЗДЕСЬ.
 * Порядок банков соответствует текущему рейтингу на сайте (1–9).
 *
 * Памятка перед публикацией:
 * 1. Замените тестовые ссылки https://leads.su/click/demo_* на ваши реальные CPA-ссылки.
 * 2. Впишите ваш реальный номер счетчика Яндекс.Метрики (yandexMetrikaId).
 */

const RKO_CONFIG = {
    // 1. Адрес сайта (заполните, когда подключите постоянный домен)
    siteUrl: "https://rkonavigator.ru",

    // 2. Идентификатор счетчика Яндекс.Метрики (замените на ваш номер)
    yandexMetrikaId: "114728691",

    // 3. Контакты и Telegram
    telegramChannelUrl: "https://t.me/fin_konsult_2026",
    telegramBotUrl: "",
    leadEmail: "",

    // 4. ПАРТНЕРСКИЕ ССЫЛКИ И АКТУАЛЬНЫЕ УСЛОВИЯ БАНКОВ (в порядке рейтинга 1–9)
    banks: {
        // 1 место: Озон Банк (РКО + Регистрация ИП/ООО 0 ₽ + Эквайринг от 0,4%)
        ozon: {
            name: "Озон Банк (Ozon Бизнес)",
            partnerUrl: "https://rko-group.ru/s/LvKNg4EK",
            partnerRegUrl: "https://t.fincpanetwork.ru/click/61172/955?erid=2W5zFHPj8YH",
            partnerAcquiringUrl: "https://rko-group.ru/s/Q3hIOKH1",
            partnerInternetAcquiringUrl: "https://rko-group.ru/s/nAHRqPiZ",
            bonusText: "0 ₽ обслуживание навсегда + 5 платежей бесплатно на старте (до 25 на PRO), эквайринг СБП от 0,4% (карты 2,2%), до 13% на остаток и онлайн-бухгалтерия 0 ₽",
            monthlyFee: "0 ₽ навсегда без условий",
            limitFreeCash: "До 150 000 ₽ / мес 0% СБП (до 3 млн ₽ по бизнес-карте)",
            rating: "4.9 / 5.0"
        },

        // 2 место: Альфа-Банк (РКО + Регистрация ИП/ООО 0 ₽ + Эквайринг 1%)
        alfa: {
            name: "Альфа-Банк",
            partnerUrl: "https://rko-group.ru/s/hjaq0Y7y",
            partnerRegUrl: "https://t.fincpanetwork.ru/click/61172/337?erid=2W5zFJerRPE",
            partnerAcquiringUrl: "https://trk.ppdu.ru/click/jJPHzSWC?erid=2SDnjcA5Pke&siteId=30797",
            partnerInternetAcquiringUrl: "https://t.fincpanetwork.ru/click/61172/413?erid=2W5zFGtZcRN", // Ссылка на интернет-эквайринг Альфа-Банка
            bonusText: "Акция: 5 000 баллов «Альфа-Выгодно» новым клиентам + торговый эквайринг 1%, 0 ₽ аренда терминалов и до 300 000 ₽ партнерских бонусов",
            monthlyFee: "0 ₽ навсегда без условий",
            limitFreeCash: "До 100 000 ₽ / мес 0%",
            rating: "4.8 / 5.0"
        },

        // 3 место: ВТБ Бизнес (РКО + Регистрация ИП/ООО 0 ₽ + Эквайринг от 1,3%)
        vtb: {
            name: "ВТБ Бизнес",
            partnerUrl: "https://rko-group.ru/s/DL6zDPSX",
            partnerRegUrl: "https://trk.ppdu.ru/click/yb31w90s?erid=Kra23bNL5&siteId=30797",
            partnerAcquiringUrl: "https://rko-group.ru/s/bYHLK2Kl",
            bonusText: "0 ₽ перевод на карту физлица без ограничений + бесплатная регистрация ИП/ООО без госпошлины и ЭДО на 1 год",
            monthlyFee: "0 ₽ на старте (3 мес без условий)",
            limitFreeCash: "0 ₽ без лимита на карту ВТБ",
            rating: "4.8 / 5.0"
        },

        // 4 место: СберБизнес (строго для действующего бизнеса старше 30 дней)
        sber: {
            name: "СберБизнес",
            partnerUrl: "https://advt.pro/product/ProductId~01M2FX3MFX0F2T22W3WJEKV6EA!ExecutorId~01M750WVVR023R62VK9PX20ACM!UserId~01M750WV6XVECP36VCF2VWFBS1!LegacyUserId~6160171?w_source=menu",
            bonusText: "0 ₽ платежи внутри Сбера + 300 000 ₽ вывод под 0% (для действующих ИП и ООО со сроком от 30 дней)",
            monthlyFee: "0 ₽ навсегда без условий",
            limitFreeCash: "До 300 000 ₽ / мес 0% на карту Сбера",
            rating: "4.8 / 5.0"
        },

        // 5 место: Точка Банк (РКО + Регистрация бизнеса 0 ₽)
        tochka: {
            name: "Точка Банк",
            partnerUrl: "https://rko-group.ru/s/6wwc7cXX",
            partnerRegUrl: "https://rko-group.ru/s/hmxBlW4q",
            bonusText: "Скидка 80% на 3 мес. + онлайн-бухгалтерия (УСН) 0 ₽, эквайринг от 1,14% и бонусы до 360 000 ₽",
            monthlyFee: "Скидка 80% на 3 мес. (пакеты от 700 ₽)",
            limitFreeCash: "До 1 000 000 ₽ / мес 0%",
            rating: "4.9 / 5.0"
        },

        // 6 место: УБРиР (Уральский банк)
        ubrir: {
            name: "УБРиР (Уральский банк)",
            partnerUrl: "https://t.fincpanetwork.ru/click/61172/631?erid=2W5zFHvrcYQ",
            bonusText: "3 месяца за 0 ₽ на тарифе «Взлетай» + до 20% кэшбэк на АЗС (временно трафикбэк на аналог 0 ₽)",
            monthlyFee: "0 ₽ (3 мес за 0 ₽ на «Взлетай»)",
            limitFreeCash: "До 400 000 ₽ / мес 0%",
            rating: "4.8 / 5.0"
        },

        // 7 место: Банк Уралсиб
        uralsib: {
            name: "Банк Уралсиб",
            partnerUrl: "https://trk.ppdu.ru/click/L5B7Pw26?erid=2SDnjeEL8mp&siteId=30797",
            bonusText: "Платежки юрлицам всего 19 ₽ + кэшбэк до 7% по бизнес-карте и зарплатный проект за 1 000 ₽/год",
            monthlyFee: "0 ₽ (Тариф «Стартовый»)",
            limitFreeCash: "До 150 000 ₽ / мес 0%",
            rating: "4.8 / 5.0"
        },

        // 8 место: Промсвязьбанк (ПСБ)
        psb: {
            name: "Промсвязьбанк (ПСБ)",
            partnerUrl: "https://rko-group.ru/s/4si7uLG3",
            partnerYaroslavlUrl: "https://rko-group.ru/s/y7wKdIu1",
            bonusText: "Вывод физлицам до 1 млн ₽ под 0% (акция «Легкий перевод» 6 мес. безлимит) + эквайринг от 0,9% и кэшбэк до 10%",
            monthlyFee: "От 0 ₽ (дистанционное открытие)",
            limitFreeCash: "До 1 млн ₽ 0% (акция 6 мес. безлимит)",
            rating: "4.8 / 5.0"
        },

        // 9 место: Банк «Санкт-Петербург» (СПб и ЛО, Москва, Калининград, Новосибирск)
        bspb: {
            name: "Банк «Санкт-Петербург» (БСПБ)",
            partnerUrl: "https://t.fincpanetwork.ru/click/61172/591?erid=2W5zFH4SETs",
            partnerRegUrl: "https://t.fincpanetwork.ru/click/61172/869?erid=2W5zFHHmT37",
            bonusText: "Регистрация ИП/ООО 0 ₽ (без госпошлины 4 000 ₽, до 12 мес. обслуживания 0 ₽, подарок на выбор) + выездной сервис 0 ₽ и вывод до 300 000 ₽/мес 0%",
            monthlyFee: "0 ₽ первые месяцы (до 12 мес. при рег.)",
            limitFreeCash: "До 300 000 ₽ / мес 0% на карту БСПБ",
            rating: "4.8 / 5.0"
        },

        // 10 место: WB Банк (Вайлдберриз Банк — для ИП и ООО, селлеров WB, кроме ИП на НПД)
        wb: {
            name: "WB Банк (Вайлдберриз Банк)",
            partnerUrl: "https://rko-group.ru/s/ABxA0t1O",
            bonusText: "0 ₽ («Бизнес Лайт») + 3 мес. 0 ₽ на Плюс/Про, депозиты до 14,11%–14,8%, АУСН и онлайн-бухгалтерия 0 ₽, ВЭД с Китаем от 0,29%",
            monthlyFee: "0 ₽ навсегда («Бизнес Лайт»)",
            limitFreeCash: "До 350 000 ₽ / мес 0% на свой счёт (до 3 млн ₽ на Про)",
            rating: "4.9 / 5.0"
        },

        // 11 место: Совкомбанк (тарифы «Комфорт», «Успех», «Премиум»; не для владельцев Халвы)
        sovcom: {
            name: "Совкомбанк",
            partnerUrl: "https://rko-group.ru/s/tZ4D3OhD",
            bonusText: "Тарифы «Комфорт», «Успех», «Премиум»: реквизиты за 3 минуты, кредиты бизнесу до 10 млн ₽, выездной менеджер за 1 час, 2 300 отделений",
            monthlyFee: "От 0 ₽ (3 мес. по акции) / «Комфорт»",
            limitFreeCash: "Бесплатные переводы физлицам в рамках лимитов тарифа",
            rating: "4.8 / 5.0"
        },

        // 12 место: Россельхозбанк (РСХБ — оплачиваются платные тарифы от 650 ₽/мес)
        rshb: {
            name: "Россельхозбанк (РСХБ)",
            partnerUrl: "https://rko-group.ru/s/Iy0G03BF",
            bonusText: "Тариф «Базовый комфорт» от 650 ₽/мес (5 внешних переводов 0 ₽), «Расчётный эконом» 1 250 ₽ (20 переводов), реквизиты за минуты и выездной сервис",
            monthlyFee: "От 650 ₽ / мес («Базовый комфорт»)",
            limitFreeCash: "По лимитам выбранного тарифа",
            rating: "4.7 / 5.0"
        },

        // Т-Банк (Торговый эквайринг + РКО: от 1,2% карты, от 0,2% QR; строго > 30 дней, не НПД)
        tbank: {
            name: "Т-Банк (Т-Бизнес)",
            partnerUrl: "https://rko-group.ru/s/JBKJTwRP",
            partnerAcquiringUrl: "https://rko-group.ru/s/JBKJTwRP",
            bonusText: "Торговый эквайринг от 1,2% (QR от 0,2%), бесплатная аренда и доставка терминала, до 4 мес. РКО 0 ₽",
            monthlyFee: "До 4 мес. 0 ₽",
            limitFreeCash: "До 1 000 000 ₽ / мес на тарифе «Профессиональный»",
            rating: "4.9 / 5.0"
        }
    },

    // 5. Настройки приема заявок с формы консультации (Email + опционально Telegram)
    leadNotification: {
        email: "",
        formSubmitUrl: "https://formsubmit.co/ajax/01e41ebab78bacc9957d217778c29cce",
        enabledTelegram: false, // Поставьте true, если хотите дублировать заявки с формы себе в Telegram
        botToken: "ВАШ_ТОКЕН_БОТА",
        adminChatId: "ВАШ_CHAT_ID"
    },

    // 6. Дополнительные вертикали: Дебетовые карты, Кредитные карты, ОСАГО
    verticals: {
        cards: {
            vtb_debit: { name: "ВТБ Дебетовая карта МИР", type: "debit", url: "https://rko-group.ru/s/VCd3rVGk" },
            psb_debit: { name: "ПСБ «Твой Кешбэк» МИР", type: "debit", url: "https://trk.ppdu.ru/click/oWHoRSIM?erid=2SDnjdLskVi&siteId=30797" },
            alfa_debit: { name: "Альфа-Банк «Апельсиновая карта»", type: "debit", url: "https://t.fincpanetwork.ru/click/61172/556?erid=2W5zFGy1aGQ" },
            tbank_black: { name: "Т-Банк Black МИР", type: "debit", url: "https://rko-group.ru/s/kUDhNKru" },
            alfa_credit: { name: "Альфа-Банк Кредитная карта 60 дней", type: "credit", url: "https://t.fincpanetwork.ru/click/61172/339?erid=2W5zFJjJPEG" },
            tbank_platinum: { name: "Т-Банк Кредитная карта Platinum", type: "credit", url: "https://rko-group.ru/s/holpYuJq" },
            halva: { name: "Совкомбанк Карта рассрочки* «Халва»", type: "credit", url: "https://rko-group.ru/s/9NITLMOC" }
        },
        osago: {
            pampaduWidgetUrl: "",
            partnerUrl: "https://b2c.pampadu.ru/index.html#a06097d4-df8d-426f-b831-19edfbbfc96e"
        }
    }
};

// Экспорт для браузера
if (typeof window !== "undefined") {
    window.RKO_CONFIG = RKO_CONFIG;
}
