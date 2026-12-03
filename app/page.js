// Все тексты страницы лежат здесь, в начале файла.
// Чтобы что-то поменять, правь строки ниже и сохраняй.

const about = [
  {
    title: "Учёба",
    text: "Astana IT University, Computer Science. Второй курс. Прошёл курсы по ООП, функциональному программированию, алгоритмам и структурам данных.",
  },
  {
    title: "Работа",
    text: "Python Developer в NeuroTech. Сделал модуль автоотчётов для Odoo, тестировал фронтенд сайта Цифрового президентского фонда Казахстана.",
  },
  {
    title: "О себе",
    text: "Увлекаюсь искусственным интеллектом и разработкой с AI-инструментами. В ноябре 2025 дошёл до четвертьфинала ICPC, международного соревнования по программированию.",
  },
];

const projects = [
  {
    meta: "Python, XML, Odoo. Рабочий проект",
    name: "auto_reports",
    text: "Модуль для Odoo: собирает данные компании и формирует отчёт. Открывается в Odoo или скачивается в PDF.",
  },
  {
    meta: "Java, Supabase. Учебный проект",
    name: "Online Learning Platform",
    text: "Многоуровневое Java-приложение по принципам SOLID. База данных Supabase через JDBC, паттерны Singleton и Factory.",
  },
  {
    meta: "C++, OpenGL. Учебный проект",
    name: "Endless runner",
    text: "3D-игра для курса компьютерной графики: рельеф по карте высот и препятствия на GPU-инстансинге. Командный проект, я сделал модуль препятствий.",
  },
  {
    meta: "Cloudflare Workers, Gemini API. Личный проект",
    name: "Calorie bot",
    text: "Telegram-бот для личного пользования: считает калории и БЖУ по фото еды через Gemini и ведёт дневник с итогами за день.",
  },
];

const stack = ["Python", "Java", "C++", "JavaScript", "HTML / CSS"];

const learn = ["Next.js + Vercel", "Firebase + Stripe", "Claude Code"];

export default function Home() {
  return (
    <div className="page">
      <div className="container">
        <header className="nav">
          <span className="logo">Данияр</span>
          <nav className="nav-links" aria-label="Разделы страницы">
            <a href="#about">Обо мне</a>
            <a href="#projects">Проекты</a>
            <a href="#learn">Цели</a>
            <a href="#contact" className="nav-accent">
              Контакты
            </a>
          </nav>
        </header>

        <section className="hero">
          <span className="badge">Открыт к стажировке</span>
          <h1>
            Строю продукты
            <br />
            вместе с&nbsp;<span className="accent">AI</span>.
          </h1>
          <p className="lead">
            Я Данияр, студент второго курса Astana IT University. Увлекаюсь AI и
            учусь делать с его помощью реальные продукты.
          </p>
          <div className="buttons">
            <a href="#projects" className="btn btn-primary">
              Смотреть проекты
            </a>
            <a href="#contact" className="btn btn-outline">
              Написать мне
            </a>
          </div>
        </section>

        <section id="about" className="cards" aria-label="Обо мне">
          {about.map((item) => (
            <article className="card" key={item.title}>
              <h2 className="card-title">{item.title}</h2>
              <p>{item.text}</p>
            </article>
          ))}
        </section>

        <section id="projects" className="projects">
          <h2 className="section-title">Проекты</h2>
          <div className="cards">
            {projects.map((p) => (
              <article className="card" key={p.name}>
                <span className="card-meta">{p.meta}</span>
                <h3 className="card-title">{p.name}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
          <div className="stack">
            <span className="stack-label">Стек:</span>
            {stack.map((s) => (
              <span className="chip" key={s}>
                {s}
              </span>
            ))}
          </div>
        </section>

        <section id="learn" className="learn">
          <h2>Чему хочу научиться</h2>
          <div className="learn-list">
            {learn.map((l) => (
              <span className="learn-chip" key={l}>
                {l}
              </span>
            ))}
          </div>
        </section>

        <footer id="contact" className="contact">
          <h2 className="section-title">
            Связаться со мной
          </h2>
          <div className="buttons">
            <a
              href="https://t.me/nneznnauu"
              className="btn btn-dark"
              target="_blank"
              rel="noopener noreferrer"
            >
              Telegram @nneznnauu
            </a>
            <a
              href="https://github.com/nneznauu"
              className="btn btn-outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/daniyar-azizayev/"
              className="btn btn-outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
