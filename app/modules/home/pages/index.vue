<template>
    <div class="home">
        <div class="home__content container w-full flex flex-col gap-[20px]">
            <h2 class="home__content-title font-bold text-[32px]">
                Добро пожаловать, Айбек!
            </h2>
            <div class="home__content-infos flex items-center gap-[15px]">
                <div class="home__content-info flex flex-col gap-[10px] text-center w-1/3 card py-[25px] rounded-lg border-gray-300"> 
                    <h3 class="home__content-infoTitle text-[32px] font-bold text-[#ff7a59]">
                        450
                    </h3>
                    <p class="home__content-infoText text-[#64748b]">
                        Всего баллов
                    </p>
                </div>
                <div class="home__content-info flex flex-col gap-[10px] text-center w-1/3 card py-[25px] rounded-lg border-gray-300">
                    <h3 class="home__content-infoTitle text-[32px] font-bold text-[#ff7a59]">
                        3/12
                    </h3>
                    <p class="home__content-infoText text-[#64748b]">
                        Пройдено уроков
                    </p>
                </div>
                <div class="home__content-info flex flex-col gap-[10px] text-center w-1/3 card py-[25px] rounded-lg border-gray-300">
                    <h3 class="home__content-infoTitle text-[32px] font-bold text-[#ff7a59]">
                        91.7
                    </h3>
                    <p class="home__content-infoText text-[#64748b]">
                        Средняя оценка
                    </p>
                </div>
            </div>
            <div class="home__content-mainInfo flex gap-[20px] flex-wrap">                                                              
                <div class="home__content-progress w-[49%] card py-[25px] px-[15px] rounded-lg flex flex-col gap-[10px]">
                    <h3 class="home__content-progressTitle text-[22px] font-[600]">
                        Прогресс по курсу
                    </h3>
                    <div class="progress__content-bar w-full bg-gray-200 rounded-full h-[10px]">
                        <div class="h-[10px] rounded-full"
                        :style="{ width: 25 + '%', backgroundColor: '#ff7a59' }"
                        ></div>
                    </div>
                    <p class="home__content-progressText text-[#64748b]">
                        25% завершено
                    </p>
                </div>
                <div class="home__content-help shadow-sm hover:shadow-lg transition-shadow duration-300 bg-[linear-gradient(135deg,#ff7a59,#ff9a7b)] p-4 rounded-lg w-[49%] p-[25px] bg-[#ff7a59] rounded-lg text-white">
                    <p class="home__content-helpText text-[18px] mb-[15px]">
                        <i>"Образование — это самое мощное оружие, которое вы можете использовать, чтобы изменить мир."</i>
                    </p>
                    <h3 class="home__content-helpAvtor text-[18px] font-bold">
                        — Нельсон Мандела
                    </h3>
                </div>
                <div class="home__content-tasks card h-[350px] w-[49%]">
                    <h3 class="home__content-taskTitle text-[20px] font-[600] mb-[15px]">
                        Сегодняшние задачи
                    </h3>
                    <div class="home__content-task p-[12px] bg-[#f8fafc] rounded-lg">
                        <h4 class="home__content-subTitle font-[700] mb-[10px]">
                            HTML структура сайта
                        </h4>
                        <p class="home__content-taskDate">
                            Дедлайн: 12 октября 2025 г.
                        </p>
                    </div>
                </div>
                <div class="home__content-messages card h-[350px] w-[49%]">
                    <h3 class="home__content-messageTitle text-[20px] font-[600] mb-[15px]">
                        Уведомления
                    </h3>
                    <div class="home__content-message p-[16px] rounded-lg border-l-4 border-[#ff7a59] mb-[10px]">
                        <h4 class="home__content-messageSubTitle font-[600]">
                            Новое задание!
                        </h4>
                        <p class="home__content-messageText mb-[5px] mt-[10px]">
                            Доступно задание "JavaScript калькулятор"
                        </p>
                        <p class="home__content-messageTime text-[#64748b]">
                            2 часа назад
                        </p>
                    </div>
                    <div class="home__content-message p-[16px] rounded-lg border-l-4 border-[#ff7a59]">
                        <h4 class="home__content-messageSubTitle font-[600]">
                            Акция!
                        </h4>
                        <p class="home__content-messageText mb-[5px] mt-[10px]">
                            Скидка 20% на все товары в магазине до конца недели
                        </p>
                        <p class="home__content-messageTime text-[#64748b]">
                            1 день назад
                        </p>
                    </div>
                </div>
            </div>
            <div class="home__content-challenge card">
                <h2 class="home__content-challengeTitle font-[600] text-[22px]">
                    Мини-челлендж дня
                </h2>
                <p class="home__content-challengeText mb-[15px] mt-[20px]">
                    Напишите функцию на JavaScript, которая проверяет, является ли строка палиндромом.
                </p>
                <button class="home__content-start bg-[#ff7a59] py-[10px] px-[22px] rounded-lg text-white font-bold">
                    Принять вызов
                </button>
            </div>
        </div>
    </div>
</template>