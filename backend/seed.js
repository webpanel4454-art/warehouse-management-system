const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

const initialGoods = [
  {
    name: "Ноутбук HP ProBook",
    article: "NB001",
    category: "Электроника",
    unit: "шт.",
    quantity: 15,
    min_quantity: 5,
    price: 75000,
    supplier: "ООО ТехноПоставка",
    description: "Ноутбук для офисной работы"
  },
  {
    name: "Мышь беспроводная",
    article: "MSH002",
    category: "Электроника",
    unit: "шт.",
    quantity: 42,
    min_quantity: 20,
    price: 1500,
    supplier: "ИП Комплектующие",
    description: "Оптическая мышь с USB-приемником"
  },
  {
    name: "Клавиатура механическая",
    article: "KB003",
    category: "Электроника",
    unit: "шт.",
    quantity: 8,
    min_quantity: 10,
    price: 4500,
    supplier: "ООО ТехноПоставка",
    description: "Игровая клавиатура с RGB подсветкой"
  },
  {
    name: "Бумага офисная А4",
    article: "PAP004",
    category: "Офис",
    unit: "упак.",
    quantity: 25,
    min_quantity: 15,
    price: 350,
    supplier: "ООО БумагаТрейд",
    description: "Пачка 500 листов, плотность 80 г/м²"
  },
  {
    name: "Картридж для принтера",
    article: "CRG005",
    category: "Офис",
    unit: "шт.",
    quantity: 3,
    min_quantity: 5,
    price: 2800,
    supplier: "ИП Оргтехника",
    description: "Совместим с HP LaserJet 107a"
  },
  {
    name: "Сканер плоский",
    article: "SCN006",
    category: "Офис",
    unit: "шт.",
    quantity: 1,
    min_quantity: 3,
    price: 8500,
    supplier: "ООО ТехноПоставка",
    description: "Планшетный сканер A4 с USB"
  },
  {
    name: "Монитор 24\"",
    article: "MON007",
    category: "Электроника",
    unit: "шт.",
    quantity: 2,
    min_quantity: 4,
    price: 12500,
    supplier: "ИП Комплектующие",
    description: "LED монитор Full HD с HDMI"
  },
  {
    name: "Принтер лазерный",
    article: "PRT008",
    category: "Офис",
    unit: "шт.",
    quantity: 1,
    min_quantity: 3,
    price: 9500,
    supplier: "ООО ТехноПоставка",
    description: "Лазерный принтер монохромный A4"
  }
];

const initialLocations = [
  {
    code: "A-01",
    zone: "Зона А",
    type: "Стеллаж",
    capacity: 100,
    current_good: "Ноутбук HP ProBook",
    current_quantity: 15,
    status: "active"
  },
  {
    code: "A-02",
    zone: "Зона А",
    type: "Стеллаж",
    capacity: 100,
    current_good: "Мышь беспроводная",
    current_quantity: 30,
    status: "active"
  },
  {
    code: "B-01",
    zone: "Зона Б",
    type: "Холодильник",
    capacity: 50,
    current_good: "",
    current_quantity: 0,
    status: "empty"
  },
  {
    code: "C-05",
    zone: "Зона С",
    type: "Паллета",
    capacity: 200,
    current_good: "Бумага офисная А4",
    current_quantity: 25,
    status: "active"
  }
];

