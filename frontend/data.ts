import type { Good, Location, Operation, Employee, Client, Supplier, Order, OrderItem } from './types';

export const initialGoods: Good[] = [
  {
    id: 1,
    name: "Ноутбук HP ProBook",
    article: "NB001",
    category: "Электроника",
    unit: "шт.",
    quantity: 15,
    minQuantity: 5,
    price: 75000,
    supplier: "ООО ТехноПоставка",
    description: "Ноутбук для офисной работы"
  },
  {
    id: 2,
    name: "Мышь беспроводная",
    article: "MSH002",
    category: "Электроника",
    unit: "шт.",
    quantity: 42,
    minQuantity: 20,
    price: 1500,
    supplier: "ИП Комплектующие",
    description: "Оптическая мышь с USB-приемником"
  },
  {
    id: 3,
    name: "Клавиатура механическая",
    article: "KB003",
    category: "Электроника",
    unit: "шт.",
    quantity: 8,
    minQuantity: 10,
    price: 4500,
    supplier: "ООО ТехноПоставка",
    description: "Игровая клавиатура с RGB подсветкой"
  },
  {
    id: 4,
    name: "Бумага офисная А4",
    article: "PAP004",
    category: "Офис",
    unit: "упак.",
    quantity: 25,
    minQuantity: 15,
    price: 350,
    supplier: "ООО БумагаТрейд",
    description: "Пачка 500 листов, плотность 80 г/м²"
  },
  {
    id: 5,
    name: "Картридж для принтера",
    article: "CRG005",
    category: "Офис",
    unit: "шт.",
    quantity: 3,
    minQuantity: 5,
    price: 2800,
    supplier: "ИП Оргтехника",
    description: "Совместим с HP LaserJet 107a"
  },
  {
    id: 6,
    name: "Сканер плоский",
    article: "SCN006",
    category: "Офис",
    unit: "шт.",
    quantity: 1,
    minQuantity: 3,
    price: 8500,
    supplier: "ООО ТехноПоставка",
    description: "Планшетный сканер A4 с USB"
  },
  {
    id: 7,
    name: "Монитор 24\"",
    article: "MON007",
    category: "Электроника",
    unit: "шт.",
    quantity: 2,
    minQuantity: 4,
    price: 12500,
    supplier: "ИП Комплектующие",
    description: "LED монитор Full HD с HDMI"
  },
  {
    id: 8,
    name: "Принтер лазерный",
    article: "PRT008",
    category: "Офис",
    unit: "шт.",
    quantity: 1,
    minQuantity: 3,
    price: 9500,
    supplier: "ООО ТехноПоставка",
    description: "Лазерный принтер монохромный A4"
  }
];

export const initialLocations: Location[] = [
  {
    id: 1,
    code: "A-01",
    zone: "Зона А",
    type: "Стеллаж",
    capacity: 100,
    currentGood: "Ноутбук HP ProBook",
    currentQuantity: 15,
    status: "active"
  },
  {
    id: 2,
    code: "A-02",
    zone: "Зона А",
    type: "Стеллаж",
    capacity: 100,
    currentGood: "Мышь беспроводная",
    currentQuantity: 30,
    status: "active"
  },
  {
    id: 3,
    code: "B-01",
    zone: "Зона Б",
    type: "Холодильник",
    capacity: 50,
    currentGood: "",
    currentQuantity: 0,
    status: "empty"
  },
  {
    id: 4,
    code: "C-05",
    zone: "Зона С",
    type: "Паллета",
    capacity: 200,
    currentGood: "Бумага офисная А4",
    currentQuantity: 25,
    status: "active"
  }
];

