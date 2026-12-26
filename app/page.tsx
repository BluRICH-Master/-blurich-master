'use client'

import { useState } from 'react'

export default function Home() {
  const [openSticker, setOpenSticker] = useState<number | null>(null)

  const openModal = (index: number) => {
    setOpenSticker(index)
  }

  const closeModal = () => {
    setOpenSticker(null)
  }

  const stickers = [
    {
      title: 'Склад',
      name: 'Ольга',
      role: 'Цех полуфабрикатов',
      city: 'Елабуга',
      image: '/avatars/olga.png',
      text: 'Было: то муки нет, то упаковка залеживается. Закупала на глаз — деньги уходили в морозилку. Стало: добавила товары в МастерБазу. Система сама показывает, что кончается. Перестала замораживать деньги в лишних запасах.',
      screenshot: '/screenshots/sklad.png'
    },
    {
      title: 'Мастера',
      name: 'Андрей',
      role: 'Ремонт бытовой техники',
      city: 'Астрахань',
      image: '/avatars/andrey.png',
      text: 'Было: платил оклад, не видно кто халтурит, а кто пашет. Выработка на глаз. Стало: завёл заявки в систему, вижу кто сколько закрыл за день. Перевел на сдельную — выработка мастера выросла в два раза.',
      screenshot: '/screenshots/masters.png'
    },
    {
      title: 'Прибыль',
      name: 'Сергей',
      role: 'Автосервис на 3 подъемника',
      city: 'Краснодар',
      image: '/avatars/sergey.png',
      text: 'Было: заказов много, а в кассе ноль. Деньги уходили в воздух, не понятно куда. Стало: внес все расходы и списания в МастерБазу. Вылезло, что на одной услуге работали в минус. Убрали её — пошла прибыль.',
      screenshot: '/screenshots/profit.png'
    },
    {
      title: 'Клиенты',
      name: 'Елена',
      role: 'Студия ремонта одежды',
      city: 'Тверь',
      image: '/avatars/elena.png',
      text: 'Было: не помню на каком этапе вещь, приходится бегать в цех. Клиенты звонят, спрашивают "готово?", я не знаю. Стало: завела статусы, вижу с телефона, что пальто на примерке. Нервы целы, клиенты довольны.',
      screenshot: '/screenshots/clients.png'
    }
  ]

  return (
    <div className="h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 p-6 flex flex-col overflow-hidden">
      
      {/* Логотип + Войти */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140" className="w-10 h-10">
            <polygon points="70,15 117.6,42.5 117.6,97.5 70,125 22.4,97.5 22.4,42.5" fill="white"/>
            <polygon points="70,15 117.6,42.5 117.6,97.5 70,125 22.4,97.5 22.4,42.5" fill="none" stroke="#F97316" strokeWidth="12" strokeLinejoin="round"/>
            <path d="M47 72 L64 89 L95 50" fill="none" stroke="#16A34A" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <h1 className="text-3xl font-bold text-white">MasterBase</h1>
        </div>
        <a
          href="/login"
          className="px-5 py-2 border-2 border-blue-300 text-blue-100 rounded-lg hover:bg-blue-500/30 hover:border-white hover:text-white transition-all"
        >
          Войти
        </a>
      </div>

      {/* Основной контент */}
      <div className="flex-1 grid grid-cols-12 gap-6 items-center">
        
        {/* Левая колонка: стикеры 1-2 */}
        <div className="col-span-3 space-y-4">
          {stickers.slice(0, 2).map((sticker, index) => (
            <div
              key={index}
              className="bg-yellow-50 rounded-lg p-4 shadow-lg cursor-pointer hover:shadow-xl transition-all w-48 flex flex-col items-center"
              onClick={() => openModal(index)}
            >
              <img 
                src={sticker.image} 
                alt={sticker.name}
                className="w-16 h-16 rounded-full object-cover mb-2"
              />
              <div className="text-center mb-2">
                <h3 className="font-bold text-gray-800 text-sm">{sticker.name}</h3>
                <p className="text-xs text-gray-600">{sticker.role}</p>
                <p className="text-xs text-gray-500">{sticker.city}</p>
              </div>
              <div className="text-xl text-gray-500 font-light">›</div>
            </div>
          ))}
        </div>

        {/* Центральная колонка: основной текст */}
        <div className="col-span-6 text-center space-y-5">
          
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">
              Заказов больше — контроля меньше?
            </h2>
            <h2 className="text-3xl font-bold text-white mb-2">
              На складе хаос и неразбериха?
            </h2>
            <h2 className="text-3xl font-bold text-white mb-3">
              Месяц отработал — денег не увидел?
            </h2>
            <p className="text-xl text-blue-100 italic">Знакомо?</p>
          </div>

          <div>
            <p className="text-2xl font-bold text-white mb-2">
              Процесс — Ресурсы — Результат
            </p>
            <p className="text-lg text-blue-100">
              С МастерБазой всё под твоим контролем!
            </p>
          </div>

          <div>
            <p className="text-base text-blue-100 mb-2">
              2000 мастеров уже ведут бизнес в системе.
            </p>
            <p className="text-xl font-bold text-white">
              Управляй — Контролируй — Зарабатывай.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <p className="text-base text-blue-100 mb-1">
              0 рублей — пока тестируешь.
            </p>
            <p className="text-base text-blue-100">
              60 рублей в день — когда дело пойдёт стабильно.
            </p>
          </div>

          <div>
            <p className="text-base text-white mb-1">
              МастерБаза простая как три копейки.
            </p>
            <p className="text-base text-white mb-1">
              Добавь товар — услугу — заказчика.
            </p>
            <p className="text-lg font-bold text-white">
              Работай. Получай прибыль.
            </p>
          </div>

          <a
            href="/register"
            className="inline-block bg-green-600 text-white px-10 py-3 rounded-lg text-lg font-bold hover:bg-green-700 transition-colors"
          >
            Взять под контроль
          </a>

        </div>

        {/* Правая колонка: стикеры 3-4 */}
        <div className="col-span-3 space-y-4">
          {stickers.slice(2, 4).map((sticker, index) => (
            <div
              key={index + 2}
              className="bg-yellow-50 rounded-lg p-4 shadow-lg cursor-pointer hover:shadow-xl transition-all w-48 flex flex-col items-center"
              onClick={() => openModal(index + 2)}
            >
              <img 
                src={sticker.image} 
                alt={sticker.name}
                className="w-16 h-16 rounded-full object-cover mb-2"
              />
              <div className="text-center mb-2">
                <h3 className="font-bold text-gray-800 text-sm">{sticker.name}</h3>
                <p className="text-xs text-gray-600">{sticker.role}</p>
                <p className="text-xs text-gray-500">{sticker.city}</p>
              </div>
              <div className="text-xl text-gray-500 font-light">›</div>
            </div>
          ))}
        </div>

      </div>

      {/* Футер */}
      <footer className="text-center text-blue-200 text-xs mt-4">
        © 2026 MasterBase. Все права защищены.
      </footer>

      {/* МОДАЛЬНОЕ ОКНО */}
      {openSticker !== null && (
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-8"
          onClick={closeModal}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Кнопка закрытия */}
            <div className="flex justify-end p-4">
              <button
                onClick={closeModal}
                className="text-gray-500 hover:text-gray-800 text-3xl font-light leading-none"
              >
                ×
              </button>
            </div>

            {/* Содержимое модального окна */}
            <div className="px-8 pb-8">
              
              {/* Фото мастера + имя */}
              <div className="flex items-center gap-6 mb-6">
                <img 
                  src={stickers[openSticker].image} 
                  alt={stickers[openSticker].name}
                  className="w-32 h-32 rounded-full object-cover shadow-lg"
                />
                <div>
                  <h2 className="text-3xl font-bold text-gray-800">
                    {stickers[openSticker].name}
                  </h2>
                  <p className="text-lg text-gray-600">
                    {stickers[openSticker].role}
                  </p>
                  <p className="text-base text-gray-500">
                    {stickers[openSticker].city}
                  </p>
                </div>
              </div>

              {/* Текст отзыва */}
              <div className="mb-8">
                <p className="text-xl text-gray-700 leading-relaxed">
                  {stickers[openSticker].text}
                </p>
              </div>

              {/* Скриншот системы */}
              <div>
                <p className="text-sm text-gray-500 mb-3 uppercase tracking-wide">
                  Так это выглядит в системе:
                </p>
                <img 
                  src={stickers[openSticker].screenshot} 
                  alt="Скриншот системы"
                  className="w-full rounded-lg border-2 border-gray-200 shadow-md"
                />
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  )
}