const initialOperations = [
  {
    type: "income",
    date: "2024-01-15",
    document: "НК-001234",
    good_id: 1,
    quantity: 25,
    location_id: 1,
    responsible: "Петров А.А.",
    status: "completed",
    notes: "Поступление ноутбуков от основного поставщика"
  },
  {
    type: "outcome",
    date: "2024-01-20",
    document: "РН-005678",
    good_id: 1,
    quantity: 8,
    location_id: 1,
    responsible: "Сидоров В.В.",
    status: "completed",
    notes: "Продажа техники постоянному клиенту"
  },
  {
    type: "income",
    date: "2024-02-10",
    document: "НК-001235",
    good_id: 2,
    quantity: 30,
    location_id: 2,
    responsible: "Иванов И.И.",
    status: "completed",
    notes: "Дополнительная поставка компьютерных мышей"
  },
  {
    type: "outcome",
    date: "2024-02-25",
    document: "РН-005679",
    good_id: 2,
    quantity: 12,
    location_id: 2,
    responsible: "Сидоров В.В.",
    status: "completed",
    notes: "Срочная отгрузка для корпоративного заказа"
  },
  {
    type: "income",
    date: "2024-03-05",
    document: "НК-001236",
    good_id: 3,
    quantity: 15,
    location_id: 1,
    responsible: "Петров А.А.",
    status: "completed",
    notes: "Поставка механических клавиатур"
  },
  {
    type: "outcome",
    date: "2024-03-18",
    document: "РН-005680",
    good_id: 3,
    quantity: 6,
    location_id: 1,
    responsible: "Кузнецова М.С.",
    status: "completed",
    notes: "Продажа клавиатур оптовому покупателю"
  },
  {
    type: "income",
    date: "2024-04-12",
    document: "НК-001237",
    good_id: 4,
    quantity: 40,
    location_id: 2,
    responsible: "Васильев А.Д.",
    status: "completed",
    notes: "Закупка офисной бумаги"
  },
  {
    type: "outcome",
    date: "2024-04-28",
    document: "РН-005681",
    good_id: 4,
    quantity: 15,
    location_id: 2,
    responsible: "Сидоров В.В.",
    status: "completed",
    notes: "Отгрузка бумаги для офиса"
  },
  {
    type: "income",
    date: "2024-05-08",
    document: "НК-001238",
    good_id: 5,
    quantity: 20,
    location_id: 1,
    responsible: "Иванов И.И.",
    status: "completed",
    notes: "Поставка картриджей для принтеров"
  },
  {
    type: "outcome",
    date: "2024-05-22",
    document: "РН-005682",
    good_id: 5,
    quantity: 7,
    location_id: 1,
    responsible: "Петров А.А.",
    status: "completed",
    notes: "Продажа расходных материалов"
  },
  {
    type: "income",
    date: "2024-06-14",
    document: "НК-001239",
    good_id: 6,
    quantity: 5,
    location_id: 2,
    responsible: "Кузнецова М.С.",
    status: "completed",
    notes: "Закупка плоских сканеров"
  },
  {
    type: "outcome",
    date: "2024-06-30",
    document: "РН-005683",
    good_id: 6,
    quantity: 2,
    location_id: 2,
    responsible: "Васильев А.Д.",
    status: "completed",
    notes: "Продажа сканера"
  },
  {
    type: "income",
    date: "2024-07-10",
    document: "НК-001240",
    good_id: 7,
    quantity: 8,
    location_id: 1,
    responsible: "Сидоров В.В.",
    status: "completed",
    notes: "Поставка мониторов"
  },
  {
    type: "outcome",
    date: "2024-07-25",
    document: "РН-005684",
    good_id: 7,
    quantity: 3,
    location_id: 1,
    responsible: "Иванов И.И.",
    status: "completed",
    notes: "Продажа мониторов"
  },
  {
    type: "income",
    date: "2024-08-15",
    document: "НК-001241",
    good_id: 8,
    quantity: 6,
    location_id: 2,
    responsible: "Петров А.А.",
    status: "completed",
    notes: "Закупка лазерных принтеров"
  },
  {
    type: "outcome",
    date: "2024-08-28",
    document: "РН-005685",
    good_id: 8,
    quantity: 4,
    location_id: 2,
    responsible: "Кузнецова М.С.",
    status: "completed",
    notes: "Продажа принтеров"
  },
  {
    type: "income",
    date: "2024-09-12",
    document: "НК-001242",
    good_id: 1,
    quantity: 18,
    location_id: 1,
    responsible: "Васильев А.Д.",
    status: "completed",
    notes: "Дополнительная поставка ноутбуков"
  },
  {
    type: "outcome",
    date: "2024-09-26",
    document: "РН-005686",
    good_id: 1,
    quantity: 9,
    location_id: 1,
    responsible: "Сидоров В.В.",
    status: "completed",
    notes: "Отгрузка ноутбуков"
  },
  {
    type: "income",
    date: "2024-10-08",
    document: "НК-001243",
    good_id: 2,
    quantity: 35,
    location_id: 2,
    responsible: "Иванов И.И.",
    status: "completed",
    notes: "Закупка мышей оптом"
  },
  {
    type: "outcome",
    date: "2024-10-22",
    document: "РН-005687",
    good_id: 2,
    quantity: 14,
    location_id: 2,
    responsible: "Петров А.А.",
    status: "completed",
    notes: "Продажа компьютерных мышей"
  },
  {
    type: "income",
    date: "2024-11-14",
    document: "НК-001244",
    good_id: 3,
    quantity: 12,
    location_id: 1,
    responsible: "Кузнецова М.С.",
    status: "completed",
    notes: "Поставка клавиатур"
  },
  {
    type: "outcome",
    date: "2024-11-28",
    document: "РН-005688",
    good_id: 3,
    quantity: 5,
    location_id: 1,
    responsible: "Васильев А.Д.",
    status: "completed",
    notes: "Продажа клавиатур"
  },
  {
    type: "income",
    date: "2024-12-10",
    document: "НК-001245",
    good_id: 4,
    quantity: 45,
    location_id: 2,
    responsible: "Сидоров В.В.",
    status: "completed",
    notes: "Крупная поставка офисной бумаги"
  },
  {
    type: "outcome",
    date: "2024-12-24",
    document: "РН-005689",
    good_id: 4,
    quantity: 18,
    location_id: 2,
    responsible: "Иванов И.И.",
    status: "completed",
    notes: "Отгрузка бумаги"
  },
  {
    type: "income",
    date: "2025-01-15",
    document: "НК-001246",
    good_id: 5,
    quantity: 22,
    location_id: 1,
    responsible: "Петров А.А.",
    status: "completed",
    notes: "Поставка картриджей"
  },
  {
    type: "outcome",
    date: "2025-01-28",
    document: "РН-005690",
    good_id: 5,
    quantity: 9,
    location_id: 1,
    responsible: "Кузнецова М.С.",
    status: "completed",
    notes: "Продажа расходников"
  },
  {
    type: "income",
    date: "2025-02-12",
    document: "НК-001247",
    good_id: 6,
    quantity: 7,
    location_id: 2,
    responsible: "Васильев А.Д.",
    status: "completed",
    notes: "Закупка сканеров"
  },
  {
    type: "outcome",
    date: "2025-02-26",
    document: "РН-005691",
    good_id: 6,
    quantity: 3,
    location_id: 2,
    responsible: "Сидоров В.В.",
    status: "completed",
    notes: "Продажа сканера"
  },
  {
    type: "income",
    date: "2025-03-08",
    document: "НК-001248",
    good_id: 7,
    quantity: 11,
    location_id: 1,
    responsible: "Иванов И.И.",
    status: "completed",
    notes: "Поставка мониторов"
  },
  {
    type: "outcome",
    date: "2025-03-22",
    document: "РН-005692",
    good_id: 7,
    quantity: 4,
    location_id: 1,
    responsible: "Петров А.А.",
    status: "completed",
    notes: "Продажа мониторов"
  },
  {
    type: "income",
    date: "2025-04-14",
    document: "НК-001249",
    good_id: 8,
    quantity: 9,
    location_id: 2,
    responsible: "Кузнецова М.С.",
    status: "completed",
    notes: "Закупка принтеров"
  },
  {
    type: "outcome",
    date: "2025-04-28",
    document: "РН-005693",
    good_id: 8,
    quantity: 5,
    location_id: 2,
    responsible: "Васильев А.Д.",
    status: "completed",
    notes: "Продажа принтеров"
  },
  {
    type: "income",
    date: "2025-05-10",
    document: "НК-001250",
    good_id: 1,
    quantity: 28,
    location_id: 1,
    responsible: "Сидоров В.В.",
    status: "completed",
    notes: "Крупная поставка ноутбуков"
  },
  {
    type: "outcome",
    date: "2025-05-24",
    document: "РН-005694",
    good_id: 1,
    quantity: 11,
    location_id: 1,
    responsible: "Иванов И.И.",
    status: "completed",
    notes: "Отгрузка ноутбуков"
  },
  {
    type: "income",
    date: "2025-06-16",
    document: "НК-001251",
    good_id: 2,
    quantity: 32,
    location_id: 2,
    responsible: "Петров А.А.",
    status: "completed",
    notes: "Закупка мышей"
  },
  {
    type: "outcome",
    date: "2025-06-30",
    document: "РН-005695",
    good_id: 2,
    quantity: 13,
    location_id: 2,
    responsible: "Кузнецова М.С.",
    status: "completed",
    notes: "Продажа мышей"
  },
  {
    type: "income",
    date: "2025-07-12",
    document: "НК-001252",
    good_id: 3,
    quantity: 16,
    location_id: 1,
    responsible: "Васильев А.Д.",
    status: "completed",
    notes: "Поставка клавиатур"
  },
  {
    type: "outcome",
    date: "2025-07-26",
    document: "РН-005696",
    good_id: 3,
    quantity: 7,
    location_id: 1,
    responsible: "Сидоров В.В.",
    status: "completed",
    notes: "Продажа клавиатур"
  },
  {
    type: "income",
    date: "2025-08-18",
    document: "НК-001253",
    good_id: 4,
    quantity: 38,
    location_id: 2,
    responsible: "Иванов И.И.",
    status: "completed",
    notes: "Крупная поставка бумаги"
  },
  {
    type: "outcome",
    date: "2025-08-31",
    document: "РН-005697",
    good_id: 4,
    quantity: 16,
    location_id: 2,
    responsible: "Петров А.А.",
    status: "completed",
    notes: "Отгрузка офисной бумаги"
  },
  {
    type: "income",
    date: "2025-09-14",
    document: "НК-001254",
    good_id: 5,
    quantity: 19,
    location_id: 1,
    responsible: "Кузнецова М.С.",
    status: "completed",
    notes: "Поставка картриджей"
  },
  {
    type: "outcome",
    date: "2025-09-28",
    document: "РН-005698",
    good_id: 5,
    quantity: 8,
    location_id: 1,
    responsible: "Васильев А.Д.",
    status: "completed",
    notes: "Продажа расходников"
  },
  {
    type: "income",
    date: "2025-10-10",
    document: "НК-001255",
    good_id: 6,
    quantity: 13,
    location_id: 2,
    responsible: "Сидоров В.В.",
    status: "completed",
    notes: "Закупка сканеров"
  },
  {
    type: "outcome",
    date: "2025-10-24",
    document: "РН-005699",
    good_id: 6,
    quantity: 6,
    location_id: 2,
    responsible: "Иванов И.И.",
    status: "completed",
    notes: "Продажа сканера"
  },
  {
    type: "income",
    date: "2025-11-16",
    document: "НК-001256",
    good_id: 7,
    quantity: 14,
    location_id: 1,
    responsible: "Петров А.А.",
    status: "completed",
    notes: "Поставка мониторов"
  },
  {
    type: "outcome",
    date: "2025-11-30",
    document: "РН-005700",
    good_id: 7,
    quantity: 6,
    location_id: 1,
    responsible: "Кузнецова М.С.",
    status: "completed",
    notes: "Продажа мониторов"
  },
  {
    type: "income",
    date: "2025-12-12",
    document: "НК-001257",
    good_id: 8,
    quantity: 17,
    location_id: 2,
    responsible: "Васильев А.Д.",
    status: "completed",
    notes: "Закупка принтеров"
  },
  {
    type: "outcome",
    date: "2025-12-26",
    document: "РН-005701",
    good_id: 8,
    quantity: 7,
    location_id: 2,
    responsible: "Сидоров В.В.",
    status: "pending",
    notes: "Ожидаемая продажа принтеров"
  }
];