export const initialOperations: Operation[] = [
  
  {
    id: 1,
    type: "income",
    date: "2024-01-15",
    document: "НК-001234",
    goodId: 1,
    quantity: 25,
    locationId: 1,
    responsible: "Петров А.А.",
    status: "completed",
    notes: "Поступление ноутбуков от основного поставщика"
  },
  {
    id: 2,
    type: "outcome",
    date: "2024-01-20",
    document: "РН-005678",
    goodId: 1,
    quantity: 8,
    locationId: 1,
    responsible: "Сидоров В.В.",
    status: "completed",
    notes: "Продажа техники постоянному клиенту"
  },
  {
    id: 3,
    type: "income",
    date: "2024-02-10",
    document: "НК-001235",
    goodId: 2,
    quantity: 30,
    locationId: 2,
    responsible: "Иванов И.И.",
    status: "completed",
    notes: "Дополнительная поставка компьютерных мышей"
  },
  {
    id: 4,
    type: "outcome",
    date: "2024-02-25",
    document: "РН-005679",
    goodId: 2,
    quantity: 12,
    locationId: 2,
    responsible: "Сидоров В.В.",
    status: "completed",
    notes: "Срочная отгрузка для корпоративного заказа"
  },
  {
    id: 5,
    type: "income",
    date: "2024-03-05",
    document: "НК-001236",
    goodId: 3,
    quantity: 15,
    locationId: 1,
    responsible: "Петров А.А.",
    status: "completed",
    notes: "Поставка механических клавиатур"
  },
  {
    id: 6,
    type: "outcome",
    date: "2024-03-18",
    document: "РН-005680",
    goodId: 3,
    quantity: 6,
    locationId: 1,
    responsible: "Кузнецова М.С.",
    status: "completed",
    notes: "Продажа клавиатур оптовому покупателю"
  },
  {
    id: 7,
    type: "income",
    date: "2024-04-12",
    document: "НК-001237",
    goodId: 4,
    quantity: 40,
    locationId: 2,
    responsible: "Васильев А.Д.",
    status: "completed",
    notes: "Закупка офисной бумаги"
  },
  {
    id: 8,
    type: "outcome",
    date: "2024-04-28",
    document: "РН-005681",
    goodId: 4,
    quantity: 15,
    locationId: 2,
    responsible: "Сидоров В.В.",
    status: "completed",
    notes: "Отгрузка бумаги для офиса"
  },
  {
    id: 9,
    type: "income",
    date: "2024-05-08",
    document: "НК-001238",
    goodId: 5,
    quantity: 20,
    locationId: 1,
    responsible: "Иванов И.И.",
    status: "completed",
    notes: "Поставка картриджей для принтеров"
  },
  {
    id: 10,
    type: "outcome",
    date: "2024-05-22",
    document: "РН-005682",
    goodId: 5,
    quantity: 7,
    locationId: 1,
    responsible: "Петров А.А.",
    status: "completed",
    notes: "Продажа расходных материалов"
  },
  {
    id: 11,
    type: "income",
    date: "2024-06-14",
    document: "НК-001239",
    goodId: 6,
    quantity: 5,
    locationId: 2,
    responsible: "Кузнецова М.С.",
    status: "completed",
    notes: "Закупка плоских сканеров"
  },
  {
    id: 12,
    type: "outcome",
    date: "2024-06-30",
    document: "РН-005683",
    goodId: 6,
    quantity: 2,
    locationId: 2,
    responsible: "Васильев А.Д.",
    status: "completed",
    notes: "Продажа сканера"
  },
  {
    id: 13,
    type: "income",
    date: "2024-07-10",
    document: "НК-001240",
    goodId: 7,
    quantity: 8,
    locationId: 1,
    responsible: "Сидоров В.В.",
    status: "completed",
    notes: "Поставка мониторов"
  },
  {
    id: 14,
    type: "outcome",
    date: "2024-07-25",
    document: "РН-005684",
    goodId: 7,
    quantity: 3,
    locationId: 1,
    responsible: "Иванов И.И.",
    status: "completed",
    notes: "Продажа мониторов"
  },
  {
    id: 15,
    type: "income",
    date: "2024-08-15",
    document: "НК-001241",
    goodId: 8,
    quantity: 6,
    locationId: 2,
    responsible: "Петров А.А.",
    status: "completed",
    notes: "Закупка лазерных принтеров"
  },
  {
    id: 16,
    type: "outcome",
    date: "2024-08-28",
    document: "РН-005685",
    goodId: 8,
    quantity: 4,
    locationId: 2,
    responsible: "Кузнецова М.С.",
    status: "completed",
    notes: "Продажа принтеров"
  },
  {
    id: 17,
    type: "income",
    date: "2024-09-12",
    document: "НК-001242",
    goodId: 1,
    quantity: 18,
    locationId: 1,
    responsible: "Васильев А.Д.",
    status: "completed",
    notes: "Дополнительная поставка ноутбуков"
  },
  {
    id: 18,
    type: "outcome",
    date: "2024-09-26",
    document: "РН-005686",
    goodId: 1,
    quantity: 9,
    locationId: 1,
    responsible: "Сидоров В.В.",
    status: "completed",
    notes: "Отгрузка ноутбуков"
  },
  {
    id: 19,
    type: "income",
    date: "2024-10-08",
    document: "НК-001243",
    goodId: 2,
    quantity: 35,
    locationId: 2,
    responsible: "Иванов И.И.",
    status: "completed",
    notes: "Закупка мышей оптом"
  },
  {
    id: 20,
    type: "outcome",
    date: "2024-10-22",
    document: "РН-005687",
    goodId: 2,
    quantity: 14,
    locationId: 2,
    responsible: "Петров А.А.",
    status: "completed",
    notes: "Продажа компьютерных мышей"
  },
  {
    id: 21,
    type: "income",
    date: "2024-11-14",
    document: "НК-001244",
    goodId: 3,
    quantity: 12,
    locationId: 1,
    responsible: "Кузнецова М.С.",
    status: "completed",
    notes: "Поставка клавиатур"
  },
  {
    id: 22,
    type: "outcome",
    date: "2024-11-28",
    document: "РН-005688",
    goodId: 3,
    quantity: 5,
    locationId: 1,
    responsible: "Васильев А.Д.",
    status: "completed",
    notes: "Продажа клавиатур"
  },
  {
    id: 23,
    type: "income",
    date: "2024-12-10",
    document: "НК-001245",
    goodId: 4,
    quantity: 45,
    locationId: 2,
    responsible: "Сидоров В.В.",
    status: "completed",
    notes: "Крупная поставка офисной бумаги"
  },
  {
    id: 24,
    type: "outcome",
    date: "2024-12-24",
    document: "РН-005689",
    goodId: 4,
    quantity: 18,
    locationId: 2,
    responsible: "Иванов И.И.",
    status: "completed",
    notes: "Отгрузка бумаги"
  },

  
  {
    id: 25,
    type: "income",
    date: "2025-01-15",
    document: "НК-001246",
    goodId: 5,
    quantity: 22,
    locationId: 1,
    responsible: "Петров А.А.",
    status: "completed",
    notes: "Поставка картриджей"
  },
  {
    id: 26,
    type: "outcome",
    date: "2025-01-28",
    document: "РН-005690",
    goodId: 5,
    quantity: 9,
    locationId: 1,
    responsible: "Кузнецова М.С.",
    status: "completed",
    notes: "Продажа расходников"
  },
  {
    id: 27,
    type: "income",
    date: "2025-02-12",
    document: "НК-001247",
    goodId: 6,
    quantity: 7,
    locationId: 2,
    responsible: "Васильев А.Д.",
    status: "completed",
    notes: "Закупка сканеров"
  },
  {
    id: 28,
    type: "outcome",
    date: "2025-02-26",
    document: "РН-005691",
    goodId: 6,
    quantity: 3,
    locationId: 2,
    responsible: "Сидоров В.В.",
    status: "completed",
    notes: "Продажа сканера"
  },
  {
    id: 29,
    type: "income",
    date: "2025-03-08",
    document: "НК-001248",
    goodId: 7,
    quantity: 11,
    locationId: 1,
    responsible: "Иванов И.И.",
    status: "completed",
    notes: "Поставка мониторов"
  },
  {
    id: 30,
    type: "outcome",
    date: "2025-03-22",
    document: "РН-005692",
    goodId: 7,
    quantity: 4,
    locationId: 1,
    responsible: "Петров А.А.",
    status: "completed",
    notes: "Продажа мониторов"
  },
  {
    id: 31,
    type: "income",
    date: "2025-04-14",
    document: "НК-001249",
    goodId: 8,
    quantity: 9,
    locationId: 2,
    responsible: "Кузнецова М.С.",
    status: "completed",
    notes: "Закупка принтеров"
  },
  {
    id: 32,
    type: "outcome",
    date: "2025-04-28",
    document: "РН-005693",
    goodId: 8,
    quantity: 5,
    locationId: 2,
    responsible: "Васильев А.Д.",
    status: "completed",
    notes: "Продажа принтеров"
  },
  {
    id: 33,
    type: "income",
    date: "2025-05-10",
    document: "НК-001250",
    goodId: 1,
    quantity: 28,
    locationId: 1,
    responsible: "Сидоров В.В.",
    status: "completed",
    notes: "Крупная поставка ноутбуков"
  },
  {
    id: 34,
    type: "outcome",
    date: "2025-05-24",
    document: "РН-005694",
    goodId: 1,
    quantity: 11,
    locationId: 1,
    responsible: "Иванов И.И.",
    status: "completed",
    notes: "Отгрузка ноутбуков"
  },
  {
    id: 35,
    type: "income",
    date: "2025-06-16",
    document: "НК-001251",
    goodId: 2,
    quantity: 32,
    locationId: 2,
    responsible: "Петров А.А.",
    status: "completed",
    notes: "Закупка мышей"
  },
  {
    id: 36,
    type: "outcome",
    date: "2025-06-30",
    document: "РН-005695",
    goodId: 2,
    quantity: 13,
    locationId: 2,
    responsible: "Кузнецова М.С.",
    status: "completed",
    notes: "Продажа мышей"
  },
  {
    id: 37,
    type: "income",
    date: "2025-07-12",
    document: "НК-001252",
    goodId: 3,
    quantity: 16,
    locationId: 1,
    responsible: "Васильев А.Д.",
    status: "completed",
    notes: "Поставка клавиатур"
  },
  {
    id: 38,
    type: "outcome",
    date: "2025-07-26",
    document: "РН-005696",
    goodId: 3,
    quantity: 7,
    locationId: 1,
    responsible: "Сидоров В.В.",
    status: "completed",
    notes: "Продажа клавиатур"
  },
  {
    id: 39,
    type: "income",
    date: "2025-08-18",
    document: "НК-001253",
    goodId: 4,
    quantity: 38,
    locationId: 2,
    responsible: "Иванов И.И.",
    status: "completed",
    notes: "Крупная поставка бумаги"
  },
  {
    id: 40,
    type: "outcome",
    date: "2025-08-31",
    document: "РН-005697",
    goodId: 4,
    quantity: 16,
    locationId: 2,
    responsible: "Петров А.А.",
    status: "completed",
    notes: "Отгрузка офисной бумаги"
  },
  {
    id: 41,
    type: "income",
    date: "2025-09-14",
    document: "НК-001254",
    goodId: 5,
    quantity: 19,
    locationId: 1,
    responsible: "Кузнецова М.С.",
    status: "completed",
    notes: "Поставка картриджей"
  },
  {
    id: 42,
    type: "outcome",
    date: "2025-09-28",
    document: "РН-005698",
    goodId: 5,
    quantity: 8,
    locationId: 1,
    responsible: "Васильев А.Д.",
    status: "completed",
    notes: "Продажа расходников"
  },
  {
    id: 43,
    type: "income",
    date: "2025-10-10",
    document: "НК-001255",
    goodId: 6,
    quantity: 13,
    locationId: 2,
    responsible: "Сидоров В.В.",
    status: "completed",
    notes: "Закупка сканеров"
  },
  {
    id: 44,
    type: "outcome",
    date: "2025-10-24",
    document: "РН-005699",
    goodId: 6,
    quantity: 6,
    locationId: 2,
    responsible: "Иванов И.И.",
    status: "completed",
    notes: "Продажа сканера"
  },
  {
    id: 45,
    type: "income",
    date: "2025-11-16",
    document: "НК-001256",
    goodId: 7,
    quantity: 14,
    locationId: 1,
    responsible: "Петров А.А.",
    status: "completed",
    notes: "Поставка мониторов"
  },
  {
    id: 46,
    type: "outcome",
    date: "2025-11-30",
    document: "РН-005700",
    goodId: 7,
    quantity: 6,
    locationId: 1,
    responsible: "Кузнецова М.С.",
    status: "completed",
    notes: "Продажа мониторов"
  },
  {
    id: 47,
    type: "income",
    date: "2025-12-12",
    document: "НК-001257",
    goodId: 8,
    quantity: 17,
    locationId: 2,
    responsible: "Васильев А.Д.",
    status: "completed",
    notes: "Закупка принтеров"
  },
  {
    id: 48,
    type: "outcome",
    date: "2025-12-26",
    document: "РН-005701",
    goodId: 8,
    quantity: 7,
    locationId: 2,
    responsible: "Сидоров В.В.",
    status: "pending",
    notes: "Ожидаемая продажа принтеров"
  }
];

