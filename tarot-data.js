window.DM = window.DM || {};

DM.UI_I18N = {
  en: {
    appTitle: "Destiny Matrix",
    lblName: "Name:",
    lblGender: "Gender:",
    lblDob: "Date of Birth:",
    dobPlaceholder: "MM/DD/YYYY",
    calcBtn: "Calculate",
    savedTitle: "Saved People",
    searchPlaceholder: "Filter saved...",
    unsavedTitle: "Unsaved changes",
    addPersonTitle: "Add to Saved People",
    loadBtn: "Load",
    saveBtn: "Save",
    filePrefix: "File",
    deleteTitle: "Delete",
    invalidFileAlert: "Invalid JS file format.",
    emptyHint: "Enter a name and birth date, then click <strong>Calculate</strong> to generate the Destiny Matrix.",
    yrs: "yrs",
    arcana: "Arcana",
    deckTitle: "Arcana Deck",
    deckHint: "Tap a card to highlight matching arcana in the matrix",
    agePeriodTpl: "Age Period • {period} Years",
    currentAgeSuffix: " (Current Age)",
    overview: "Archetype Overview",
    light: "In Balance (Light)",
    shadow: "Out of Balance (Shadow)",
    matrixDataTitle: "Matrix Data",
    copyBtn: "Copy",
    copiedBtn: "Copied!",
    svgHeaven: "HEAVEN",
    svgEarth: "EARTH",
    svgPersonal: "personal",
    svgPower: "power",
    svgFatherLine: "father's line",
    svgMotherLine: "mother's line"
  },
  ru: {
    appTitle: "Матрица Судьбы",
    lblName: "Имя:",
    lblGender: "Пол:",
    lblDob: "Дата рождения:",
    dobPlaceholder: "ММ/ДД/ГГГГ",
    calcBtn: "Рассчитать",
    savedTitle: "Сохранённые",
    searchPlaceholder: "Поиск по списку...",
    unsavedTitle: "Есть несохранённые изменения",
    addPersonTitle: "Добавить в список",
    loadBtn: "Загрузить",
    saveBtn: "Сохранить",
    filePrefix: "Файл",
    deleteTitle: "Удалить",
    invalidFileAlert: "Неверный формат JS-файла.",
    emptyHint: "Введите имя и дату рождения, затем нажмите <strong>Рассчитать</strong>, чтобы построить Матрицу Судьбы.",
    yrs: "лет",
    arcana: "Аркан",
    deckTitle: "Колода Арканов",
    deckHint: "Нажмите на карту, чтобы подсветить все такие же арканы в матрице",
    agePeriodTpl: "Возрастной период • {period} лет",
    currentAgeSuffix: " (Текущий возраст)",
    overview: "Обзор архетипа",
    light: "В балансе (Свет)",
    shadow: "В дисбалансе (Тень)",
    matrixDataTitle: "Данные Матрицы",
    copyBtn: "Копировать",
    copiedBtn: "Скопировано!",
    svgHeaven: "НЕБО",
    svgEarth: "ЗЕМЛЯ",
    svgPersonal: "личная",
    svgPower: "сила",
    svgFatherLine: "линия отца",
    svgMotherLine: "линия матери"
  }
};

DM.ZONES_I18N = {
  en: {
    left: "0 yrs • Earth (Portrait / Birth Day)",
    top: "20 yrs • Heaven (Higher Talent)",
    right: "40 yrs • Earth (Material Karma)",
    bot: "60 yrs • Heaven (Karmic Tail)",
    leftTop: "10 yrs • Father's Line (Heaven)",
    topRight: "30 yrs • Mother's Line (Heaven)",
    botRight: "50 yrs • Father's Line (Earth)",
    leftBot: "70 yrs • Mother's Line (Earth)",
    center: "Center • Personal Power (Comfort Zone)",
    ancestralPower: "Center • Ancestral Power",
    leftOuter2: "Portrait Axis • Outer Influence",
    leftInner: "Portrait Axis • Creative Expression",
    leftGreen: "Heart Chakra • Emotional Harmony",
    topOuter2: "Talent Axis • Spiritual Inspiration",
    topInner: "Talent Axis • Intellectual Gift",
    topGreen: "Heart Chakra • Higher Calling",
    rightMid: "Material Axis • Past-Life Pattern",
    rightInner: "Money Channel Entrance",
    botMid: "Karmic Tail • Core Lesson",
    botInner: "Relationship Channel Entrance",
    ltMid: "Father's Line • Top-Left Mid",
    ltInner: "Father's Line • Top-Left Inner",
    trMid: "Mother's Line • Top-Right Mid",
    trInner: "Mother's Line • Top-Right Inner",
    brMid: "Father's Line • Bottom-Right Mid",
    brInner: "Father's Line • Bottom-Right Inner",
    lbMid: "Mother's Line • Bottom-Left Mid",
    lbInner: "Mother's Line • Bottom-Left Inner",
    loveNode: "Love Line • Ideal Partner & Harmony",
    channelMid: "Love & Money Balance Point",
    moneyNode: "Money Line • Financial Flow & Vocation"
  },
  ru: {
    left: "0 лет • Земля (Портрет / День рождения)",
    top: "20 лет • Небо (Высший талант / Месяц)",
    right: "40 лет • Земля (Материальная карма / Год)",
    bot: "60 лет • Небо (Кармический хвост)",
    leftTop: "10 лет • Род отца (Небо)",
    topRight: "30 лет • Род матери (Небо)",
    botRight: "50 лет • Род отца (Земля)",
    leftBot: "70 лет • Род матери (Земля)",
    center: "Центр • Личная сила (Зона комфорта)",
    ancestralPower: "Центр • Родовая сила",
    leftOuter2: "Ось портрета • Внешнее проявление",
    leftInner: "Ось портрета • Творческое выражение",
    leftGreen: "Сердечная чакра • Эмоциональная гармония",
    topOuter2: "Ось талантов • Духовное вдохновение",
    topInner: "Ось талантов • Интеллектуальный дар",
    topGreen: "Сердечная чакра • Высшее призвание",
    rightMid: "Материальная ось • Опыт прошлого",
    rightInner: "Вход в денежный канал",
    botMid: "Кармический хвост • Главный урок",
    botInner: "Вход в канал отношений",
    ltMid: "Род отца • Верх-лево (средняя)",
    ltInner: "Род отца • Верх-лево (внутренняя)",
    trMid: "Род матери • Верх-право (средняя)",
    trInner: "Род матери • Верх-право (внутренняя)",
    brMid: "Род отца • Низ-право (средняя)",
    brInner: "Род отца • Низ-право (внутренняя)",
    lbMid: "Род матери • Низ-лево (средняя)",
    lbInner: "Род матери • Низ-лево (внутренняя)",
    loveNode: "Канал любви • Идеальный партнёр и гармония",
    channelMid: "Точка баланса Любви и Денег",
    moneyNode: "Канал денег • Финансовый поток и реализация"
  }
};