const initialEmployees = [
  {
    name: "Иванов Иван Иванович",
    position: "Менеджер склада",
    department: "Логистика",
    phone: "+7 (495) 123-45-67",
    email: "ivanov@company.com",
    hire_date: "2023-01-15",
    status: "active"
  },
  {
    name: "Петров Петр Петрович",
    position: "Кладовщик",
    department: "Логистика",
    phone: "+7 (495) 123-45-68",
    email: "petrov@company.com",
    hire_date: "2023-03-20",
    status: "active"
  },
  {
    name: "Сидорова Анна Викторовна",
    position: "Бухгалтер",
    department: "Финансы",
    phone: "+7 (495) 123-45-69",
    email: "sidorova@company.com",
    hire_date: "2022-11-10",
    status: "active"
  },
  {
    name: "Кузнецова Мария Сергеевна",
    position: "Менеджер по продажам",
    department: "Продажи",
    phone: "+7 (495) 123-45-70",
    email: "kuznetsova@company.com",
    hire_date: "2023-05-12",
    status: "active"
  },
  {
    name: "Васильев Алексей Дмитриевич",
    position: "Специалист по закупкам",
    department: "Закупки",
    phone: "+7 (495) 123-45-71",
    email: "vasilyev@company.com",
    hire_date: "2023-07-08",
    status: "active"
  },
  {
    name: "Морозова Ольга Андреевна",
    position: "Администратор",
    department: "Администрация",
    phone: "+7 (495) 123-45-72",
    email: "morozova@company.com",
    hire_date: "2022-09-15",
    status: "active"
  },
  {
    name: "Новиков Дмитрий Сергеевич",
    position: "Водитель",
    department: "Логистика",
    phone: "+7 (495) 123-45-73",
    email: "novikov@company.com",
    hire_date: "2023-11-20",
    status: "active"
  },
  {
    name: "Федорова Екатерина Михайловна",
    position: "Специалист по качеству",
    department: "Контроль качества",
    phone: "+7 (495) 123-45-74",
    email: "fedorova@company.com",
    hire_date: "2023-02-28",
    status: "inactive"
  }
];