export const initialEmployees: Employee[] = [
  {
    id: 1,
    name: "Иванов Иван Иванович",
    position: "Менеджер склада",
    department: "Логистика",
    phone: "+7 (495) 123-45-67",
    email: "ivanov@company.com",
    hireDate: "2023-01-15",
    status: "active"
  },
  {
    id: 2,
    name: "Петров Петр Петрович",
    position: "Кладовщик",
    department: "Логистика",
    phone: "+7 (495) 123-45-68",
    email: "petrov@company.com",
    hireDate: "2023-03-20",
    status: "active"
  },
  {
    id: 3,
    name: "Сидорова Анна Викторовна",
    position: "Бухгалтер",
    department: "Финансы",
    phone: "+7 (495) 123-45-69",
    email: "sidorova@company.com",
    hireDate: "2022-11-10",
    status: "active"
  },
  {
    id: 4,
    name: "Кузнецова Мария Сергеевна",
    position: "Менеджер по продажам",
    department: "Продажи",
    phone: "+7 (495) 123-45-70",
    email: "kuznetsova@company.com",
    hireDate: "2023-05-12",
    status: "active"
  },
  {
    id: 5,
    name: "Васильев Алексей Дмитриевич",
    position: "Специалист по закупкам",
    department: "Закупки",
    phone: "+7 (495) 123-45-71",
    email: "vasilyev@company.com",
    hireDate: "2023-07-08",
    status: "active"
  },
  {
    id: 6,
    name: "Морозова Ольга Андреевна",
    position: "Администратор",
    department: "Администрация",
    phone: "+7 (495) 123-45-72",
    email: "morozova@company.com",
    hireDate: "2022-09-15",
    status: "active"
  },
  {
    id: 7,
    name: "Новиков Дмитрий Сергеевич",
    position: "Водитель",
    department: "Логистика",
    phone: "+7 (495) 123-45-73",
    email: "novikov@company.com",
    hireDate: "2023-11-20",
    status: "active"
  },
  {
    id: 8,
    name: "Федорова Екатерина Михайловна",
    position: "Специалист по качеству",
    department: "Контроль качества",
    phone: "+7 (495) 123-45-74",
    email: "fedorova@company.com",
    hireDate: "2023-02-28",
    status: "inactive"
  }
];

