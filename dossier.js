'use strict';
(() => {
  const CANON = 'https://xn--d1achthjkdi0h.xn--p1ai/';
  const MAIL = 'omosfpp@outlook.com';
  const CONSUMER = 'https://xn--80ahca2bhagjll.xn--p1ai/';
  const SAMPLE_TS = '2026-12-12T10:00:00+03:00';
  const DOCS = [
    {id:'certificate', no:'01', title:'Удостоверение добровольной верификации функционального продукта', short:'Удостоверение'},
    {id:'expert', no:'02', title:'Экспертное заключение по функциональным свойствам', short:'Экспертное заключение'},
    {id:'lab', no:'03', title:'Выписка из протокола лабораторных испытаний', short:'Выписка из протокола'},
    {id:'sampling', no:'04', title:'Акт отбора проб и методического аудита', short:'Акт отбора проб'}
  ];

  const REGISTRY = {
    '4607001230014': {
      gtin:'4607001230014',
      name:'Хлебцы ржаные «Северная нива» с пищевыми волокнами',
      short:'Хлебцы «Северная нива»',
      category:'Хлеб и выпечка',
      form:'Хлебцы хрустящие, 150 г',
      portion:'30 г (3 хлебца)',
      batch:'СН-ХЛ-2612',
      version:'Рецептура 2.4',
      maker:'ООО «Северная нива»',
      inn:'7704123450',
      ogrn:'1027700123450',
      status:'demo',
      statusLabel:'Учебный образец · демонстрация статуса',
      validUntil:'12.12.2027',
      claims:[
        {name:'Источник пищевых волокон', value:'6,4 г / 100 г', basis:'Не менее 3 г / 100 г, ТР ТС 022/2011, прил. 5'},
        {name:'Сохранение волокон после выпечки', value:'6,2 г / 100 г', basis:'Отклонение в пределах неопределённости метода'}
      ],
      metrics:[
        ['Пищевые волокна, 100 г','6,4 г','±0,4 г','ГОСТ Р 54014 / ферментативно-гравиметрический'],
        ['Пищевые волокна, порция 30 г','1,9 г','—','Расчёт от измеренного значения'],
        ['Белок, 100 г','9,1 г','±0,3 г','Кьельдаль, N×6,25'],
        ['Влажность','6,8 %','±0,2 %','ГОСТ 21094'],
        ['После выпечки, волокна','6,2 г / 100 г','±0,4 г','Контрольная точка технологии']
      ],
      expert:'Заявленное свойство «источник пищевых волокон» подтверждено для указанной рецептуры и партии. Вывод не переносится на иные вкусы линейки и не является заявлением о лечебном эффекте.',
      sampling:'Проба отобрана с линии фасовки партии СН-ХЛ-2612. Методический аудит подтвердил соответствие единиц, порции и режима выпечки карточке продукта. Разрывов прослеживаемости не выявлено.',
      limits:'Только GTIN 4607001230014, рецептура 2.4 и партия СН-ХЛ-2612. Документ не заменяет декларацию о соответствии, сведения ФСА, маркировку «Честный ЗНАК» и требования ТР ТС ЕАЭС.'
    },
    '4607001230021': {
      gtin:'4607001230021',
      name:'Батончик злаковый протеиновый «Полесье»',
      short:'Батончик «Полесье»',
      category:'Батончики',
      form:'Батончик в индивидуальной упаковке, 50 г',
      portion:'50 г (1 батончик)',
      batch:'ПЛ-БТ-118',
      version:'Рецептура 1.7',
      maker:'ООО «Полесье Фудс»',
      inn:'7705234561',
      ogrn:'1027700234561',
      status:'demo',
      statusLabel:'Учебный образец · демонстрация статуса',
      validUntil:'12.12.2027',
      claims:[
        {name:'Высокое содержание белка', value:'22,0 г / 100 г', basis:'Не менее 20 % энергетической ценности за счёт белка'},
        {name:'Белок на порцию', value:'11,0 г / 50 г', basis:'Измерение готового продукта, не сумма сырья'}
      ],
      metrics:[
        ['Белок, 100 г','22,0 г','±0,5 г','Кьельдаль, N×6,25'],
        ['Белок, порция 50 г','11,0 г','—','Расчёт от измеренного значения'],
        ['Пищевые волокна, 100 г','7,8 г','±0,4 г','Ферментативно-гравиметрический метод'],
        ['Сахара, 100 г','14,2 г','±0,6 г','ВЭЖХ'],
        ['Энергетическая ценность','398 ккал','—','Расчёт по ТР ТС 022/2011']
      ],
      expert:'Показатель белка подтверждён в готовом батончике. Заявление о спортивном результате не рассматривалось: состав не равен эффекту. Для специализированного питания потребовалась бы отдельная проверка категории.',
      sampling:'Проба отобрана из транспортной партии ПЛ-БТ-118 после фасовки. Аудит методики подтвердил, что белок измерен в готовом изделии, а не принят по спецификации концентрата.',
      limits:'Только GTIN 4607001230021, рецептура 1.7 и партия ПЛ-БТ-118. Не является разрешением на спортивное заявление и не заменяет государственные реестры.'
    },
    '4607001230038': {
      gtin:'4607001230038',
      name:'Хлеб пшенично-ржаной «Бородино лаборатория» обогащённый',
      short:'Хлеб «Бородино лаборатория»',
      category:'Хлеб и выпечка',
      form:'Формовой хлеб, 500 г',
      portion:'50 г',
      batch:'БЛ-ХБ-044',
      version:'Рецептура 3.1',
      maker:'ООО «Бородино лаборатория»',
      inn:'7706345673',
      ogrn:'1027700345672',
      status:'demo',
      statusLabel:'Учебный образец · демонстрация статуса',
      validUntil:'12.12.2027',
      claims:[
        {name:'Источник пищевых волокон', value:'5,1 г / 100 г', basis:'Готовый хлеб после выпечки и охлаждения'},
        {name:'Обогащение тиамином', value:'0,28 мг / 100 г', basis:'Сохранение после выпечки в пределах программы стабильности'}
      ],
      metrics:[
        ['Пищевые волокна, 100 г','5,1 г','±0,3 г','Ферментативно-гравиметрический метод'],
        ['Тиамин (B1), 100 г','0,28 мг','±0,03 мг','ВЭЖХ'],
        ['Тиамин после выпечки','0,26 мг / 100 г','±0,03 мг','Контроль стабильности'],
        ['Влажность мякиша','44,5 %','±0,5 %','ГОСТ 21094'],
        ['Белок, 100 г','7,4 г','±0,3 г','Кьельдаль, N×5,7']
      ],
      expert:'Подтверждены пищевые волокна и сохранение внесённого тиамина после выпечки. Вывод ограничен проверенным режимом выпечки и сроком реализации, указанным в карточке партии.',
      sampling:'Пробы отобраны после охлаждения партии БЛ-ХБ-044. Методический аудит сверил закладку обогатителя, температуру печи и время выдержки с программой испытаний.',
      limits:'Только GTIN 4607001230038, рецептура 3.1 и партия БЛ-ХБ-044. Обогащение не трактуется как лечебное свойство и не подменяет обязательную маркировку.'
    },
    '4607012340016': {
      "gtin": "4607012340016",
      "name": "Хлеб «Полевой белок»",
      "short": "Хлеб «Полевой белок»",
      "category": "Функциональная выпечка",
      "form": "100 г готового хлеба",
      "portion": "100 г готового хлеба",
      "batch": "Не представлено в учебной карточке",
      "version": "Не представлено в учебной карточке",
      "maker": "ООО «Учебная пекарня Север»",
      "inn": "Не представлено в учебной карточке",
      "ogrn": "Не представлено в учебной карточке",
      "status": "demo",
      "statusLabel": "Учебный образец · демонстрация статуса",
      "validUntil": "",
      "source": "consumer-demo",
      "claims": [
        {
          "name": "Белок",
          "value": "12,0 г",
          "basis": "Учебные ориентиры потребительской карточки; не результат испытаний."
        },
        {
          "name": "Пищевые волокна",
          "value": "6,4 г",
          "basis": "Учебные ориентиры потребительской карточки; не результат испытаний."
        },
        {
          "name": "Сахара",
          "value": "2,1 г",
          "basis": "Учебные ориентиры потребительской карточки; не результат испытаний."
        }
      ],
      "metrics": [
        [
          "Белок",
          "12,0 г",
          "Не указана",
          "Учебный ориентир; метод не представлен"
        ],
        [
          "Пищевые волокна",
          "6,4 г",
          "Не указана",
          "Учебный ориентир; метод не представлен"
        ],
        [
          "Сахара",
          "2,1 г",
          "Не указана",
          "Учебный ориентир; метод не представлен"
        ]
      ],
      "expert": "В учебной потребительской карточке экспертное заключение не представлено. Вывод о подтверждении свойств не делается.",
      "sampling": "Сведения об отборе проб и акте методического аудита не представлены. Прослеживаемость не подтверждена.",
      "limits": "Учебный образец интерфейса, не результат верификации. Досье демонстрирует структуру бланков; доказательные документы, реквизиты испытаний и подписи не представлены."
    },
    '4607012340023': {
      "gtin": "4607012340023",
      "name": "Батончик «Овсяная клетка»",
      "short": "Батончик «Овсяная клетка»",
      "category": "Функциональный снек",
      "form": "1 батончик 50 г",
      "portion": "1 батончик 50 г",
      "batch": "Не представлено в учебной карточке",
      "version": "Не представлено в учебной карточке",
      "maker": "ООО «Образец Функционального Питания»",
      "inn": "Не представлено в учебной карточке",
      "ogrn": "Не представлено в учебной карточке",
      "status": "demo",
      "statusLabel": "Учебный образец · демонстрация статуса",
      "validUntil": "",
      "source": "consumer-demo",
      "claims": [
        {
          "name": "Белок",
          "value": "18,0 г",
          "basis": "Учебные ориентиры потребительской карточки; не результат испытаний."
        },
        {
          "name": "Пищевые волокна",
          "value": "7,0 г",
          "basis": "Учебные ориентиры потребительской карточки; не результат испытаний."
        },
        {
          "name": "Сахара",
          "value": "4,8 г",
          "basis": "Учебные ориентиры потребительской карточки; не результат испытаний."
        }
      ],
      "metrics": [
        [
          "Белок",
          "18,0 г",
          "Не указана",
          "Учебный ориентир; метод не представлен"
        ],
        [
          "Пищевые волокна",
          "7,0 г",
          "Не указана",
          "Учебный ориентир; метод не представлен"
        ],
        [
          "Сахара",
          "4,8 г",
          "Не указана",
          "Учебный ориентир; метод не представлен"
        ]
      ],
      "expert": "В учебной потребительской карточке экспертное заключение не представлено. Вывод о подтверждении свойств не делается.",
      "sampling": "Сведения об отборе проб и акте методического аудита не представлены. Прослеживаемость не подтверждена.",
      "limits": "Учебный образец интерфейса, не результат верификации. Досье демонстрирует структуру бланков; доказательные документы, реквизиты испытаний и подписи не представлены."
    },
    '4607012340030': {
      "gtin": "4607012340030",
      "name": "Хлебцы «Гречишный лист»",
      "short": "Хлебцы «Гречишный лист»",
      "category": "Функциональная выпечка",
      "form": "100 г хлебцев",
      "portion": "100 г хлебцев",
      "batch": "Не представлено в учебной карточке",
      "version": "Не представлено в учебной карточке",
      "maker": "ООО «Учебная пекарня Север»",
      "inn": "Не представлено в учебной карточке",
      "ogrn": "Не представлено в учебной карточке",
      "status": "demo",
      "statusLabel": "Учебный образец · демонстрация статуса",
      "validUntil": "",
      "source": "consumer-demo",
      "claims": [
        {
          "name": "Белок",
          "value": "11,2 г",
          "basis": "Учебные ориентиры потребительской карточки; не результат испытаний."
        },
        {
          "name": "Пищевые волокна",
          "value": "8,1 г",
          "basis": "Учебные ориентиры потребительской карточки; не результат испытаний."
        },
        {
          "name": "Сахара",
          "value": "1,4 г",
          "basis": "Учебные ориентиры потребительской карточки; не результат испытаний."
        }
      ],
      "metrics": [
        [
          "Белок",
          "11,2 г",
          "Не указана",
          "Учебный ориентир; метод не представлен"
        ],
        [
          "Пищевые волокна",
          "8,1 г",
          "Не указана",
          "Учебный ориентир; метод не представлен"
        ],
        [
          "Сахара",
          "1,4 г",
          "Не указана",
          "Учебный ориентир; метод не представлен"
        ]
      ],
      "expert": "В учебной потребительской карточке экспертное заключение не представлено. Вывод о подтверждении свойств не делается.",
      "sampling": "Сведения об отборе проб и акте методического аудита не представлены. Прослеживаемость не подтверждена.",
      "limits": "Учебный образец интерфейса, не результат верификации. Досье демонстрирует структуру бланков; доказательные документы, реквизиты испытаний и подписи не представлены."
    }
  };

  const $ = id => document.getElementById(id);
  const state = {
    gtin: '',
    product: null,
    doc: 'certificate',
    step: 1,
    stream: null,
    scanTimer: 0,
    app: emptyApp()
  };

  function emptyApp() {
    return {gtin:'', name:'', category:'Хлеб и выпечка', form:'', maker:'', inn:'', ogrn:'', claims:'', use:'internal', license:true};
  }

  function eanCheck(d12) {
    const s = [...d12].reduce((n, ch, i) => n + Number(ch) * (i % 2 === 0 ? 1 : 3), 0);
    return String((10 - (s % 10)) % 10);
  }
  function normalizeGtin(raw) {
    return String(raw || '').replace(/\D/g, '');
  }
  function validGtin(code) {
    if (!/^\d{13}$/.test(code) && !/^\d{8}$/.test(code) && !/^\d{14}$/.test(code)) return false;
    if (code.length === 13) return eanCheck(code.slice(0, 12)) === code[12];
    if (code.length === 14) return eanCheck(code.slice(1, 13)) === code[13] || eanCheck(('0'+code).slice(0,12)) === code[13];
    return true;
  }
  function innOk(v) {
    if (!/^\d{10}$/.test(v)) return false;
    const c = [2,4,10,3,5,9,4,6,8];
    const n = c.reduce((s, k, i) => s + k * Number(v[i]), 0);
    return String((n % 11) % 10) === v[9];
  }
  function ogrnOk(v) {
    if (!/^\d{13}$/.test(v)) return false;
    return String((Number(v.slice(0, 12)) % 11) % 10) === v[12];
  }
  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  }
  async function sha256(text) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  function docId(product, doc) {
    const codes = {certificate:'UDV', expert:'EXP', lab:'LAB', sampling:'AKT'};
    return 'ND-' + (codes[doc.id] || 'DOC') + '-' + product.gtin + '-2026';
  }
  function passportUrl(gtin) {
    return CANON + '#passport/' + gtin;
  }

  function eanSvg(code) {
    const L = ['0001101','0011001','0010011','0111101','0100011','0110001','0101111','0111011','0110111','0001011'];
    const G = ['0100111','0110011','0011011','0100001','0011101','0111001','0000101','0010001','0001001','0010111'];
    const R = ['1110010','1100110','1101100','1000010','1011100','1001110','1010000','1000100','1001000','1110100'];
    const P = ['LLLLLL','LLGLGG','LLGGLG','LLGGGL','LGLLGG','LGGLLG','LGGGLL','LGLGLG','LGLGGL','LGGLGL'];
    const d = code.padStart(13, '0').slice(0, 13);
    let bits = '101';
    const parity = P[Number(d[0])];
    for (let i = 1; i <= 6; i++) bits += (parity[i - 1] === 'L' ? L : G)[Number(d[i])];
    bits += '01010';
    for (let i = 7; i <= 12; i++) bits += R[Number(d[i])];
    bits += '101';
    let x = 10, bars = '';
    for (let i = 0; i < bits.length; i++) {
      const guard = i < 3 || (i >= 45 && i < 50) || i >= 92;
      if (bits[i] === '1') bars += `<rect class="bar" x="${x}" y="0" width="2" height="${guard ? 62 : 54}"/>`;
      x += 2;
    }
    return `<svg class="ean-svg" viewBox="0 0 ${x + 10} 78" role="img" aria-label="Штрихкод EAN-13 ${esc(d)}"><rect class="ean-bg" width="100%" height="100%" fill="#F8F6F0"/>${bars}<text x="${(x + 10) / 2}" y="74" text-anchor="middle">${esc(d)}</text></svg>`;
  }

  function guilloche() {
    let rings = '';
    for (let i = 0; i < 18; i++) {
      const y = 18 + i * 28;
      let d = `M0 ${y}`;
      for (let x = 0; x <= 840; x += 12) d += ` Q ${x + 6} ${y + Math.sin((x + i * 18) / 18) * 7} ${x + 12} ${y}`;
      rings += `<path d="${d}" />`;
    }
    let cols = '';
    for (let i = 0; i < 14; i++) {
      const x = 20 + i * 60;
      let d = `M${x} 0`;
      for (let y = 0; y <= 1188; y += 12) d += ` Q ${x + Math.cos((y + i * 14) / 16) * 6} ${y + 6} ${x} ${y + 12}`;
      cols += `<path d="${d}" />`;
    }
    return `<svg class="guilloche" viewBox="0 0 840 1188" preserveAspectRatio="none" aria-hidden="true">
      <rect x="10" y="10" width="820" height="1168" fill="none" stroke="#B5945B" stroke-width="1.2"/>
      <rect x="16" y="16" width="808" height="1156" fill="none" stroke="#0E2F23" stroke-width="0.6" opacity=".45"/>
      <g fill="none" stroke="#0E2F23" stroke-width="0.45" opacity=".28">${rings}${cols}</g>
      <g fill="none" stroke="#B5945B" stroke-width="0.8">
        <path d="M28 28h36M28 28v36M812 28h-36M812 28v36M28 1160h36M28 1160v-36M812 1160h-36M812 1160v-36"/>
      </g>
    </svg>`;
  }

  function wetSeal(uid) {
    return `<svg class="wet-seal" viewBox="0 0 220 220" role="img" aria-label="Векторная печать образца: ОБРАЗЕЦ · ДОБРОВОЛЬНАЯ ВЕРИФИКАЦИЯ · НУТРИДОСЬЕ">
      <defs>
        <filter id="ink-${uid}" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="${uid.length * 17}" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.35" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <path id="seal-arc-top-${uid}" d="M32,110 a78,78 0 0,1 156,0"/>
        <path id="seal-arc-bot-${uid}" d="M32,110 a78,78 0 0,0 156,0"/>
      </defs>
      <g transform="rotate(-4 110 110)" filter="url(#ink-${uid})" opacity=".92">
        <circle cx="110" cy="110" r="96" fill="none" stroke="#8E2A2A" stroke-width="5.5"/>
        <circle cx="110" cy="110" r="86" fill="none" stroke="#8E2A2A" stroke-width="1.4"/>
        <circle cx="110" cy="110" r="58" fill="none" stroke="#8E2A2A" stroke-width="1.1"/>
        <text fill="#8E2A2A" font-size="9.4" font-family="PT Serif, Times New Roman, serif" letter-spacing="0.6">
          <textPath href="#seal-arc-top-${uid}" startOffset="50%" text-anchor="middle">ОБРАЗЕЦ · НУТРИДОСЬЕ</textPath>
        </text>
        <text fill="#8E2A2A" font-size="8.2" font-family="PT Serif, Times New Roman, serif" letter-spacing="0.35">
          <textPath href="#seal-arc-bot-${uid}" startOffset="50%" text-anchor="middle">ДОБРОВОЛЬНАЯ ВЕРИФИКАЦИЯ</textPath>
        </text>
        <text x="110" y="98" text-anchor="middle" fill="#8E2A2A" font-family="Cormorant Garamond, serif" font-size="22">НД</text>
        <text x="110" y="118" text-anchor="middle" fill="#8E2A2A" font-family="Manrope, sans-serif" font-size="8.4" letter-spacing="1.4">ОБРАЗЕЦ</text>
        <text x="110" y="132" text-anchor="middle" fill="#8E2A2A" font-family="Manrope, sans-serif" font-size="6.6" letter-spacing=".8">НЕ ВЫДАН</text>
      </g>
    </svg>`;
  }

  function rowsFor(product, doc) {
    if (product.source === 'consumer-demo') {
      const rows = [
        ['Статус','Учебный бланк — не выдан и не подтверждает свойства'],
        ['Продукт',product.name],
        ['GTIN / EAN-13',product.gtin],
        ['Организация из учебной карточки', product.maker]
      ];
      if (doc.id === 'certificate') return rows.concat([
        ['Свойства и результаты верификации','Доказательные документы не представлены; факт подтверждения не указан.'],
        ['Срок и область подтверждения','Не установлены'],
        ['Ограничение', product.limits]
      ]);
      if (doc.id === 'expert') return rows.concat([['Вывод эксперта',product.expert],['Основания','Экспертные и лабораторные документы не представлены.']]);
      if (doc.id === 'lab') return rows.concat(product.metrics.map(m => [m[0],m[1] + ' · учебный ориентир, не результат испытаний']),[['Метод и неопределённость','Не представлены'],['Статус','Учебный бланк, не протокол лабораторных испытаний']]);
      return rows.concat([['Отбор проб и методический аудит',product.sampling],['Партия / рецептура','Не представлены'],['Прослеживаемость','Не установлена']]);
    }
    if (doc.id === 'certificate') {
      return [
        ['Вид документа', 'Удостоверение добровольной верификации'],
        ['Продукт', product.name],
        ['GTIN / EAN-13', product.gtin],
        ['Изготовитель', product.maker + ' · ИНН ' + product.inn],
        ['Рецептура и партия', product.version + ' · ' + product.batch],
        ['Свойства в учебном примере', product.claims.map(c => c.name + ' — ' + c.value).join('; ')],
        ['Срок образца записи', 'до ' + product.validUntil],
        ['Границы действия', product.limits]
      ];
    }
    if (doc.id === 'expert') {
      return [
        ['Предмет экспертизы', 'Функциональные свойства готового продукта'],
        ['Продукт / GTIN', product.name + ' / ' + product.gtin],
        ['Заявленные свойства', product.claims.map(c => c.name + ': ' + c.basis).join('; ')],
        ['Вывод эксперта', product.expert],
        ['Что не входит в вывод', 'Лечебный эффект, допуск в торговые сети, государственная регистрация'],
        ['Основания', 'Карточка продукта, лабораторная выписка, акт отбора проб']
      ];
    }
    if (doc.id === 'lab') {
      return [
        ['Объект испытаний', product.name],
        ['Партия / рецептура', product.batch + ' / ' + product.version],
        ['Порция на этикетке', product.portion],
        ...product.metrics.map(m => [m[0], m[1] + ' · неопр. ' + m[2] + ' · ' + m[3]]),
        ['Статус выписки', 'Учебная выписка из образца протокола. Не является протоколом аккредитованной лаборатории.']
      ];
    }
    return [
      ['Объект аудита', product.name + ' · ' + product.maker],
      ['Идентификация', 'GTIN ' + product.gtin + ' · ' + product.batch],
      ['Место отбора', 'Линия фасовки изготовителя'],
      ['Метод отбора', 'Точечные пробы готовой продукции после контрольной точки выпуска'],
      ['Результат аудита', product.sampling],
      ['Прослеживаемость', 'Партия связана с рецептурой, этикеткой и лабораторной выпиской'],
      ['Ограничение', 'Акт образца не заменяет производственный контроль изготовителя']
    ];
  }

  async function renderSheet(product, doc) {
    const id = docId(product, doc);
    const payload = [id, product.gtin, product.batch, doc.title, SAMPLE_TS].join('|');
    const hash = await sha256(payload);
    const qr = NDQR.svg(passportUrl(product.gtin), {label: 'QR-код паспорта ' + product.gtin, dark:'#0E2F23', light:'#F8F6F0'});
    const table = rowsFor(product, doc).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('');
    $('dossier-sheet').innerHTML = `
      ${guilloche()}
      <div class="sheet-watermark" aria-hidden="true">ОБРАЗЕЦ</div>
      <header class="gost-head">
        <div class="gost-mark" aria-hidden="true">
          <svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="none" stroke="#B5945B"/><circle cx="32" cy="32" r="24" fill="none" stroke="#0E2F23" stroke-width=".6"/><text x="32" y="37" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="18" fill="#0E2F23">НД</text></svg>
        </div>
        <div>
          <p class="gost-org">НутриДосье · реестр добровольной верификации функциональных продуктов</p>
          <p class="gost-sub">Авторская разработка О. М. Омельченко · бланк по сетке ГОСТ Р 7.0.97-2025</p>
        </div>
        <p class="gost-form">Форма НД-${esc(doc.no)}<br>ОКУД образца</p>
      </header>
      <p class="gost-place">Учебный образец${product.validUntil ? ' · 12.12.2026' : ''} · № ${esc(id)}</p>
      <h3 class="gost-title">${esc(doc.title)}</h3>
      <p class="gost-lead">Образец электронного бланка. Учебная запись реестра, не выданная изготовителю и не имеющая силы государственного документа.</p>
      <table class="gost-table"><tbody>${table}</tbody></table>
      <div class="gost-close">
        <section class="esign" aria-label="Отметка электронной верификации по ГОСТ Р 7.0.97-2025 пункт 5.23">
          <p class="esign-kicker">Отметка об электронной верификации · ГОСТ Р 7.0.97-2025 п. 5.23</p>
          <p class="esign-title">ДОКУМЕНТ ВИЗУАЛИЗИРОВАН КАК ОБРАЗЕЦ ЭЛЕКТРОННОЙ ЗАПИСИ</p>
          <dl>
            <div><dt>Идентификатор</dt><dd>${esc(id)}</dd></div>
            <div><dt>SHA-256</dt><dd class="hash">${esc(hash)}</dd></div>
            <div><dt>Метка времени</dt><dd>${esc(SAMPLE_TS)}</dd></div>
            <div><dt>Статус подписи</dt><dd>Образец. Усиленная квалифицированная подпись не применялась.</dd></div>
          </dl>
        </section>
        <div class="qr-block">${qr}<span>Паспорт GTIN</span></div>
        <div class="seal-block">${wetSeal(doc.id + product.gtin.slice(-4))}</div>
      </div>
      <p class="gost-foot">Реквизит 31 · QR-код документа размещён у нижнего края. Поля бланка: 20 / 10 / 20 / 20 мм. Образец не подменяет ФСА, «Честный ЗНАК» и ТР ТС ЕАЭС.</p>`;
  }

  function setHidden(el, on) { el.hidden = on; }

  async function openPassport(product, docIdWanted) {
    state.product = product;
    state.gtin = product.gtin;
    state.doc = docIdWanted || 'certificate';
    setHidden($('passport-empty'), true);
    setHidden($('passport-view'), false);
    setHidden($('application'), true);
    $('lookup-error').textContent = '';
    $('barcode-input').value = product.gtin;
    $('passport-status').textContent = product.statusLabel;
    $('consumer-passport').href = CONSUMER + '?gtin=' + encodeURIComponent(product.gtin);
    $('passport-name').textContent = product.name;
    $('passport-meta').textContent = product.category + ' · ' + product.form + ' · ' + product.maker;
    $('passport-gtin').textContent = product.gtin;
    $('passport-batch').textContent = product.source === 'consumer-demo' ? 'Рецептура и партия не представлены' : product.version + ' · партия ' + product.batch;
    $('passport-barcode').innerHTML = eanSvg(product.gtin);
    $('passport-claims').replaceChildren(...product.claims.map(c => {
      const li = document.createElement('li');
      li.innerHTML = `<strong>${esc(c.name)}</strong><span>${esc(c.value)}</span><small>${esc(c.basis)}</small>`;
      return li;
    }));
    $('passport-metrics').innerHTML = product.metrics.map(m => `<tr><th>${esc(m[0])}</th><td data-label="Результат">${esc(m[1])}</td><td data-label="Неопределённость">${esc(m[2])}</td><td data-label="Метод">${esc(m[3])}</td></tr>`).join('');
    renderFolder();
    await renderSheet(product, DOCS.find(d => d.id === state.doc) || DOCS[0]);
    history.replaceState(null, '', '#passport/' + product.gtin);
    $('passport').scrollIntoView({behavior:'smooth', block:'start'});
  }

  function renderFolder() {
    $('folder-tabs').replaceChildren(...DOCS.map(doc => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'folder-tab';
      b.dataset.doc = doc.id;
      b.setAttribute('aria-pressed', String(state.doc === doc.id));
      b.innerHTML = `<span>${doc.no}</span>${esc(doc.short)}`;
      b.onclick = async () => {
        state.doc = doc.id;
        renderFolder();
        await renderSheet(state.product, doc);
      };
      return b;
    }));
  }

  function openApplication(gtin) {
    $('lookup-error').textContent = '';
    state.product = null;
    state.gtin = gtin || '';
    state.app = emptyApp();
    state.app.gtin = gtin || '';
    state.step = 1;
    setHidden($('passport-view'), true);
    setHidden($('passport-empty'), true);
    setHidden($('application'), false);
    fillAppForm();
    renderStep();
    history.replaceState(null, '', '#apply' + (gtin ? '/' + gtin : ''));
    $('application').scrollIntoView({behavior:'smooth', block:'start'});
  }

  function fillAppForm() {
    $('app-gtin').value = state.app.gtin;
    $('app-name').value = state.app.name;
    $('app-category').value = state.app.category;
    $('app-form').value = state.app.form;
    $('app-maker').value = state.app.maker;
    $('app-inn').value = state.app.inn;
    $('app-ogrn').value = state.app.ogrn;
    $('app-claims').value = state.app.claims;
    $('app-use').value = state.app.use;
    $('app-license').checked = state.app.license;
  }

  function collectApp() {
    state.app.gtin = normalizeGtin($('app-gtin').value);
    state.app.name = $('app-name').value.trim();
    state.app.category = $('app-category').value;
    state.app.form = $('app-form').value.trim();
    state.app.maker = $('app-maker').value.trim();
    state.app.inn = $('app-inn').value.replace(/\D/g, '');
    state.app.ogrn = $('app-ogrn').value.replace(/\D/g, '');
    state.app.claims = $('app-claims').value.trim();
    state.app.use = $('app-use').value;
    state.app.license = $('app-license').checked;
  }

  function validateStep(step) {
    collectApp();
    const err = $('app-error');
    err.textContent = '';
    if (step === 1) {
      if (!validGtin(state.app.gtin) || state.app.gtin.length !== 13) return 'Укажите корректный EAN-13 с верной контрольной цифрой.';
      if (state.app.name.length < 3) return 'Укажите наименование продукта.';
    }
    if (step === 2) {
      if (state.app.maker.length < 3) return 'Укажите полное наименование юридического лица.';
      if (!innOk(state.app.inn)) return 'ИНН юридического лица должен содержать 10 цифр с верной контрольной суммой.';
      if (!ogrnOk(state.app.ogrn)) return 'ОГРН должен содержать 13 цифр с верной контрольной суммой.';
    }
    if (step === 3) {
      if (state.app.claims.length < 12) return 'Опишите заявляемые функциональные свойства.';
      if (!state.app.license) return 'Для продолжения отметьте запрос короткого лицензионного договора.';
    }
    return '';
  }

  function briefText() {
    const a = state.app;
    return [
      'НУТРИДОСЬЕ · ЗАЯВКА НА ДОБРОВОЛЬНУЮ ВЕРИФИКАЦИЮ',
      'Пакет заявки подготовлен на портале нутридосье.рф.',
      '',
      '1. Продукт',
      'GTIN / EAN-13: ' + a.gtin,
      'Наименование: ' + a.name,
      'Категория: ' + a.category,
      'Формат / порция: ' + (a.form || 'не указано'),
      '',
      '2. Сведения об организации',
      'Наименование: ' + a.maker,
      'ИНН: ' + a.inn,
      'ОГРН: ' + a.ogrn,
      '',
      '3. Свойства и лицензия',
      'Заявляемые свойства: ' + a.claims,
      'Формат использования: ' + ({internal:'Внутренний контроль качества', b2b:'Представление закупщику или партнёру', public:'Публичная карточка продукта после лицензии'}[a.use] || a.use),
      'Запрос короткого лицензионного договора: да',
      '',
      'Правообладатель: Омельченко Олег Михайлович. НутриДосье не принадлежит Ассоциации СФПП.',
      'Коммерческий доступ — по короткому лицензионному договору.',
      'Добровольная верификация не заменяет ФСА, Честный ЗНАК и ТР ТС ЕАЭС.',
      'Контакт для направления пакета: ' + MAIL
    ].join('\n');
  }

  function renderStep() {
    document.querySelectorAll('.app-step').forEach(el => { el.hidden = Number(el.dataset.step) !== state.step; });
    document.querySelectorAll('.step-pip').forEach(el => {
      el.setAttribute('aria-current', Number(el.dataset.step) === state.step ? 'step' : 'false');
    });
    $('app-prev').disabled = state.step === 1;
    $('app-next').hidden = state.step === 4;
    $('app-next').textContent = state.step === 3 ? 'Сформировать пакет' : 'Далее';
    if (state.step === 4) {
      collectApp();
      $('app-brief').textContent = briefText();
    }
  }

  function showLookupNotice(message) {
    state.product = null;
    setHidden($('passport-view'), true);
    setHidden($('passport-empty'), false);
    setHidden($('application'), true);
    $('lookup-error').textContent = message;
    $('passport-empty-message').textContent = message;
  }

  async function lookup(raw) {
    const code = normalizeGtin(raw);
    $('lookup-error').textContent = '';
    if (!validGtin(code) || (code.length !== 13 && code.length !== 8 && code.length !== 14)) {
      showLookupNotice('Проверьте штрихкод: введите корректный EAN-13 / GTIN. Для образцов используйте 13 цифр.');
      return;
    }
    const gtin = code.length === 14 ? code.slice(1) : code.length === 8 ? code : code;
    $('barcode-input').value = gtin;
    if (REGISTRY[gtin]) await openPassport(REGISTRY[gtin]);
    else {
      showLookupNotice('Запись по GTIN ' + gtin + ' в открытом каталоге не найдена. Это не означает, что продукт не соответствует требованиям, небезопасен или не проходил проверку. Для подготовки обращения производитель может отдельно выбрать «Подать продукт на верификацию».');
      history.replaceState(null, '', '#passport/' + gtin);
    }
  }

  function stopScan() {
    if (state.scanTimer) cancelAnimationFrame(state.scanTimer);
    state.scanTimer = 0;
    if (state.stream) state.stream.getTracks().forEach(t => t.stop());
    state.stream = null;
    $('scanner').hidden = true;
    $('scan-video').srcObject = null;
  }

  async function startScan() {
    const note = $('scan-note');
    if (!('BarcodeDetector' in window) || !navigator.mediaDevices?.getUserMedia) {
      note.hidden = false;
      note.textContent = 'Сканирование камерой недоступно на этом устройстве. Введите код EAN-13 вручную или выберите образец.';
      return;
    }
    try {
      const detector = new BarcodeDetector({formats:['ean_13','ean_8','upc_a','upc_e']});
      state.stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}, audio:false});
      const video = $('scan-video');
      video.srcObject = state.stream;
      await video.play();
      $('scanner').hidden = false;
      note.hidden = true;
      const tick = async () => {
        if (!state.stream) return;
        try {
          const codes = await detector.detect(video);
          if (codes[0]?.rawValue) {
            stopScan();
            await lookup(codes[0].rawValue);
            return;
          }
        } catch (_) {}
        state.scanTimer = requestAnimationFrame(tick);
      };
      tick();
    } catch (e) {
      note.hidden = false;
      note.textContent = 'Камера недоступна. Разрешите доступ или введите штрихкод вручную.';
      stopScan();
    }
  }

  function bind() {
    $('lookup-form').addEventListener('submit', e => { e.preventDefault(); lookup($('barcode-input').value); });
    document.querySelectorAll('[data-sample]').forEach(btn => btn.addEventListener('click', () => lookup(btn.dataset.sample)));
    $('scan-btn').addEventListener('click', startScan);
    $('scan-stop').addEventListener('click', stopScan);
    $('apply-open').addEventListener('click', () => openApplication(normalizeGtin($('barcode-input').value)));
    $('print-doc').addEventListener('click', () => {
      document.body.dataset.print = 'doc';
      window.print();
    });
    $('app-prev').addEventListener('click', () => { if (state.step > 1) { collectApp(); state.step--; renderStep(); } });
    $('app-next').addEventListener('click', () => {
      const problem = validateStep(state.step);
      if (problem) { $('app-error').textContent = problem; return; }
      state.step++;
      renderStep();
    });
    $('copy-brief').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(briefText()); $('app-error').textContent = 'Заявка скопирована.'; }
      catch { $('app-error').textContent = 'Не удалось скопировать. Выделите текст пакета вручную.'; }
    });
    $('print-brief').addEventListener('click', () => {
      document.body.dataset.print = 'brief';
      window.print();
    });
    $('mail-brief').addEventListener('click', () => {
      const body = encodeURIComponent(briefText());
      location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('НутриДосье: заявка ' + state.app.gtin) + '&body=' + body;
    });
    window.addEventListener('afterprint', () => { delete document.body.dataset.print; });
    window.addEventListener('hashchange', routeHash);
  }

  async function routeHash() {
    const hash = location.hash.replace(/^#/, '');
    const pass = hash.match(/^passport\/(\d{8,14})$/);
    const apply = hash.match(/^apply(?:\/(\d{8,14}))?$/);
    if (pass) await lookup(pass[1]);
    else if (apply) openApplication(apply[1] || '');
  }

  window.NDPassport = {
    async openStageDocument(doc) {
      const product = state.product || REGISTRY['4607001230014'];
      await openPassport(product, doc);
    }
  };

  bind();
  renderStep();
  routeHash();
})();