DM.MD_I18N = {
  en: {
    title: "DESTINY MATRIX PROFILE",
    age: "age",
    g: { Male: "Male", Female: "Female" },
    yrs: "yrs",
    stageTpl: "Current Age Stage ({period} yrs)",
    s1: [
      "1. Core Nodes & Centers",
      "Portrait / Birth Day (0 yrs)",
      "Higher Talent / Month (20 yrs)",
      "Material Karma / Year (40 yrs)",
      "Karmic Tail Base (60 yrs)",
      "Personal Power (Center / Comfort Zone)",
      "Ancestral Power (Inner Center)"
    ],
    s2: [
      "2. Ancestral Corners (Diagonals)",
      "Father's Line Heaven (10 yrs)",
      "Mother's Line Heaven (30 yrs)",
      "Father's Line Earth (50 yrs)",
      "Mother's Line Earth (70 yrs)",
      "inner"
    ],
    s3: [
      "3. Love & Money Channel",
      "Relationship Entrance",
      "Love Node (Ideal Partner)",
      "Love & Money Balance Point",
      "Money Node (Financial Flow)",
      "Money Channel Entrance"
    ],
    s4: [
      "4. Karmic Tail & Talent Axes",
      "Karmic Tail (bottom → center)",
      "Portrait Axis (left → center)",
      "Talent Axis (top → center)",
      "heart"
    ],
    s5: [
      "5. Life Purposes",
      "Personal Purpose (Heaven {sky} + Earth {earth})",
      "Social Purpose (Father {father} + Mother {mother})",
      "General / Spiritual Purpose"
    ],
    s6: "6. 80-Year Age Timeline"
  },
  ru: {
    title: "МАТРИЦА СУДЬБЫ",
    age: "возраст",
    g: { Male: "Мужчина", Female: "Женщина" },
    yrs: "лет",
    stageTpl: "Текущая стадия по возрасту ({period} лет)",
    s1: [
      "1. Базовые энергии и Центры",
      "Визитная карточка (0 лет / День)",
      "Высший талант (20 лет / Месяц)",
      "Материальная карма (40 лет / Год)",
      "Кармический хвост (60 лет / Низ)",
      "Личная сила (Центр / Зона комфорта)",
      "Родовая сила (Внутренний центр)"
    ],
    s2: [
      "2. Родовые углы (Диагонали)",
      "Род отца (10 лет / Небо)",
      "Род матери (30 лет / Небо)",
      "Род отца (50 лет / Земля)",
      "Род матери (70 лет / Земля)",
      "внутренние"
    ],
    s3: [
      "3. Канал Отношений и Денег",
      "Вход в канал отношений",
      "Точка Любви (идеальный партнёр)",
      "Точка баланса Любви и Денег",
      "Точка Денег (финансовый поток)",
      "Вход в канал денег"
    ],
    s4: [
      "4. Кармический хвост и Оси талантов",
      "Кармический хвост (низ → центр)",
      "Ось портрета (лево → центр)",
      "Ось талантов (верх → центр)",
      "сердце"
    ],
    s5: [
      "5. Предназначения",
      "Личное (Небо {sky} + Земля {earth})",
      "Социальное (Род отца {father} + Род матери {mother})",
      "Духовное (общее)"
    ],
    s6: "6. Прогностика по годам (80-летний цикл)"
  }
};