export const initialClients: Client[] = [
  {
    id: 1,
    name: "ООО Рога и Копыта",
    company: "ООО Рога и Копыта",
    phone: "+7 (495) 111-22-33",
    email: "info@roga-kopyta.ru",
    address: "г. Москва, ул. Ленина, д. 10",
    contactPerson: "Василий Пупкин",
    status: "active"
  },
  {
    id: 2,
    name: "ИП Сидоров",
    company: "ИП Сидоров",
    phone: "+7 (495) 222-33-44",
    email: "sidorov@mail.ru",
    address: "г. Москва, ул. Пушкина, д. 5",
    contactPerson: "Сидоров Сергей",
    status: "active"
  },
  {
    id: 3,
    name: "ЗАО ТехноСервис",
    company: "ЗАО ТехноСервис",
    phone: "+7 (495) 333-44-55",
    email: "sales@technoservice.ru",
    address: "г. Москва, ул. Тверская, д. 25",
    contactPerson: "Анна Козлова",
    status: "active"
  },
  {
    id: 4,
    name: "ООО ГлобалТрейд",
    company: "ООО ГлобалТрейд",
    phone: "+7 (495) 444-55-66",
    email: "info@globaltrade.ru",
    address: "г. Москва, ул. Арбат, д. 15",
    contactPerson: "Михаил Сергеев",
    status: "active"
  },
  {
    id: 5,
    name: "ИП Петрова",
    company: "ИП Петрова",
    phone: "+7 (495) 555-66-77",
    email: "petrova@yandex.ru",
    address: "г. Москва, ул. Садовая, д. 8",
    contactPerson: "Елена Петрова",
    status: "active"
  },
  {
    id: 6,
    name: "АО Инновации",
    company: "АО Инновации",
    phone: "+7 (495) 666-77-88",
    email: "contact@innovations.ru",
    address: "г. Москва, ул. Новослободская, д. 12",
    contactPerson: "Дмитрий Волков",
    status: "inactive"
  },
  {
    id: 7,
    name: "ООО Строительные Материалы",
    company: "ООО Строительные Материалы",
    phone: "+7 (495) 777-88-99",
    email: "office@stroy-mat.ru",
    address: "г. Москва, ул. Ленинградский пр-т, д. 45",
    contactPerson: "Ольга Смирнова",
    status: "active"
  }
];