const initialClients = [
  {
    name: "ООО Рога и Копыта",
    company: "ООО Рога и Копыта",
    phone: "+7 (495) 111-22-33",
    email: "info@roga-kopyta.ru",
    address: "г. Москва, ул. Ленина, д. 10",
    contact_person: "Василий Пупкин",
    status: "active"
  },
  {
    name: "ИП Сидоров",
    company: "ИП Сидоров",
    phone: "+7 (495) 222-33-44",
    email: "sidorov@mail.ru",
    address: "г. Москва, ул. Пушкина, д. 5",
    contact_person: "Сидоров Сергей",
    status: "active"
  },
  {
    name: "ЗАО ТехноСервис",
    company: "ЗАО ТехноСервис",
    phone: "+7 (495) 333-44-55",
    email: "sales@technoservice.ru",
    address: "г. Москва, ул. Тверская, д. 25",
    contact_person: "Анна Козлова",
    status: "active"
  },
  {
    name: "ООО ГлобалТрейд",
    company: "ООО ГлобалТрейд",
    phone: "+7 (495) 444-55-66",
    email: "info@globaltrade.ru",
    address: "г. Москва, ул. Арбат, д. 15",
    contact_person: "Михаил Сергеев",
    status: "active"
  },
  {
    name: "ИП Петрова",
    company: "ИП Петрова",
    phone: "+7 (495) 555-66-77",
    email: "petrova@yandex.ru",
    address: "г. Москва, ул. Садовая, д. 8",
    contact_person: "Елена Петрова",
    status: "active"
  },
  {
    name: "АО Инновации",
    company: "АО Инновации",
    phone: "+7 (495) 666-77-88",
    email: "contact@innovations.ru",
    address: "г. Москва, ул. Новослободская, д. 12",
    contact_person: "Дмитрий Волков",
    status: "inactive"
  },
  {
    name: "ООО Строительные Материалы",
    company: "ООО Строительные Материалы",
    phone: "+7 (495) 777-88-99",
    email: "office@stroy-mat.ru",
    address: "г. Москва, ул. Ленинградский пр-т, д. 45",
    contact_person: "Ольга Смирнова",
    status: "active"
  }
];

