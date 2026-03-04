// Ждём полной загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    // ===== ЭЛЕМЕНТЫ =====
    const surpriseBtn = document.getElementById('surpriseBtn');
    const nameInput = document.getElementById('nameInput');
    const applyBtn = document.getElementById('applyBtn');
    const greetingText = document.getElementById('greetingText');
    const mainMessage = document.getElementById('mainMessage');
    const container = document.getElementById('container');
    
    // ===== МАССИВЫ ДЛЯ СЮРПРИЗОВ =====
    const compliments = [
        'Ты сегодня особенно прекрасна! ✨',
        'Улыбнись, этот день создан для тебя! 😊',
        'Ты — моё вдохновение! 🌸',
        'Самая удивительная женщина! 💫',
        'Пусть мечты сбываются! 🌟',
        'Ты лучше всех! 💖',
        'Счастья, здоровья, любви! 🥰'
    ];
    
    const flowers = ['🌸', '🌷', '🌺', '🌹', '🌼', '🌻', '💐', '🌸'];
    
    // ===== ОСНОВНЫЕ ФУНКЦИИ =====
    
    // 1. Функция создания конфетти
    function createConfetti() {
        const colors = ['#ffb6c1', '#ffd700', '#ff8aad', '#98fb98', '#87cefa', '#ffa07a', '#dda0dd'];
        
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.classList.add('confetti');
                
                // Случайные характеристики
                const size = Math.random() * 15 + 5;
                const color = colors[Math.floor(Math.random() * colors.length)];
                const left = Math.random() * 100;
                const animationDuration = Math.random() * 2 + 2;
                
                confetti.style.width = size + 'px';
                confetti.style.height = size + 'px';
                confetti.style.backgroundColor = color;
                confetti.style.left = left + '%';
                confetti.style.top = '-10px';
                confetti.style.animation = `fall ${animationDuration}s linear forwards`;
                confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
                
                document.body.appendChild(confetti);
                
                // Удаляем после анимации
                setTimeout(() => {
                    confetti.remove();
                }, animationDuration * 1000);
            }, i * 30); // Задержка для эффекта дождя
        }
    }
    
    // 2. Функция смены сообщения (сюрприз)
    function showSurprise() {
        // Меняем основной текст
        const randomCompliment = compliments[Math.floor(Math.random() * compliments.length)];
        mainMessage.textContent = randomCompliment;
        
        // Добавляем случайный цветок в заголовок
        const randomFlower = flowers[Math.floor(Math.random() * flowers.length)];
        title.innerHTML = `С 8 марта! ${randomFlower}`;
        
        // Запускаем конфетти
        createConfetti();
        
        // Маленькая анимация карточки
        const card = document.querySelector('.card');
        card.style.transform = 'scale(1.02)';
        setTimeout(() => {
            card.style.transform = 'scale(1)';
        }, 200);
        
        // Визуальный эффект на кнопке
        surpriseBtn.style.background = 'linear-gradient(135deg, #ffb3c6, #ff8aad)';
        setTimeout(() => {
            surpriseBtn.style.background = 'linear-gradient(135deg, #ff8aad, #ff6b8b)';
        }, 300);
    }
    
    // 3. Функция персонализации (подстановка имени)
    function personalizeCard() {
        let name = nameInput.value.trim();
        
        if (name === '') {
            // Если имя не ввели, используем ласковое обращение
            name = 'милая';
            nameInput.style.borderColor = '#ff6b8b';
            setTimeout(() => {
                nameInput.style.borderColor = '#ffb6c1';
            }, 500);
        }
        
        // Склоняем имя? Для простоты просто вставляем как есть
        // Но можно добавить окончания для женских имен
        let greeting = '';
        
        // Простая проверка на окончание для обращения
        if (name.toLowerCase().endsWith('а') || name.toLowerCase().endsWith('я')) {
            greeting = `Дорогая ${name},`;
        } else {
            greeting = `Дорогая ${name},`; // Оставляем "дорогая" для всех
        }
        
        greetingText.textContent = greeting;
        
        // Подтверждение
        applyBtn.textContent = '✅';
        setTimeout(() => {
            applyBtn.textContent = 'Применить';
        }, 1000);
    }
    
    // 4. Функция для создания падающих лепестков (альтернатива конфетти)
    function createPetals() {
        // Можно вызвать вместо конфетти для разнообразия
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const petal = document.createElement('div');
                petal.style.position = 'fixed';
                petal.style.width = '15px';
                petal.style.height = '15px';
                petal.style.background = '#ffb3c6';
                petal.style.borderRadius = '70% 30% 60% 40% / 40% 60% 30% 70%';
                petal.style.left = Math.random() * 100 + '%';
                petal.style.top = '-20px';
                petal.style.zIndex = '999';
                petal.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
                petal.style.opacity = '0.7';
                petal.style.transform = `rotate(${Math.random() * 360}deg)`;
                document.body.appendChild(petal);
                
                setTimeout(() => petal.remove(), 5000);
            }, i * 100);
        }
    }
    
    // ===== ОБРАБОТЧИКИ СОБЫТИЙ =====
    
    // Кнопка "Сюрприз"
    surpriseBtn.addEventListener('click', showSurprise);
    
    // Кнопка "Применить" для имени
    applyBtn.addEventListener('click', personalizeCard);
    
    // Enter в поле ввода имени
    nameInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            personalizeCard();
        }
    });
    
    // ===== ДОПОЛНИТЕЛЬНЫЙ ИНТЕРАКТИВ =====
    
    // Приветственная анимация при загрузке
    const title = document.getElementById('title');
    title.style.opacity = '0';
    title.style.transform = 'translateY(-20px)';
    
    setTimeout(() => {
        title.style.transition = 'all 1s ease';
        title.style.opacity = '1';
        title.style.transform = 'translateY(0)';
    }, 100);
    
    // Добавляем эффект появления для сообщения
    const messageBlock = document.querySelector('.message');
    messageBlock.style.opacity = '0';
    messageBlock.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        messageBlock.style.transition = 'all 1s ease 0.3s';
        messageBlock.style.opacity = '1';
        messageBlock.style.transform = 'scale(1)';
    }, 100);
    
    // Небольшой сюрприз при клике на цветы (для внимательных)
    const flowersBg = document.querySelectorAll('.flower');
    flowersBg.forEach(flower => {
        flower.addEventListener('click', function(e) {
            // Создаем маленькую вспышку
            const x = e.clientX;
            const y = e.clientY;
            
            const spark = document.createElement('div');
            spark.style.position = 'fixed';
            spark.style.left = x + 'px';
            spark.style.top = y + 'px';
            spark.style.width = '20px';
            spark.style.height = '20px';
            spark.style.background = 'radial-gradient(circle, #ffd700, transparent)';
            spark.style.borderRadius = '50%';
            spark.style.transform = 'translate(-50%, -50%)';
            spark.style.pointerEvents = 'none';
            spark.style.zIndex = '1001';
            spark.style.animation = 'fall 1s forwards';
            
            document.body.appendChild(spark);
            setTimeout(() => spark.remove(), 1000);
        });
    });
    
    // Обработка ориентации экрана (для мобильных)
    window.addEventListener('orientationchange', function() {
        // Просто перестраховка, чтобы ничего не сломалось
        setTimeout(() => {
            window.scrollTo(0, 0);
        }, 100);
    });
});