export const initialSuppliers: Supplier[] = [
  {
    id: 1,
    name: "ООО ТехноПоставка",
    company: "ООО ТехноПоставка",
    phone: "+7 (495) 333-44-55",
    email: "sales@technopostavka.ru",
    address: "г. Москва, ул. Тверская, д. 15",
    contactPerson: "Алексей Техников",
    status: "active"
  },
  {
    id: 2,
    name: "ИП Комплектующие",
    company: "ИП Комплектующие",
    phone: "+7 (495) 444-55-66",
    email: "info@komplektuushie.ru",
    address: "г. Москва, ул. Арбат, д. 20",
    contactPerson: "Мария Комплектова",
    status: "active"
  },
  {
    id: 3,
    name: "ООО БумагаТрейд",
    company: "ООО БумагаТрейд",
    phone: "+7 (495) 555-66-77",
    email: "paper@bumagatrade.ru",
    address: "г. Москва, ул. Садовая, д. 25",
    contactPerson: "Олег Бумагин",
    status: "active"
  },
  {
    id: 4,
    name: "ИП Оргтехника",
    company: "ИП Оргтехника",
    phone: "+7 (495) 666-77-88",
    email: "orgtech@mail.ru",
    address: "г. Москва, ул. Новослободская, д. 30",
    contactPerson: "Техник Орг",
    status: "active"
  },
  {
    id: 5,
    name: "ЗАО Офисная Мебель",
    company: "ЗАО Офисная Мебель",
    phone: "+7 (495) 777-88-99",
    email: "sales@office-furniture.ru",
    address: "г. Москва, ул. Ленинградский пр-т, д. 50",
    contactPerson: "Иван Мебельщиков",
    status: "active"
  },
  {
    id: 6,
    name: "ООО Хозтовары Оптом",
    company: "ООО Хозтовары Оптом",
    phone: "+7 (495) 888-99-00",
    email: "wholesale@hozopt.ru",
    address: "г. Москва, ул. Волгоградский пр-т, д. 35",
    contactPerson: "Светлана Хозина",
    status: "active"
  },
  {
    id: 7,
    name: "ИП Электроника Плюс",
    company: "ИП Электроника Плюс",
    phone: "+7 (495) 999-00-11",
    email: "electroplus@gmail.com",
    address: "г. Москва, ул. Маросейка, д. 7",
    contactPerson: "Андрей Электриков",
    status: "active"
  },
  {
    id: 8,
    name: "АО Строительные Материалы",
    company: "АО Строительные Материалы",
    phone: "+7 (495) 111-00-22",
    email: "info@stroy-mat-ao.ru",
    address: "г. Москва, ул. Бутырская, д. 18",
    contactPerson: "Владимир Строев",
    status: "inactive"
  }
];