DM.TAROT_CARDS = {
  1: {
    roman: "I",
    label: "THE MAGICIAN",
    en: {
      name: "The Magician",
      short: "Magician",
      keywords: ["Initiative", "Manifestation", "Willpower", "Pioneering"],
      desc: "Represents the creator and trailblazer who turns ideas into tangible reality through focused will, intellect, and skill.",
      light: "Confident self-expression, originality, leadership in new ventures, and strong creative focus.",
      shadow: "Self-doubt, manipulation, scattering energy across unfinished projects, or ego-driven isolation."
    },
    ru: {
      name: "Маг",
      short: "Маг",
      keywords: ["Инициатива", "Материализация", "Воля", "Новаторство"],
      desc: "Архетип творца и первопроходца, способного силой мысли, намерения и мастерства воплощать идеи в реальность.",
      light: "Уверенное самовыражение, оригинальность, лидерство в новых проектах и сильная концентрация.",
      shadow: "Неверие в себя, манипуляции, распыление энергии на незавершённые дела или эгоцентризм."
    }
  },
  2: {
    roman: "II",
    label: "HIGH PRIESTESS",
    en: {
      name: "The High Priestess",
      short: "Priestess",
      keywords: ["Intuition", "Diplomacy", "Harmony", "Observation"],
      desc: "Embodies deep inner knowing, quiet diplomacy, and the ability to perceive hidden currents beneath the surface.",
      light: "Calm wisdom, empathy, peacemaking, emotional intelligence, and strong intuitive discernment.",
      shadow: "Passivity, secretiveness, indecisiveness, emotional detachment, or dual-faced behavior."
    },
    ru: {
      name: "Верховная Жрица",
      short: "Жрица",
      keywords: ["Интуиция", "Дипломатия", "Гармония", "Наблюдательность"],
      desc: "Олицетворяет глубокое внутреннее знание, тонкую дипломатию и умение видеть скрытую суть происходящего.",
      light: "Спокойная мудрость, эмпатия, миротворчество, развитая интуиция и умение сглаживать конфликты.",
      shadow: "Пассивность, скрытность, нерешительность, эмоциональная холодность или двуличие."
    }
  },
  3: {
    roman: "III",
    label: "THE EMPRESS",
    en: {
      name: "The Empress",
      short: "Empress",
      keywords: ["Abundance", "Fertility", "Nurturing", "Aesthetics"],
      desc: "The archetype of earthly prosperity, creative flourishing, beauty, and generous care for people and projects.",
      light: "Material comfort, grace, hospitality, thriving relationships, and natural creative productivity.",
      shadow: "Over-controlling care, vanity, excessive materialism, or neglecting personal needs for others."
    },
    ru: {
      name: "Императрица",
      short: "Императрица",
      keywords: ["Изобилие", "Плодородие", "Забота", "Эстетика"],
      desc: "Архетип земного процветания, творческого расцвета, красоты и щедрой заботы о людях и проектах.",
      light: "Материальный достаток, грация, гостеприимство, гармоничные отношения и естественная продуктивность.",
      shadow: "Гиперопека и контроль, тщеславие, зацикленность на материальном или жертвенность в ущерб себе."
    }
  },
  4: {
    roman: "IV",
    label: "THE EMPEROR",
    en: {
      name: "The Emperor",
      short: "Emperor",
      keywords: ["Structure", "Authority", "Responsibility", "Strategy"],
      desc: "Represents order, protective strength, executive clarity, and the capacity to build enduring systems.",
      light: "Decisive leadership, reliability, financial stability, fairness, and strategic mastery.",
      shadow: "Rigidity, authoritarian control, stubbornness, workaholism, or emotional coldness."
    },
    ru: {
      name: "Император",
      short: "Император",
      keywords: ["Структура", "Авторитет", "Ответственность", "Стратегия"],
      desc: "Символизирует порядок, созидательную силу, управленческую ясность и способность строить надёжные системы.",
      light: "Решительное лидерство, надёжность, финансовая стабильность, справедливость и стратегическое мышление.",
      shadow: "Жёсткость, авторитарный контроль, упрямство, трудоголизм или эмоциональная чёрствость."
    }
  },
  5: {
    roman: "V",
    label: "HIEROPHANT",
    en: {
      name: "The Hierophant",
      short: "Hierophant",
      keywords: ["Wisdom", "Tradition", "Mentorship", "Order"],
      desc: "The teacher and keeper of structured knowledge, bridging timeless principles with practical guidance.",
      light: "Lifelong learning, eloquent teaching, respect for ethics, family cohesion, and clarity of values.",
      shadow: "Dogmatism, lecturing others, fear of change, or rigid attachment to outdated rules."
    },
    ru: {
      name: "Иерофант",
      short: "Иерофант",
      keywords: ["Мудрость", "Традиции", "Наставничество", "Порядок"],
      desc: "Учитель и хранитель системных знаний, соединяющий фундаментальные принципы с практическим руководством.",
      light: "Постоянное обучение, талант наставника, верность принципам, сплочённость семьи и ясность ценностей.",
      shadow: "Догматизм, поучения и морализаторство, страх перемен или слепая привязанность к устаревшим правилам."
    }
  },
  6: {
    roman: "VI",
    label: "THE LOVERS",
    en: {
      name: "The Lovers",
      short: "Lovers",
      keywords: ["Relationships", "Choice", "Beauty", "Connection"],
      desc: "Governs heart-centered partnerships, alignment of values, aesthetic sensitivity, and conscious choice.",
      light: "Warmth, magnetism, harmonious collaboration, artistic taste, and unconditional acceptance.",
      shadow: "People-pleasing, fear of rejection, superficiality, or chronic indecision in relationships."
    },
    ru: {
      name: "Влюблённые",
      short: "Влюблённые",
      keywords: ["Отношения", "Выбор", "Красота", "Единство"],
      desc: "Управляет сердечным партнёрством, согласованием ценностей, эстетической чуткостью и осознанным выбором.",
      light: "Душевное тепло, магнетизм, гармоничное сотрудничество, художественный вкус и умение любить безусловно.",
      shadow: "Зависимость от чужого мнения, страх отвержения, поверхностность или мучительная нерешительность."
    }
  },
  7: {
    roman: "VII",
    label: "THE CHARIOT",
    en: {
      name: "The Chariot",
      short: "Chariot",
      keywords: ["Momentum", "Victory", "Direction", "Ambition"],
      desc: "Symbolizes purposeful forward motion, mastering opposing forces, and achieving clear milestones.",
      light: "Determination, inspiring team leadership, travel, swift progress, and healthy ambition.",
      shadow: "Aggression, impatience, burnout from constant rushing, or viewing life as a battleground."
    },
    ru: {
      name: "Колесница",
      short: "Колесница",
      keywords: ["Движение", "Победа", "Цель", "Амбиции"],
      desc: "Символизирует целенаправленное движение вперёд, управление противоположными силами и достижение целей.",
      light: "Целеустремлённость, вдохновляющее лидерство, путешествия, быстрый прогресс и здоровые амбиции.",
      shadow: "Агрессия, нетерпеливость, выгорание от постоянной гонки или восприятие жизни как поля боя."
    }
  },
  8: {
    roman: "VIII",
    label: "JUSTICE",
    en: {
      name: "Justice",
      short: "Justice",
      keywords: ["Balance", "Cause & Effect", "Integrity", "Truth"],
      desc: "Represents karmic equilibrium, objective discernment, fairness, and understanding systemic patterns.",
      light: "Honesty, accountability, calm objectivity, legal/ethical clarity, and balanced give-and-take.",
      shadow: "Judgmentalism, resentment over perceived unfairness, or repeating unresolved life lessons."
    },
    ru: {
      name: "Справедливость",
      short: "Справедливость",
      keywords: ["Баланс", "Причина и следствие", "Честность", "Истина"],
      desc: "Олицетворяет кармическое равновесие, объективность, честность и глубокое понимание причинно-следственных связей.",
      light: "Порядочность, ответственность, спокойная объективность, ясность правил и баланс «брать — давать».",
      shadow: "Осуждение других, обиды на мнимую несправедливость или повторение одних и тех же жизненных уроков."
    }
  },
  9: {
    roman: "IX",
    label: "THE HERMIT",
    en: {
      name: "The Hermit",
      short: "Hermit",
      keywords: ["Depth", "Introspection", "Wisdom", "Self-Sufficiency"],
      desc: "The seeker of inner truth who distills solitude and study into profound intellectual and spiritual mastery.",
      light: "Deep expertise, loyalty, philosophical insight, self-reliance, and thoughtful counsel.",
      shadow: "Isolation, distrust of others, intellectual pride, or neglecting physical and emotional intimacy."
    },
    ru: {
      name: "Отшельник",
      short: "Отшельник",
      keywords: ["Глубина", "Самопознание", "Мудрость", "Самодостаточность"],
      desc: "Искатель внутренней истины, превращающий уединение и исследование в глубокое интеллектуальное и духовное мастерство.",
      light: "Глубокая экспертность, верность, философский взгляд, самодостаточность и мудрые советы.",
      shadow: "Замкнутость, недоверие к людям, интеллектуальная гордыня или пренебрежение близостью и бытом."
    }
  },
  10: {
    roman: "X",
    label: "THE WHEEL",
    en: {
      name: "Wheel of Fortune",
      short: "Wheel",
      keywords: ["Flow", "Synchronicity", "Cycles", "Ease"],
      desc: "Governs fortunate timing, adaptability, and trusting the natural rhythm of opportunity.",
      light: "Effortless momentum when aligned, optimism, social ease, and catching lucky breaks.",
      shadow: "Passivity, feeling helpless against fate, overcomplicating simple paths, or living on autopilot."
    },
    ru: {
      name: "Колесо Фортуны",
      short: "Фортуна",
      keywords: ["Поток", "Синхронистичность", "Циклы", "Лёгкость"],
      desc: "Управляет удачным моментом, гибкостью и доверием естественному ритму жизненных возможностей.",
      light: "Лёгкость движения в потоке, оптимизм, общительность и умение вовремя ловить счастливый шанс.",
      shadow: "Пассивность, ощущение беспомощности перед судьбой, усложнение простых путей или жизнь на автопилоте."
    }
  },
  11: {
    roman: "XI",
    label: "STRENGTH",
    en: {
      name: "Strength",
      short: "Strength",
      keywords: ["Potential", "Resilience", "Vitality", "Courage"],
      desc: "Channeling immense life force and stamina through patience, self-mastery, and quiet confidence.",
      light: "High energy, endurance, natural leadership, charisma, and ability to inspire others without force.",
      shadow: "Workaholism, suppressing anger until it erupts, impatience with slower peers, or exhaustion."
    },
    ru: {
      name: "Сила",
      short: "Сила",
      keywords: ["Потенциал", "Выносливость", "Энергия", "Смелость"],
      desc: "Управление огромной жизненной силой и выносливостью через терпение, самообладание и спокойную уверенность.",
      light: "Высокий энергетический ресурс, стойкость, харизма и умение вдохновлять людей без давления.",
      shadow: "Трудоголизм на износ, подавление гнева со вспышками, нетерпимость к чужой медлительности или истощение."
    }
  },
  12: {
    roman: "XII",
    label: "HANGED MAN",
    en: {
      name: "The Hanged Man",
      short: "Hanged Man",
      keywords: ["Perspective", "Service", "Empathy", "Innovation"],
      desc: "Seeing the world from an unconventional angle and offering compassionate, creative support.",
      light: "Original thinking, deep compassion, charity, psychological insight, and creative breakthroughs.",
      shadow: "Martyrdom, inability to say no, self-neglect, or feeling stuck in unreciprocated roles."
    },
    ru: {
      name: "Повешенный",
      short: "Повешенный",
      keywords: ["Иной взгляд", "Служение", "Эмпатия", "Новаторство"],
      desc: "Способность видеть мир под нестандартным углом и оказывать людям глубокую, творческую поддержку.",
      light: "Нешаблонное мышление, сострадание, благотворительность, психологическая проницательность и креативность.",
      shadow: "Позиция жертвы, неумение говорить «нет», пренебрежение собой или застревание в неблагодарных ролях."
    }
  },
  13: {
    roman: "XIII",
    label: "DEATH",
    en: {
      name: "Death",
      short: "Death",
      keywords: ["Transformation", "Renewal", "Decisiveness", "Rebirth"],
      desc: "The catalyst of profound evolution—releasing what has outlived its purpose so new life can emerge.",
      light: "Fearlessness in crisis, rapid adaptability, decluttering the obsolete, and inspiring transformation.",
      shadow: "Clinging to the past, recklessness, harshness, or resisting necessary endings."
    },
    ru: {
      name: "Смерть",
      short: "Смерть",
      keywords: ["Трансформация", "Обновление", "Решительность", "Перерождение"],
      desc: "Катализатор глубокой эволюции — освобождение от всего, что изжило себя, ради рождения нового этапа.",
      light: "Бесстрашие в кризисах, быстрая адаптация, умение отпускать старое и запускать масштабные перемены.",
      shadow: "Цепляние за прошлое, безрассудство, резкость или болезненное сопротивление неизбежным переменам."
    }
  },
  14: {
    roman: "XIV",
    label: "TEMPERANCE",
    en: {
      name: "Temperance",
      short: "Temperance",
      keywords: ["Moderation", "Alchemy", "Healing", "Soul Harmony"],
      desc: "Blending diverse elements into graceful equilibrium through patience, refinement, and inner peace.",
      light: "Emotional poise, artistic sensibility, healing presence, patience, and measured growth.",
      shadow: "Impatience, excess, emotional volatility, or feeling disconnected from one's inner center."
    },
    ru: {
      name: "Умеренность",
      short: "Умеренность",
      keywords: ["Мера", "Алхимия", "Исцеление", "Гармония души"],
      desc: "Соединение разных стихий в тонкое равновесие через терпение, утончённость и внутренний покой.",
      light: "Душевное равновесие, тонкий вкус к искусству, исцеляющее присутствие, терпение и зрелый рост.",
      shadow: "Нетерпеливость, крайности, эмоциональные качели или потеря связи со своим внутренним центром."
    }
  },
  15: {
    roman: "XV",
    label: "THE DEVIL",
    en: {
      name: "The Devil",
      short: "Devil",
      keywords: ["Charisma", "Magnetism", "Material Mastery", "Shadow Work"],
      desc: "Illuminates raw vitality, persuasive charm, and the test of mastering desires rather than being ruled by them.",
      light: "Strong intuition about human nature, financial acumen, magnetism, and transformative honesty.",
      shadow: "Obsession, excess, manipulative control, temptation, or harsh judgment of others' flaws."
    },
    ru: {
      name: "Дьявол",
      short: "Дьявол",
      keywords: ["Харизма", "Магнетизм", "Материальный успех", "Работа с тенью"],
      desc: "Подсвечивает мощную витальность, обаяние и испытание властью: управлять страстями, а не подчиняться им.",
      light: "Глубокое понимание человеческой природы, финансовое чутьё, магнетизм и честность перед собой.",
      shadow: "Зависимости, излишества, манипуляции, искушения или жёсткое осуждение чужих слабостей."
    }
  },
  16: {
    roman: "XVI",
    label: "THE TOWER",
    en: {
      name: "The Tower",
      short: "Tower",
      keywords: ["Awakening", "Breakthrough", "Reconstruction", "Truth"],
      desc: "Clears away fragile illusions to build resilient, authentic foundations in both mind and matter.",
      light: "Spiritual awakening, resilience after upheaval, visionary rebuilding, and courageous honesty.",
      shadow: "Sudden crises from ignoring warning signs, anger, chaos, or attachment to unstable structures."
    },
    ru: {
      name: "Башня",
      short: "Башня",
      keywords: ["Пробуждение", "Прорыв", "Созидание", "Истина"],
      desc: "Разрушает хрупкие иллюзии, чтобы возвести прочный и подлинный фундамент в сознании и материальном мире.",
      light: "Духовное пробуждение, стойкость после перемен, талант строить заново и смелая честность.",
      shadow: "Внезапные кризисы из-за игнорирования сигналов, вспышки гнева, хаос или держание за рушащееся."
    }
  },
  17: {
    roman: "XVII",
    label: "THE STAR",
    en: {
      name: "The Star",
      short: "Star",
      keywords: ["Inspiration", "Visibility", "Hope", "Creative Calling"],
      desc: "Shining authentically and sharing creative gifts that uplift and guide a wider audience.",
      light: "Radiant talent, public recognition, optimism, artistic flow, and inspiring authenticity.",
      shadow: "Impostor syndrome, hiding one's gifts, aloofness, or seeking validation over substance."
    },
    ru: {
      name: "Звезда",
      short: "Звезда",
      keywords: ["Вдохновение", "Яркость", "Надежда", "Творческое призвание"],
      desc: "Умение светить естественно и делиться творческими дарами, которые вдохновляют и ведут других людей.",
      light: "Яркий талант, признание, оптимизм, творческий поток и притягательная искренность.",
      shadow: "Синдром самозванца, страх проявиться, отстранённость или погоня за внешним одобрением."
    }
  },
  18: {
    roman: "XVIII",
    label: "THE MOON",
    en: {
      name: "The Moon",
      short: "Moon",
      keywords: ["Imagination", "Subconscious", "Mystery", "Manifestation"],
      desc: "Navigates dreams, symbolism, and the creative power of focused thought and visualization.",
      light: "Vivid imagination, psychological depth, artistic magic, and turning visualizations into reality.",
      shadow: "Anxiety, self-deception, escapism, unfounded fears, or dwelling on worst-case scenarios."
    },
    ru: {
      name: "Луна",
      short: "Луна",
      keywords: ["Воображение", "Подсознание", "Тайна", "Материализация мыслей"],
      desc: "Проводник в мир снов, символов и созидательной силы сфокусированной мысли и визуализации.",
      light: "Богатое воображение, психологическая глубина, творческая магия и воплощение образов в реальность.",
      shadow: "Тревожность, самообман, уход от реальности, надуманные страхи или прокручивание худших сценариев."
    }
  },
  19: {
    roman: "XIX",
    label: "THE SUN",
    en: {
      name: "The Sun",
      short: "Sun",
      keywords: ["Radiance", "Prosperity", "Joy", "Generosity"],
      desc: "Warm, abundant solar vitality that brings clarity, public warmth, and generous leadership.",
      light: "Optimism, financial abundance, warmth, healthy pride, and uplifting large groups of people.",
      shadow: "Burnout from overgiving, self-centeredness, guilt, or scorching others with intensity."
    },
    ru: {
      name: "Солнце",
      short: "Солнце",
      keywords: ["Сияние", "Процветание", "Радость", "Щедрость"],
      desc: "Тёплая, щедрая солнечная энергия, приносящая ясность, открытость и масштабное созидательное лидерство.",
      light: "Оптимизм, финансовое процветание, душевное тепло, радость жизни и способность согревать многих людей.",
      shadow: "Выгорание от гиперотдачи, эгоцентризм, чувство вины или подавление окружающих своей яркостью."
    }
  },
  20: {
    roman: "XX",
    label: "JUDGEMENT",
    en: {
      name: "Judgement",
      short: "Judgement",
      keywords: ["Calling", "Ancestry", "Awakening", "Clarity"],
      desc: "Answering a higher vocation, healing family patterns, and perceiving the bigger picture.",
      light: "Clear intuition, deep bond with lineage, transformative insight, and living with purpose.",
      shadow: "Family estrangement, harsh self-criticism, fear of stepping up, or repeating ancestral patterns."
    },
    ru: {
      name: "Суд",
      short: "Суд",
      keywords: ["Призвание", "Род", "Пробуждение", "Ясность"],
      desc: "Следование высшему призванию, исцеление родовых сценариев и способность видеть картину целиком.",
      light: "Ясное знание своего пути, глубокая связь с родом, масштабное мышление и жизнь со смыслом.",
      shadow: "Конфликты с семьёй, жёсткая самокритика, страх масштаба или повторение родовых ошибок."
    }
  },
  21: {
    roman: "XXI",
    label: "THE WORLD",
    en: {
      name: "The World",
      short: "World",
      keywords: ["Expansion", "Harmony", "Global Scale", "Completion"],
      desc: "Integration, global perspective, cross-cultural harmony, and bringing major cycles to fulfillment.",
      light: "Open-mindedness, travel, international reach, diplomacy, and serene wholeness.",
      shadow: "Restlessness, thinking too small, resistance to technology/change, or scattered focus."
    },
    ru: {
      name: "Мир",
      short: "Мир",
      keywords: ["Масштаб", "Гармония", "Глобальность", "Завершение"],
      desc: "Целостность, глобальный кругозор, объединение культур и гармоничное завершение крупных жизненных циклов.",
      light: "Широта взглядов, путешествия, международные проекты, дипломатия и внутреннее умиротворение.",
      shadow: "Суетливость, страх большого масштаба, неприятие нового или расфокусировка."
    }
  },
  22: {
    roman: "0",
    label: "THE FOOL",
    en: {
      name: "The Fool",
      short: "Fool",
      keywords: ["Freedom", "Adventure", "Trust", "Spontaneity"],
      desc: "Unbounded spirit, lighthearted curiosity, and fearless openness to new horizons.",
      light: "Joyful freedom, adaptability, humor, non-attachment, and inspiring others to live authentically.",
      shadow: "Irresponsibility, escapism, lack of commitment, or chaotic impulsiveness."
    },
    ru: {
      name: "Шут",
      short: "Шут",
      keywords: ["Свобода", "Приключения", "Доверие", "Спонтанность"],
      desc: "Свободный дух, лёгкость восприятия и бесстрашная открытость новым жизненным горизонтам.",
      light: "Радость свободы, гибкость, чувство юмора, непривязанность и умение вдохновлять людей жить легко.",
      shadow: "Безответственность, побег от обязательств, инфантильность или хаотичная импульсивность."
    }
  }
};