const initialSuppliers = [
  {
    name: "ООО ТехноПоставка",
    company: "ООО ТехноПоставка",
    phone: "+7 (495) 333-44-55",
    email: "sales@technopostavka.ru",
    address: "г. Москва, ул. Тверская, д. 15",
    contact_person: "Алексей Техников",
    status: "active"
  },
  {
    name: "ИП Комплектующие",
    company: "ИП Комплектующие",
    phone: "+7 (495) 444-55-66",
    email: "info@komplektuushie.ru",
    address: "г. Москва, ул. Арбат, д. 20",
    contact_person: "Мария Комплектова",
    status: "active"
  },
  {
    name: "ООО БумагаТрейд",
    company: "ООО БумагаТрейд",
    phone: "+7 (495) 555-66-77",
    email: "paper@bumagatrade.ru",
    address: "г. Москва, ул. Садовая, д. 25",
    contact_person: "Олег Бумагин",
    status: "active"
  },
  {
    name: "ИП Оргтехника",
    company: "ИП Оргтехника",
    phone: "+7 (495) 666-77-88",
    email: "orgtech@mail.ru",
    address: "г. Москва, ул. Новослободская, д. 30",
    contact_person: "Техник Орг",
    status: "active"
  },
  {
    name: "ЗАО Офисная Мебель",
    company: "ЗАО Офисная Мебель",
    phone: "+7 (495) 777-88-99",
    email: "sales@office-furniture.ru",
    address: "г. Москва, ул. Ленинградский пр-т, д. 50",
    contact_person: "Иван Мебельщиков",
    status: "active"
  },
  {
    name: "ООО Хозтовары Оптом",
    company: "ООО Хозтовары Оптом",
    phone: "+7 (495) 888-99-00",
    email: "wholesale@hozopt.ru",
    address: "г. Москва, ул. Волгоградский пр-т, д. 35",
    contact_person: "Светлана Хозина",
    status: "active"
  },
  {
    name: "ИП Электроника Плюс",
    company: "ИП Электроника Плюс",
    phone: "+7 (495) 999-00-11",
    email: "electroplus@gmail.com",
    address: "г. Москва, ул. Маросейка, д. 7",
    contact_person: "Андрей Электриков",
    status: "active"
  },
  {
    name: "АО Строительные Материалы",
    company: "АО Строительные Материалы",
    phone: "+7 (495) 111-00-22",
    email: "info@stroy-mat-ao.ru",
    address: "г. Москва, ул. Бутырская, д. 18",
    contact_person: "Владимир Строев",
    status: "inactive"
  }
];