export const initialOrders: Order[] = [
  {
    id: 1,
    type: "purchase",
    supplierId: 1,
    employeeId: 1,
    date: formatDate(new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)),
    status: "completed",
    totalAmount: 150000,
    items: [
      { id: 1, goodId: 1, quantity: 20, price: 75000, total: 150000 }
    ],
    notes: "Закупка ноутбуков"
  },
  {
    id: 2,
    type: "sale",
    clientId: 1,
    employeeId: 2,
    date: formatDate(new Date(Date.now() - 24 * 60 * 60 * 1000)),
    status: "completed",
    totalAmount: 37500,
    items: [
      { id: 2, goodId: 1, quantity: 5, price: 75000, total: 37500 }
    ],
    notes: "Продажа ноутбуков"
  },
  {
    id: 3,
    type: "purchase",
    supplierId: 2,
    employeeId: 1,
    date: formatDate(new Date()),
    status: "processing",
    totalAmount: 75000,
    items: [
      { id: 3, goodId: 2, quantity: 50, price: 1500, total: 75000 }
    ],
    notes: "Закупка мышей"
  },
  {
    id: 4,
    type: "sale",
    clientId: 2,
    employeeId: 4,
    date: formatDate(new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)),
    status: "completed",
    totalAmount: 22500,
    items: [
      { id: 4, goodId: 2, quantity: 15, price: 1500, total: 22500 }
    ],
    notes: "Продажа компьютерных мышей"
  },
  {
    id: 5,
    type: "purchase",
    supplierId: 3,
    employeeId: 5,
    date: formatDate(new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)),
    status: "completed",
    totalAmount: 17500,
    items: [
      { id: 5, goodId: 4, quantity: 25, price: 350, total: 8750 },
      { id: 6, goodId: 5, quantity: 10, price: 2800, total: 28000 }
    ],
    notes: "Закупка офисных расходников"
  },
  {
    id: 6,
    type: "sale",
    clientId: 3,
    employeeId: 4,
    date: formatDate(new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)),
    status: "processing",
    totalAmount: 62500,
    items: [
      { id: 7, goodId: 3, quantity: 5, price: 4500, total: 22500 },
      { id: 8, goodId: 6, quantity: 1, price: 8500, total: 8500 },
      { id: 9, goodId: 7, quantity: 2, price: 12500, total: 25000 }
    ],
    notes: "Продажа офисной техники"
  },
  {
    id: 7,
    type: "purchase",
    supplierId: 4,
    employeeId: 5,
    date: formatDate(new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)),
    status: "completed",
    totalAmount: 19000,
    items: [
      { id: 10, goodId: 8, quantity: 2, price: 9500, total: 19000 }
    ],
    notes: "Закупка лазерных принтеров"
  },
  {
    id: 8,
    type: "sale",
    clientId: 4,
    employeeId: 2,
    date: formatDate(new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)),
    status: "pending",
    totalAmount: 35000,
    items: [
      { id: 11, goodId: 4, quantity: 100, price: 350, total: 35000 }
    ],
    notes: "Крупная продажа офисной бумаги"
  },
  {
    id: 9,
    type: "purchase",
    supplierId: 1,
    employeeId: 1,
    date: formatDate(new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)),
    status: "pending",
    totalAmount: 225000,
    items: [
      { id: 12, goodId: 1, quantity: 30, price: 75000, total: 225000 }
    ],
    notes: "Планируемая закупка ноутбуков"
  },
  {
    id: 10,
    type: "sale",
    clientId: 5,
    employeeId: 4,
    date: formatDate(new Date(Date.now() - 4 * 24 * 60 * 60 * 1000)),
    status: "cancelled",
    totalAmount: 12500,
    items: [
      { id: 13, goodId: 5, quantity: 5, price: 2800, total: 14000 }
    ],
    notes: "Отмененная продажа картриджей"
  }
];

