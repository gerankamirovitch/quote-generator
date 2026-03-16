// Массив цитат
const quotes = [
    {
        text: "Будьте тем изменением, которое хотите увидеть в мире.",
        author: "Махатма Ганди"
    },
    {
        text: "Жизнь – это то, что с тобой происходит, пока ты строишь планы.",
        author: "Джон Леннон"
    },
    {
        text: "Разум – всё. Вы становитесь тем, о чём думаете.",
        author: "Будда"
    },
    {
        text: "Успех – это способность идти от неудачи к неудаче, не теряя энтузиазма.",
        author: "Уинстон Черчилль"
    },
    {
        text: "Не судите о дне по урожаю, который вы собрали, а по семенам, которые вы посадили.",
        author: "Роберт Луис Стивенсон"
    },
    {
        text: "Делай, как надо. Как не надо, не делай",
        author: "Джейсон Стэйтем"
    },
    {
        text: "Мы должны оставаться мыми, а они – оними.",
        author: "Джейсон Стэйтем"
    },
    {
        text: "Настоящий мужчина, как ковер тети Зины — с каждым годом лысеет.",
        author: "Джейсон Стэйтем"
    },
    {
        text: "Кто рано встает — тому весь день спать хочется.",
        author: "Джейсон Стэйтем"
    },
    {
        text: "Однажды я оставил чайный пакетик на ночь, чай стал настолько черный, что стал толкать н@ркоту.(не поддерживаю, осуждаю, гта5 рп)",
        author: "Джейсон Стэйтем"
    },
    {
        text: "Не понимаю почему на олимпиаду не отправят цыган, они ведь там все золото заберут.",
        author: "Джейсон Стэйтем"
    },
    {
        text: "Слово — не воробей. Вообще ничто не воробей, кроме самого воробья.",
        author: "Джейсон Стэйтем"
    },
    {
        text: "Женщинам карьера дается труднее, ведь у них нет жены, которая толкала бы их тр@ву.(не поддерживаю, осуждаю, гта5 рп)",
        author: "Джейсон Стэйтем"
    },
    {
        text: "Пьяный мужчина не падает, он атакует пол.",
        author: "Джейсон Стэйтем"
    },
    {
        text: "Суп из 1 рыбы называеться: уха, а суп из 5 рыб: ухахахахаха.",
        author: "Джейсон Стэйтем"
    },
    {
        text: "Я дал тысячу рублей турку, теперь это ШтукаТурка.",
        author: "Джейсон Стэйтем"
    },
    {
        text: "Христофор Колумб был первым человеком, кто попутал берега.",
        author: "Джейсон Стэйтем"
    },
    {
        text: "Бабки не главное, главное их пенсия. (осуждаю)",
        author: "Джейсон Стэйтем"
    },
    {
        text: "Не бойся получить в нос, бойся получить в рот.",
        author: "Джейсон Стэйтем"
    },
    {
        text: "Одноногому мальчику приделали колесо и пошло поехало. (осуждаю)",
        author: "Джейсон Стэйтем"
    },
    {
        text: "Крепче знаешь, меньше спишь.",
        author: "Джейсон Стэйтем"
    },
    {
        text: "Меньше знаешь, крепче зубы.",
        author: "Джейсон Стэйтем"
    }
];

// Функция для получения случайной цитаты
function getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
}

// Функция для отображения цитаты на странице
function displayQuote() {
    const quote = getRandomQuote();
    document.getElementById('quote').textContent = `"${quote.text}"`;
    document.getElementById('author').textContent = `— ${quote.author}`;
}

// Находим кнопку "Новая цитата" и добавляем обработчик
const newQuoteBtn = document.getElementById('new-quote');
newQuoteBtn.addEventListener('click', displayQuote);

// Находим кнопку "Твитнуть" и добавляем обработчик
const tweetBtn = document.getElementById('tweet-quote');
tweetBtn.addEventListener('click', () => {
    const quote = document.getElementById('quote').textContent;
    const author = document.getElementById('author').textContent;
    const tweetText = `${quote} ${author}`;
    const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
    window.open(tweetUrl, '_blank');
});

// Показать цитату сразу при загрузке
displayQuote();