const initialOrders = [
  {
    type: "purchase",
    supplier_id: 1,
    employee_id: 1,
    date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: "completed",
    total_amount: 150000,
    notes: "Закупка ноутбуков",
    items: [
      { good_id: 1, quantity: 20, price: 75000, total: 150000 }
    ]
  },
  {
    type: "sale",
    client_id: 1,
    employee_id: 2,
    date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: "completed",
    total_amount: 37500,
    notes: "Продажа ноутбуков",
    items: [
      { good_id: 1, quantity: 5, price: 75000, total: 37500 }
    ]
  },
  {
    type: "purchase",
    supplier_id: 2,
    employee_id: 1,
    date: new Date().toISOString().split('T')[0],
    status: "processing",
    total_amount: 75000,
    notes: "Закупка мышей",
    items: [
      { good_id: 2, quantity: 50, price: 1500, total: 75000 }
    ]
  },
  {
    type: "sale",
    client_id: 2,
    employee_id: 4,
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: "completed",
    total_amount: 22500,
    notes: "Продажа компьютерных мышей",
    items: [
      { good_id: 2, quantity: 15, price: 1500, total: 22500 }
    ]
  },
  {
    type: "purchase",
    supplier_id: 3,
    employee_id: 5,
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: "completed",
    total_amount: 17500,
    notes: "Закупка офисных расходников",
    items: [
      { good_id: 4, quantity: 25, price: 350, total: 8750 },
      { good_id: 5, quantity: 10, price: 2800, total: 28000 }
    ]
  },
  {
    type: "sale",
    client_id: 3,
    employee_id: 4,
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: "processing",
    total_amount: 62500,
    notes: "Продажа офисной техники",
    items: [
      { good_id: 3, quantity: 5, price: 4500, total: 22500 },
      { good_id: 6, quantity: 1, price: 8500, total: 8500 },
      { good_id: 7, quantity: 2, price: 12500, total: 25000 }
    ]
  },
  {
    type: "purchase",
    supplier_id: 4,
    employee_id: 5,
    date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: "completed",
    total_amount: 19000,
    notes: "Закупка лазерных принтеров",
    items: [
      { good_id: 8, quantity: 2, price: 9500, total: 19000 }
    ]
  },
  {
    type: "sale",
    client_id: 4,
    employee_id: 2,
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: "pending",
    total_amount: 35000,
    notes: "Крупная продажа офисной бумаги",
    items: [
      { good_id: 4, quantity: 100, price: 350, total: 35000 }
    ]
  },
  {
    type: "purchase",
    supplier_id: 1,
    employee_id: 1,
    date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: "pending",
    total_amount: 225000,
    notes: "Планируемая закупка ноутбуков",
    items: [
      { good_id: 1, quantity: 30, price: 75000, total: 225000 }
    ]
  },
  {
    type: "sale",
    client_id: 5,
    employee_id: 4,
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: "cancelled",
    total_amount: 12500,
    notes: "Отмененная продажа картриджей",
    items: [
      { good_id: 5, quantity: 5, price: 2800, total: 14000 }
    ]
  }
];

