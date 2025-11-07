$(document).ready(function() {
    let currentNumber = 1;
    let timer;
    let timeLeft = 60;
    let gameStarted = false;
    let attempts = [];
    let currentAttempt = {
        startTime: 0,
        errors: 0
    };

    // Элементы DOM
    const $mainPage = $('#main-page');
    const $gamePage = $('#game-page');
    const $gameField = $('#game-field');
    const $time = $('#time');
    const $message = $('#message');
    const $statsBody = $('#stats-body');

    // Генерация случайного цвета
    function getRandomColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    // Создание игрового поля
    function createGameField() {
        $gameField.empty();
        const numbers = Array.from({length: 20}, (_, i) => i + 1);
        
        // Перемешиваем цифры
        for (let i = numbers.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
        }

        // Создаем элементы цифр
        numbers.forEach(number => {
            const $number = $('<div>')
                .addClass('number')
                .addClass(`size-${Math.floor(Math.random() * 5) + 1}`)
                .text(number)
                .css('background-color', getRandomColor())
                .data('number', number)
                .click(function() {
                    if (!gameStarted) return;
                    handleNumberClick($(this));
                });
            $gameField.append($number);
        });
    }

    // Обработка клика по цифре
    function handleNumberClick($element) {
        const number = $element.data('number');
        
        if (number === currentNumber) {
            // Правильная цифра
            $element.addClass('selected');
            currentNumber++;
            
            if (currentNumber > 20) {
                // Игра завершена
                gameCompleted();
            }
        } else {
            // Неправильная цифра
            showMessage('Невірна цифра', 'error');
            currentAttempt.errors++;
        }
    }

    // Показать сообщение
    function showMessage(text, type = '') {
        $message
            .removeClass('error success')
            .addClass(type)
            .text(text)
            .fadeIn(300);
        
        setTimeout(() => {
            $message.fadeOut(300);
        }, 1000);
    }

    // Завершение игры
    function gameCompleted() {
        clearInterval(timer);
        gameStarted = false;
        
        const endTime = new Date().getTime();
        const timeTaken = Math.round((endTime - currentAttempt.startTime) / 1000);
        const actualTime = 60 - timeLeft;
        
        attempts.push({
            time: actualTime,
            errors: currentAttempt.errors,
            timestamp: new Date().toLocaleString()
        });
        
        updateStats();
        showMessage(`Вітаємо! Ви знайшли всі цифри за ${actualTime} секунд!`, 'success');
        
        setTimeout(() => {
            resetGame();
            startGame();
        }, 3000);
    }

    // Обновление статистики
    function updateStats() {
        $statsBody.empty();
        
        if (attempts.length === 0) return;
        
        // Находим лучший результат (минимум времени и ошибок)
        let bestIndex = 0;
        attempts.forEach((attempt, index) => {
            if (attempt.time < attempts[bestIndex].time || 
                (attempt.time === attempts[bestIndex].time && attempt.errors < attempts[bestIndex].errors)) {
                bestIndex = index;
            }
        });
        
        // Отображаем статистику
        attempts.forEach((attempt, index) => {
            const $row = $('<tr>')
                .addClass(index === bestIndex ? 'best-result' : '');
            
            $row.append($('<td>').text(index + 1));
            $row.append($('<td>').text(attempt.time + ' сек'));
            $row.append($('<td>').text(attempt.errors + ' помилок'));
            
            $statsBody.append($row);
        });
    }

    // Таймер
    function startTimer() {
        timeLeft = 60;
        $time.text(timeLeft);
        
        timer = setInterval(() => {
            timeLeft--;
            $time.text(timeLeft);
            
            if (timeLeft <= 0) {
                clearInterval(timer);
                gameStarted = false;
                showMessage('Час вийшов! Спробуйте ще раз.', 'error');
                setTimeout(resetGame, 2000);
            }
        }, 1000);
    }

    // Сброс игры
    function resetGame() {
        clearInterval(timer);
        currentNumber = 1;
        timeLeft = 60;
        gameStarted = false;
        $time.text(timeLeft);
        $message.hide().text('');
        createGameField();
    }

    // Начало игры
    function startGame() {
        resetGame();
        currentAttempt = {
            startTime: new Date().getTime(),
            errors: 0
        };
        gameStarted = true;
        startTimer();
    }

    // Обработчики событий
    $('#start-game').click(function() {
        $mainPage.removeClass('active');
        $gamePage.addClass('active');
        startGame();
    });

    $('#restart-game').click(function() {
        if (gameStarted) {
            attempts.push({
                time: 60 - timeLeft,
                errors: currentAttempt.errors,
                timestamp: new Date().toLocaleString()
            });
            updateStats();
        }
        startGame();
    });

    // Инициализация
    createGameField();
});