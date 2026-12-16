import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs.jsx';

export default function AboutPage() {
  return (
    <main id="main" className="shop-shell shop-section about-page" tabIndex={-1}>
      <Breadcrumbs page="about" />
      <h1 className="about-page__title">О нас</h1>
      <p className="about-page__intro">FRAME — интернет-магазин механических клавиатур. Мы собрали модели разных форматов, от компактных со стрелками до полноразмерных с цифровым блоком.</p>

      <section className="about-section">
        <h2 className="shop-section__title">Сценарии выбора</h2>
        <div className="about-scenarios">
          <article className="about-scenario">
            <h3>Мало места на столе</h3>
            <p>Формат 65% сохраняет стрелки и оставляет больше места для мыши. Функциональные клавиши доступны через Fn.</p>
            <a href="./product.html?id=keychron-v2-max">Keychron V2 Max</a>
          </article>
          <article className="about-scenario">
            <h3>Часто работаю с цифрами</h3>
            <p>Формат 96% сохраняет цифровой блок в более узком корпусе. Это удобно, если часто заполняете таблицы или вводите много чисел.</p>
            <a href="./product.html?id=epomaker-aula-f99">AULA F99</a>
          </article>
          <article className="about-scenario">
            <h3>Переключаюсь между устройствами</h3>
            <p>Для работы с ноутбуком и планшетом подойдёт Bluetooth с запоминанием нескольких устройств. Проверьте, как между ними переключаться.</p>
            <a href="./product.html?id=keychron-k2-v2">Keychron K2 V2 Hot-swap</a>
          </article>
        </div>
      </section>

      <section className="about-section">
        <h2 className="shop-section__title">Что проверить перед покупкой</h2>
        <dl className="about-checklist">
          <div>
            <dt>Расположение клавиш</dt>
            <dd>Посмотрите на фото, где находятся стрелки, Delete и функциональный ряд. У клавиатур одного формата раскладка может различаться.</dd>
          </div>
          <div>
            <dt>Способ подключения</dt>
            <dd>Для USB-C понадобится кабель, для 2,4 ГГц — свободный порт под приёмник. Если планируете работать по Bluetooth, проверьте поддержку на своих устройствах.</dd>
          </div>
          <div>
            <dt>Смена переключателей</dt>
            <dd>Hot-swap позволяет менять переключатели без пайки. Перед покупкой сменного комплекта проверьте совместимость с конкретной моделью.</dd>
          </div>
        </dl>
      </section>

      <section className="about-section">
        <h2 className="shop-section__title">Как сравнить модели</h2>
        <ol className="about-checklist frame-steps">
          <li>
            <h3>Сузьте выбор в каталоге</h3>
            <p>Укажите бюджет и способы подключения, которыми будете пользоваться. Если нужна модель для нескольких устройств, отдельно проверьте наличие Bluetooth.</p>
          </li>
          <li>
            <h3>Поставьте клавиатуры рядом</h3>
            <p>Отметьте «Сравнить» на двух или нескольких карточках. В таблице будут видны цена с учётом скидки, формат, подключения, наличие и поддержка Hot-swap.</p>
          </li>
          <li>
            <h3>Сохраните подходящие варианты</h3>
            <p>Нажмите звёздочку на карточке. Модели появятся во вкладке «Избранное» в личном кабинете, где к ним можно вернуться позже.</p>
          </li>
        </ol>
      </section>

      <section className="about-section">
        <h2 className="shop-section__title">После покупки</h2>
        <div className="about-scenarios">
          <article className="about-scenario">
            <h3>Первое подключение</h3>
            <p>Проверьте режим на корпусе и порядок подключения в инструкции к модели. При работе через приёмник поставьте его в свободный USB-порт.</p>
          </article>
          <article className="about-scenario">
            <h3>Настройка клавиш</h3>
            <p>Уточните, как включать нужную раскладку и функциональный слой. Если у модели есть фирменная программа, сначала сохраните привычную конфигурацию.</p>
          </article>
          <article className="about-scenario">
            <h3>Уход за клавиатурой</h3>
            <p>Перед чисткой выключите клавиатуру или отсоедините кабель. Для удаления пыли между клавишами подойдёт мягкая сухая кисть.</p>
          </article>
        </div>
      </section>

      <section className="about-section contact-card">
        <h2 className="shop-section__title">Подобрать клавиатуру под свои задачи</h2>
        <p>На главной можно собрать подборку по бюджету, способу подключения и наличию цифрового блока. Если нужна помощь с конкретной моделью, напишите нам.</p>
        <div className="frame-section-links">
          <a href="./index.html#keyboard-finder-title">Открыть подборщик</a>
          <a href="./contacts.html">Связаться с FRAME</a>
        </div>
      </section>
    </main>
  );
}