export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function loadFromLocalStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

export function saveToLocalStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
}

export function initializeData(): {
  goods: Good[],
  locations: Location[],
  operations: Operation[],
  employees: Employee[],
  clients: Client[],
  suppliers: Supplier[],
  orders: Order[]
} {
  
  
  localStorage.removeItem('warehouse-employees');
  localStorage.removeItem('warehouse-clients');
  localStorage.removeItem('warehouse-suppliers');
  localStorage.removeItem('warehouse-orders');
  localStorage.removeItem('warehouse-operations');
  localStorage.removeItem('warehouse-goods');
  localStorage.removeItem('warehouse-locations');

  const goods = loadFromLocalStorage('warehouse-goods', initialGoods);
  const locations = loadFromLocalStorage('warehouse-locations', initialLocations);
  const operations = loadFromLocalStorage('warehouse-operations', initialOperations);
  const employees = loadFromLocalStorage('warehouse-employees', initialEmployees);
  const clients = loadFromLocalStorage('warehouse-clients', initialClients);
  const suppliers = loadFromLocalStorage('warehouse-suppliers', initialSuppliers);
  const orders = loadFromLocalStorage('warehouse-orders', initialOrders);

  
  if (!localStorage.getItem('warehouse-goods')) {
    saveToLocalStorage('warehouse-goods', goods);
  }
  if (!localStorage.getItem('warehouse-locations')) {
    saveToLocalStorage('warehouse-locations', locations);
  }
  if (!localStorage.getItem('warehouse-operations')) {
    saveToLocalStorage('warehouse-operations', operations);
  }
  if (!localStorage.getItem('warehouse-employees')) {
    saveToLocalStorage('warehouse-employees', employees);
  }
  if (!localStorage.getItem('warehouse-clients')) {
    saveToLocalStorage('warehouse-clients', clients);
  }
  if (!localStorage.getItem('warehouse-suppliers')) {
    saveToLocalStorage('warehouse-suppliers', suppliers);
  }
  if (!localStorage.getItem('warehouse-orders')) {
    saveToLocalStorage('warehouse-orders', orders);
  }

  return { goods, locations, operations, employees, clients, suppliers, orders };
}