DM.TAROT_ART = {
  1: `
    <path d="M48 34c4-4 10-4 12 0 2-4 8-4 12 0 4 4 4 8 0 10-4 2-10-1-12-4-2 3-8 6-12 4-4-2-4-6 0-10z"/>
    <path d="M40 56l-10-14m0 0l-3-7m3 7l7-2"/>
    <circle cx="60" cy="54" r="8"/>
    <path d="M44 106l4-38h24l4 38"/>
    <path d="M72 68l16 14"/>
    <line x1="20" y1="112" x2="100" y2="112"/>
    <path d="M30 112v18m60-18v18"/>
    <path d="M27 121h8l-2 7h-4zm16 9l5-12 5 12m-9-4h8"/>
    <line x1="62" y1="125" x2="76" y2="125"/>
    <circle cx="88" cy="124" r="5"/>
  `,
  2: `
    <rect x="24" y="42" width="8" height="90"/>
    <rect x="88" y="42" width="8" height="90"/>
    <path d="M32 52q28 14 56 0"/>
    <circle cx="60" cy="60" r="8"/>
    <path d="M48 48q12-8 24 0"/>
    <path d="M42 122q4-36 18-44 14 8 18 44"/>
    <path d="M44 124q16 12 32 0q-16 4-32 0z" fill="#dfbe7d"/>
  `,
  3: `
    <path d="M42 54l4-10 7 6 7-8 7 8 7-6 4 10z"/>
    <circle cx="60" cy="68" r="11"/>
    <path d="M46 68q-6 18-2 34m32-34q6 18 2 34"/>
    <path d="M34 128q6-34 26-38 20 4 26 38"/>
    <circle cx="60" cy="108" r="5"/>
    <path d="M60 113v10m-4-5h8"/>
    <path d="M26 126v-26m-3 5l3-4 3 4m-6 6l3-4 3 4m62 17v-26m-3 5l3-4 3 4m-6 6l3-4 3 4"/>
  `,
  4: `
    <rect x="28" y="48" width="64" height="84" rx="4"/>
    <path d="M44 50l5-9 6 6 5-7 5 7 6-6 5 9z"/>
    <circle cx="60" cy="66" r="10"/>
    <path d="M51 70q9 12 18 0"/>
    <path d="M38 132l6-44h32l6 44"/>
    <circle cx="43" cy="94" r="4"/>
    <circle cx="77" cy="94" r="4"/>
    <line x1="60" y1="88" x2="60" y2="132"/>
  `,
  5: `
    <path d="M48 54q12-16 24 0v6H48z"/>
    <line x1="60" y1="36" x2="60" y2="46"/>
    <circle cx="60" cy="68" r="9"/>
    <path d="M40 132l6-46h28l6 46"/>
    <path d="M36 92l-8-14m0 0v-8m4 8v-8"/>
    <path d="M84 54v42m-6-34h12m-10 8h8"/>
    <path d="M52 122l12 10m0-10l-12 10"/>
  `,
  6: `
    <circle cx="60" cy="44" r="6"/>
    <path d="M60 32v4m-10 2l3 3m17-3l-3 3"/>
    <path d="M60 76c-12-10-18-18-12-25 4-4 10-2 12 3 2-5 8-7 12-3 6 7 0 15-12 25z" fill="#dfbe7d"/>
    <path d="M24 96q36-22 72 0"/>
    <path d="M24 103q36-20 72 0"/>
    <path d="M26 130l12-22 10 4-6 18m52 0l-12-22-10 4 6 18"/>
    <path d="M22 132q38-8 76 0"/>
  `,
  7: `
    <path d="M32 42h56v12H32z"/>
    <path d="M36 54v42m48-42v42"/>
    <circle cx="60" cy="66" r="8"/>
    <path d="M46 94l4-18h20l4 18"/>
    <rect x="34" y="94" width="52" height="16"/>
    <circle cx="44" cy="120" r="10"/>
    <circle cx="76" cy="120" r="10"/>
    <path d="M38 120h12m-6-6v12m26-6h12m-6-6v12"/>
  `,
  8: `
    <line x1="60" y1="34" x2="60" y2="128"/>
    <path d="M53 46h14"/>
    <line x1="30" y1="62" x2="90" y2="62"/>
    <path d="M30 62l-8 24h16zm60 0l-8 24h16z"/>
    <path d="M22 86q8 7 16 0m44 0q8 7 16 0"/>
    <path d="M50 112h20"/>
  `,
  9: `
    <path d="M44 132l6-76q10-16 20 0l6 76z"/>
    <circle cx="60" cy="58" r="8"/>
    <line x1="76" y1="54" x2="76" y2="132"/>
    <line x1="42" y1="68" x2="42" y2="82"/>
    <rect x="36" y="82" width="12" height="16" rx="2"/>
    <circle cx="42" cy="90" r="2.5" fill="#dfbe7d"/>
  `,
  10: `
    <circle cx="60" cy="84" r="30"/>
    <circle cx="60" cy="84" r="21"/>
    <circle cx="60" cy="84" r="5"/>
    <line x1="60" y1="54" x2="60" y2="114"/>
    <line x1="30" y1="84" x2="90" y2="84"/>
    <line x1="39" y1="63" x2="81" y2="105"/>
    <line x1="81" y1="63" x2="39" y2="105"/>
    <circle cx="30" cy="44" r="6"/>
    <circle cx="90" cy="44" r="6"/>
    <circle cx="30" cy="124" r="6"/>
    <circle cx="90" cy="124" r="6"/>
  `,
  11: `
    <path d="M48 36c4-3 9-3 12 0 3-3 8-3 12 0 3 3 3 7 0 9-3 1-8-1-12-4-4 3-9 5-12 4-3-2-3-6 0-9z"/>
    <circle cx="52" cy="58" r="8"/>
    <path d="M38 128l6-54h16l4 24"/>
    <circle cx="74" cy="92" r="13"/>
    <circle cx="74" cy="92" r="8"/>
    <path d="M62 104v24m22-24v24M56 78l16 10"/>
  `,
  12: `
    <line x1="22" y1="42" x2="98" y2="42"/>
    <path d="M32 42l-6-6m20 6l4-7m24 7l-4-7m20 7l6-6"/>
    <line x1="60" y1="42" x2="60" y2="56"/>
    <path d="M60 56l12 18-12 12"/>
    <path d="M60 56l-10 30h20z"/>
    <path d="M50 86l-12-8m22 8l12-8"/>
    <circle cx="60" cy="96" r="8"/>
    <path d="M52 102q8 10 16 0"/>
  `,
  13: `
    <path d="M34 38q46 6 54 26q-26-10-54-8z" fill="#dfbe7d"/>
    <line x1="42" y1="38" x2="42" y2="132"/>
    <circle cx="68" cy="64" r="10"/>
    <path d="M64 74h8v6h-8z"/>
    <path d="M54 132l6-48h16l6 48"/>
    <path d="M76 118q10-12 22-8"/>
  `,
  14: `
    <polygon points="60,44 38,82 82,82"/>
    <circle cx="60" cy="68" r="5"/>
    <path d="M76 48l12 8-6 10-12-8z"/>
    <path d="M40 94h24l-4 18H44z"/>
    <line x1="52" y1="112" x2="52" y2="128"/>
    <line x1="42" y1="128" x2="62" y2="128"/>
    <path d="M74 64q-14 14-20 30"/>
  `,
  15: `
    <rect x="20" y="34" width="80" height="100" rx="4" fill="#1c2233"/>
    <path d="M44 58q-14-14-4-24q6 10 14 14m22 10q14-14 4-24q-6 10-14 14"/>
    <path d="M46 62h28l-4 24-10 8-10-8z"/>
    <circle cx="53" cy="70" r="2.5" fill="#dfbe7d"/>
    <circle cx="67" cy="70" r="2.5" fill="#dfbe7d"/>
    <path d="M32 104q12-14 28-8q16-6 28 8"/>
    <polygon points="60,104 51,126 69,112 51,112 69,126"/>
  `,
  16: `
    <path d="M44 132l4-66h24l4 66z"/>
    <path d="M46 66l-4-12 8 4 5-6 5 6 5-6 5 6 8-4-4 12"/>
    <polygon points="88,34 72,52 82,52 68,68 94,48 82,48" fill="#dfbe7d"/>
    <path d="M55 82h10v10H55zm0 22h10v10H55z"/>
    <path d="M32 132h56"/>
  `,
  17: `
    <polygon points="60,36 64,48 76,48 66,55 70,67 60,60 50,67 54,55 44,48 56,48" fill="#dfbe7d"/>
    <circle cx="34" cy="48" r="2.5"/>
    <circle cx="86" cy="48" r="2.5"/>
    <circle cx="60" cy="84" r="8"/>
    <path d="M46 118l6-24h16l6 24"/>
    <path d="M46 102l-14 12m42-12l14 12"/>
    <path d="M22 126q18-5 38 0q20 5 38 0"/>
  `,
  18: `
    <path d="M56 42a24 24 0 1 0 18 39 19 19 0 1 1-18-39z" fill="#dfbe7d"/>
    <path d="M56 124c0-14 6-24 12-28-4-7-3-14 1-18l3 5 4-4c3 5 2 12-2 17 5 5 8 15 8 28z" fill="#dfbe7d"/>
    <path d="M22 114h24m36 0h16m-76 10h20m40 0h14"/>
  `,
  19: `
    <circle cx="60" cy="66" r="18"/>
    <circle cx="54" cy="63" r="2" fill="#dfbe7d"/>
    <circle cx="66" cy="63" r="2" fill="#dfbe7d"/>
    <path d="M54 71q6 5 12 0"/>
    <path d="M60 36v8m0 44v8M30 66h8m44 0h8M39 45l6 6m30 30l6 6M81 45l-6 6M45 81l-6 6"/>
    <circle cx="34" cy="116" r="8"/>
    <circle cx="60" cy="114" r="9"/>
    <circle cx="86" cy="116" r="8"/>
    <path d="M34 124v8m26-9v9m26-8v8"/>
  `,
  20: `
    <polygon points="36,36 62,54 54,62 32,42"/>
    <path d="M38 112q22-18 44 0"/>
    <path d="M60 118V92m0 0l-5 7m5-7l5 7m-5-1v-8"/>
    <path d="M22 120h76m-76 8h76"/>
  `,
  21: `
    <path d="M60 54a28 28 0 1 1-18 7"/>
    <path d="M60 50l7 4-7 4z" fill="#dfbe7d"/>
    <line x1="48" y1="70" x2="72" y2="94"/>
    <line x1="72" y1="70" x2="48" y2="94"/>
    <circle cx="48" cy="70" r="2.5" fill="#dfbe7d"/>
    <circle cx="72" cy="94" r="2.5" fill="#dfbe7d"/>
    <circle cx="30" cy="44" r="6"/>
    <circle cx="90" cy="44" r="6"/>
    <circle cx="30" cy="124" r="6"/>
    <circle cx="90" cy="124" r="6"/>
  `,
  22: `
    <circle cx="46" cy="42" r="8"/>
    <path d="M46 30v3m0 18v3M34 42h3m18 0h3"/>
    <circle cx="62" cy="64" r="6"/>
    <path d="M58 72l-10 24 14 4-8 22m14-22l10 18"/>
    <line x1="40" y1="76" x2="84" y2="56"/>
    <circle cx="84" cy="62" r="6" fill="#dfbe7d"/>
    <path d="M22 122h42l12 10h22"/>
  `
};