async function seedDatabase() {
  try {
    console.log('Seeding database...');

    
    await pool.query("SET session_replication_role = 'replica'");
    await pool.query('DELETE FROM order_items');
    await pool.query('DELETE FROM orders');
    await pool.query('DELETE FROM operations');
    await pool.query('DELETE FROM suppliers');
    await pool.query('DELETE FROM clients');
    await pool.query('DELETE FROM employees');
    await pool.query('DELETE FROM locations');
    await pool.query('DELETE FROM goods');

    
    await pool.query('ALTER SEQUENCE goods_id_seq RESTART WITH 1');
    await pool.query('ALTER SEQUENCE locations_id_seq RESTART WITH 1');
    await pool.query('ALTER SEQUENCE employees_id_seq RESTART WITH 1');
    await pool.query('ALTER SEQUENCE clients_id_seq RESTART WITH 1');
    await pool.query('ALTER SEQUENCE suppliers_id_seq RESTART WITH 1');
    await pool.query('ALTER SEQUENCE operations_id_seq RESTART WITH 1');
    await pool.query('ALTER SEQUENCE orders_id_seq RESTART WITH 1');
    await pool.query('ALTER SEQUENCE order_items_id_seq RESTART WITH 1');

    
    await pool.query("SET session_replication_role = 'replica'");

    
    
    for (const good of initialGoods) {
      await pool.query(
        'INSERT INTO goods (name, article, category, unit, quantity, min_quantity, price, supplier, description) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)',
        [good.name, good.article, good.category, good.unit, good.quantity, good.min_quantity, good.price, good.supplier, good.description]
      );
    }
    console.log('Goods inserted');

    
    for (const location of initialLocations) {
      await pool.query(
        'INSERT INTO locations (code, zone, type, capacity, current_good, current_quantity, status) VALUES ($1, $2, $3, $4, $5, $6, $7)',
        [location.code, location.zone, location.type, location.capacity, location.current_good, location.current_quantity, location.status]
      );
    }
    console.log('Locations inserted');

    
    for (const employee of initialEmployees) {
      await pool.query(
        'INSERT INTO employees (name, position, department, phone, email, hire_date, status) VALUES ($1, $2, $3, $4, $5, $6, $7)',
        [employee.name, employee.position, employee.department, employee.phone, employee.email, employee.hire_date, employee.status]
      );
    }
    console.log('Employees inserted');

    
    for (const client of initialClients) {
      await pool.query(
        'INSERT INTO clients (name, company, phone, email, address, contact_person, status) VALUES ($1, $2, $3, $4, $5, $6, $7)',
        [client.name, client.company, client.phone, client.email, client.address, client.contact_person, client.status]
      );
    }
    console.log('Clients inserted');

    
    for (const supplier of initialSuppliers) {
      await pool.query(
        'INSERT INTO suppliers (name, company, phone, email, address, contact_person, status) VALUES ($1, $2, $3, $4, $5, $6, $7)',
        [supplier.name, supplier.company, supplier.phone, supplier.email, supplier.address, supplier.contact_person, supplier.status]
      );
    }
    console.log('Suppliers inserted');

    const supplierCount = await pool.query('SELECT COUNT(*) FROM suppliers');
    console.log('Supplier count:', supplierCount.rows[0].count);
    const supplierIds = await pool.query('SELECT id FROM suppliers ORDER BY id');
    console.log('Supplier ids:', supplierIds.rows.map(r => r.id));

    
    
    await pool.query("SET session_replication_role = 'replica'");

    
    for (const operation of initialOperations) {
      await pool.query(
        'INSERT INTO operations (type, date, document, good_id, quantity, location_id, responsible, status, notes) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)',
        [operation.type, operation.date, operation.document, operation.good_id, operation.quantity, operation.location_id, operation.responsible, operation.status, operation.notes]
      );
    }
    console.log('Operations inserted');

    
    for (const order of initialOrders) {
      const orderResult = await pool.query(
        'INSERT INTO orders (type, supplier_id, employee_id, date, status, total_amount, notes) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id',
        [order.type, order.supplier_id, order.employee_id, order.date, order.status, order.total_amount, order.notes]
      );
      const orderId = orderResult.rows[0].id;
      for (const item of order.items) {
        await pool.query(
          'INSERT INTO order_items (order_id, good_id, quantity, price, total) VALUES ($1, $2, $3, $4, $5)',
          [orderId, item.good_id, item.quantity, item.price, item.total]
        );
      }
    }
    console.log('Orders inserted');

    
    await pool.query("SET session_replication_role = 'origin'");

    console.log('Database seeded successfully!');
  } catch (err) {
    console.error('Error seeding database:', err);
  } finally {
    await pool.end();
  }
}

seedDatabase();