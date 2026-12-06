export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 flex flex-col items-center py-12 px-8">
      <div className="max-w-4xl w-full">
        {/* Заголовок */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-white mb-3">
            <div className="flex items-center justify-center gap-4"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140" className="w-16 h-16"><polygon points="70,15 117.6,42.5 117.6,97.5 70,125 22.4,97.5 22.4,42.5" fill="white"/><polygon points="70,15 117.6,42.5 117.6,97.5 70,125 22.4,97.5 22.4,42.5" fill="none" stroke="#F97316" stroke-width="12" stroke-linejoin="round"/><path d="M47 72 L64 89 L95 50" fill="none" stroke="#16A34A" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></svg><span>MasterBase</span></div>
          </h1>
          <p className="text-xl text-blue-100">
            Система для контроля и управления бизнесом в сфере услуг.<br />
            Создана предпринимателем для предпринимателей!
          </p>
        </div>

        {/* Блоки с иконками */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {/* Блок 1 */}
          <div className="flex items-start gap-4 bg-white/10 backdrop-blur-sm rounded-xl p-5">
            <div className="w-14 h-14 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-blue-100 text-base">Автоматическое распределение и контроль выполнения работ</p>
          </div>

          {/* Блок 2 */}
          <div className="flex items-start gap-4 bg-white/10 backdrop-blur-sm rounded-xl p-5">
            <div className="w-14 h-14 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <p className="text-blue-100 text-base">Учет квалификации, загрузки и эффективности специалистов</p>
          </div>

          {/* Блок 3 */}
          <div className="flex items-start gap-4 bg-white/10 backdrop-blur-sm rounded-xl p-5">
            <div className="w-14 h-14 bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m2 16 6 6" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 4a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
              </svg>
            </div>
            <p className="text-blue-100 text-base">Детальная статистика покажет где вы теряете деньги</p>
          </div>

          {/* Блок 4 */}
          <div className="flex items-start gap-4 bg-white/10 backdrop-blur-sm rounded-xl p-5">
            <div className="w-14 h-14 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m11 17 2 2a1 1 0 1 0 3-3" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m21 3 1 11h-2" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h8" />
              </svg>
            </div>
            <div className="text-blue-100 text-base">
              <div>Подойдёт</div>
              <div>Мастерам-одиночкам</div>
              <div>и Компаниям со штатом 20+</div>
            </div>
          </div>

          {/* Блок 5 */}
          <div className="flex items-start gap-4 bg-white/10 backdrop-blur-sm rounded-xl p-5">
            <div className="w-14 h-14 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <p className="text-blue-100 text-base">Работает стабильно и без сбоев каждый день</p>
          </div>

          {/* Блок 6 */}
          <div className="flex items-start gap-4 bg-white/10 backdrop-blur-sm rounded-xl p-5">
            <div className="w-14 h-14 bg-yellow-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="text-blue-100 text-base">
              <div>Регистрируйся!</div>
              <div>Тестируй!</div>
              <div>Применяй!</div>
            </div>
          </div>
        </div>

        {/* Кнопки */}
        <div className="flex gap-6 justify-center mb-10">
          <a
            href="/register"
            className="bg-green-600 text-white px-10 py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors"
          >
            Зарегистрироваться
          </a>
          <a
            href="/login"
            className="bg-blue-600 text-white px-10 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Войти
          </a>
        </div>

        {/* Копирайт */}
        <div className="text-center text-blue-200 text-sm">
          © 2026 MasterBase. Все права защищены.
        </div>
      </div>
    </div>
  )
}