DM.getCardSvg = function (num, compact = false) {
  const card = DM.TAROT_CARDS[num];
  if (!card) return "";
  const art = DM.TAROT_ART[num] || "";
  if (compact) {
    return `
      <svg viewBox="12 24 96 116" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="12" y="24" width="96" height="116" fill="#131722"/>
        <rect x="16" y="28" width="88" height="108" rx="4" fill="none" stroke="rgba(212,178,112,0.35)" stroke-width="1.4"/>
        <g fill="none" stroke="#e4c584" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
          ${art}
        </g>
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 120 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="1.5" y="1.5" width="117" height="173" rx="8" fill="#131722" stroke="#364059" stroke-width="2"/>
      <rect x="6.5" y="6.5" width="107" height="163" rx="4.5" fill="none" stroke="rgba(212,178,112,0.45)" stroke-width="1.2"/>
      <text x="60" y="22" fill="#e6c88a" font-family="Georgia, 'Times New Roman', serif" font-size="11.5" font-weight="700" text-anchor="middle" letter-spacing="0.06em">${card.roman}</text>
      <circle cx="24" cy="18" r="1.4" fill="rgba(212,178,112,0.65)"/>
      <circle cx="96" cy="18" r="1.4" fill="rgba(212,178,112,0.65)"/>
      <g fill="none" stroke="#dfbe7d" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        ${art}
      </g>
      <rect x="11" y="142" width="98" height="21" rx="3.5" fill="#0d1018" stroke="rgba(212,178,112,0.5)" stroke-width="1.2"/>
      <text x="60" y="155.5" fill="#e6dcc6" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="8.4" font-weight="700" text-anchor="middle" letter-spacing="0.04em">${card.label}</text>
    </svg>
  `;
};