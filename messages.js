'use strict';

const RU = {
    'Card Fusion menu content reloaded.': 'Содержимое меню слияния карт обновлено.',
    'The server did not confirm registration. Check your collection before trying again.': 'Сервер не подтвердил регистрацию. Проверьте коллекцию перед повторной попыткой.',
    'Card collection data has not loaded. Run fuse again after it loads, or use fuse collection to turn off the check.': 'Данные коллекции карт ещё не загружены. Повторите fuse после загрузки или отключите проверку командой fuse collection.',
    'Could not send the card registration request. Registration stopped.': 'Не удалось отправить запрос регистрации карты. Регистрация остановлена.',
    'Card registration complete.': 'Регистрация карт завершена.',
    'Manual card use detected. Automatic registration stopped.': 'Обнаружено ручное использование карты. Автоматическая регистрация остановлена.',
    'Use fusestop before changing the collection check.': 'Перед изменением проверки коллекции остановите слияние командой fusestop.',
    'Use cardfusion debug 1, 2, or 3.': 'Используйте cardfusion debug 1, 2 или 3.',
    'The fusion blacklist is empty.': 'Чёрный список слияния пуст.',
    'Cards in the fusion blacklist:': 'Карты в чёрном списке слияния:',
    'The linked item has an invalid ID.': 'У предмета в ссылке неверный ID.',
    'Card registration is already running.': 'Регистрация карт уже выполняется.',
    'Another card operation is already running.': 'Другая операция с картами уже выполняется.',
    'Wait for your character, collection, and inventory to load.': 'Дождитесь загрузки персонажа, коллекции и инвентаря.',
    'Card registration stopped.': 'Регистрация карт остановлена.',
    'The registered card count did not match the request. Registration stopped.': 'Количество зарегистрированных карт не совпало с ожидаемым. Регистрация остановлена.',
    'Use fuse 1 for common, fuse 2 for uncommon, or fuse 3 for rare. Use fuse collection to toggle the collection check.': 'Используйте fuse 1 для обычных карт, fuse 2 для необычных или fuse 3 для редких. Команда fuse collection переключает проверку коллекции.',
    'Waiting for inventory data.': 'Ожидание данных инвентаря.',
    'Waiting for inventory gold data.': 'Ожидание данных о золоте в инвентаре.',
    'Four free inventory slots are required.': 'Требуются четыре свободных слота в инвентаре.',
    'Selected stacks changed during placement.': 'Выбранные стопки изменились во время размещения.',
    'The slot confirmation did not match the request.': 'Подтверждение слота не совпало с запросом.',
    'The server did not confirm the slot clear.': 'Сервер не подтвердил очистку слотов.',
    'Could not close the fusion contract. Re-enter your character.': 'Не удалось закрыть стол слияния. Перезайдите персонажем.',
    'The server did not confirm the result. Check your inventory before restarting.': 'Сервер не подтвердил результат. Проверьте инвентарь перед новым запуском.',
    'The server reports no fusions available for this table.': 'По данным сервера, для этого стола больше нет доступных слияний.',
    'Fewer than four eligible card types remain.': 'Осталось меньше четырёх подходящих типов карт.',
    'The server returned no confirmed reward.': 'Сервер не подтвердил полученную карту.',
    'The server did not grant the fusion contract.': 'Сервер не открыл стол слияния.',
    'Could not request a fusion contract.': 'Не удалось запросить стол слияния.',
    'Another Random Fusion window opened.': 'Открылось другое окно случайного слияния.',
    'The server rejected opening Random Fusion.': 'Сервер отклонил запрос на открытие случайного слияния.',
    'The server rejected the contract action.': 'Сервер отклонил действие со столом слияния.',
    'The server closed Random Fusion.': 'Сервер закрыл стол случайного слияния.',
    'Random Fusion was opened manually.': 'Окно случайного слияния открыто вручную.',
    'Manual fusion input detected.': 'Обнаружено ручное действие слияния.',
    'The server did not confirm closure. Re-enter your character.': 'Сервер не подтвердил закрытие стола. Перезайдите персонажем.',
    'Random Fusion was closed manually.': 'Окно случайного слияния закрыто вручную.',
    'The server changed the fusion mode or tab.': 'Сервер изменил режим или вкладку слияния.',
    'Waiting for the previous contract to finish.': 'Дождитесь завершения предыдущего стола слияния.',
    'Fusion is already running. Use fusestop to stop it.': 'Слияние уже выполняется. Остановить его можно командой fusestop.',
    'Close the Random Fusion window first.': 'Сначала закройте окно случайного слияния.',
    'Your character has not loaded yet.': 'Данные персонажа ещё не загружены.',
    'Stopped by command.': 'Остановлено командой.',
    common: 'обычных',
    uncommon: 'необычных',
    rare: 'редких'
};

function translate(text, language) {
    if (!String(language || '').toLowerCase().startsWith('ru')) return text;

    if (text.startsWith('Fusion ended. ')) {
        return `Слияние завершено. ${translate(text.slice('Fusion ended. '.length), language)}`;
    }
    if (text.startsWith('Could not send ')) return 'Не удалось отправить запрос слияния.';
    let match;

    if (text === 'Use cardfusion bl add [item link], cardfusion bl remove [item link], or cardfusion bl list.') {
        return 'Используйте cardfusion bl add [ссылка на предмет], cardfusion bl remove [ссылка на предмет] или cardfusion bl list.';
    }
    if (text === 'Link an item from chat after cardfusion bl add or cardfusion bl remove.') {
        return 'После cardfusion bl add или cardfusion bl remove вставьте ссылку на предмет из чата.';
    }

    match = text.match(/^Card (\d+) is already in the fusion blacklist\.$/);
    if (match) return `Карта ${match[1]} уже есть в чёрном списке слияния.`;
    match = text.match(/^Card (\d+) is not in the fusion blacklist\.$/);
    if (match) return `Карты ${match[1]} нет в чёрном списке слияния.`;
    match = text.match(/^Card (\d+) added to the fusion blacklist\.$/);
    if (match) return `Карта ${match[1]} добавлена в чёрный список слияния.`;
    match = text.match(/^Card (\d+) removed from the fusion blacklist\.$/);
    if (match) return `Карта ${match[1]} удалена из чёрного списка слияния.`;
    match = text.match(/^Card ID (\d+)\.$/);
    if (match) return `ID карты ${match[1]}.`;
    match = text.match(/^The fusion blacklist contains (\d+) card types\.$/);
    if (match) return `В чёрном списке слияния типов карт: ${match[1]}.`;

    match = text.match(/^Card diagnostic: collection check (on|off); data (loaded|not loaded); (.*)$/);
    if (match) {
        const rows = match[3]
            .replace(/grade=/g, 'редкость=')
            .replace(/amount=/g, 'в инвентаре=')
            .replace(/registered=/g, 'зарегистрировано=')
            .replace(/status=eligible/g, 'статус=подходит')
            .replace(/status=not fusible/g, 'статус=нельзя сливать')
            .replace(/status=blacklisted/g, 'статус=в чёрном списке')
            .replace(/status=rarity mismatch/g, 'статус=другая редкость')
            .replace(/status=missing from collection data/g, 'статус=нет в данных коллекции')
            .replace(/status=registered /g, 'статус=зарегистрировано ')
            .replace(/no card fragments found/g, 'фрагменты карт не найдены');
        return `Диагностика карт: проверка коллекции ${match[1] === 'on' ? 'включена' : 'выключена'}; данные коллекции ${match[2] === 'loaded' ? 'загружены' : 'не загружены'}; ${rows}`;
    }

    match = text.match(/^Card diagnostic: collection check (on|off); data (loaded|not loaded)\.$/);
    if (match) return `Диагностика карт: проверка коллекции ${match[1] === 'on' ? 'включена' : 'выключена'}; данные коллекции ${match[2] === 'loaded' ? 'загружены' : 'не загружены'}.`;

    match = text.match(/^ID (\d+): grade=([^,]+), amount=(\d+), registered=([^,]+), status=(.+)$/);
    if (match) {
        let status = match[5];
        if (status === 'eligible') status = 'подходит';
        else if (status === 'not fusible') status = 'нельзя сливать';
        else if (status === 'blacklisted') status = 'в чёрном списке';
        else if (status === 'rarity mismatch') status = 'другая редкость';
        else if (status === 'missing from collection data') status = 'нет в данных коллекции';
        else if (status.startsWith('registered ')) status = 'зарегистрировано ' + status.slice('registered '.length);
        return `ID ${match[1]}: редкость=${match[2]}, в инвентаре=${match[3]}, зарегистрировано=${match[4]}, статус=${status}`;
    }

    if (text === 'No card fragments found.') return 'Фрагменты карт не найдены.';
    match = text.match(/^(\d+) more card types omitted\.$/);
    if (match) return `Других типов карт не показано: ${match[1]}.`;

    match = text.match(/^The server did not confirm slot (\d+)\.$/);
    if (match) return `Сервер не подтвердил размещение карты в слоте ${match[1]}.`;

    match = text.match(/^Fewer than four eligible (common|uncommon|rare) card types remain\.$/);
    if (match) return `Осталось меньше четырёх подходящих типов ${RU[match[1]]} карт.`;

    match = text.match(/^Fusion needs four eligible (common|uncommon|rare) card types\.$/);
    if (match) return `Для слияния нужны четыре подходящих типа ${RU[match[1]]} карт.`;

    match = text.match(/^Starting fusion for (common|uncommon|rare) cards\.$/);
    if (match) return `Запуск слияния ${RU[match[1]]} карт.`;

    match = text.match(/^Gold diagnostic: raw balance=([^;]+); displayed balance=([^;]+); costs common=([\d,]+) gold, uncommon=([\d,]+) gold, rare=([\d,]+) gold\.$/);
    if (match) return 'Баланс по данным модуля: ' + match[1] + ' внутренних единиц (' + match[2] + '); цена — обычные: ' + match[3] + ', необычные: ' + match[4] + ', редкие: ' + match[5] + ' золота.';

    match = text.match(/^Not enough gold for fusion \(have ([\d,]+), need ([\d,]+)\)\. Fusion stopped\.$/);
    if (match) return `Недостаточно золота для слияния (есть ${match[1]}, нужно ${match[2]}). Слияние остановлено.`;

    match = text.match(/^Fusion of (common|uncommon|rare) cards completed\.$/);
    if (match) return `Слияние ${RU[match[1]]} карт завершено.`;

    match = text.match(/^Could not register (.+)\. The current hotkey is still (.+)\.$/);
    if (match) return `Не удалось назначить сочетание ${match[1]}. Текущее сочетание клавиш: ${match[2]}.`;

    match = text.match(/^Card Fusion menu hotkey(?::| set to) (.+)\.?$/);
    if (match) return `Горячая клавиша меню слияния карт${text.includes('set to') ? ' установлена' : ''}: ${match[1]}.`;

    match = text.match(/^(.+) \/ cardfusion menu \(open menu\), fuse 1 \(common\), fuse 2 \(uncommon\), fuse 3 \(rare\), fuse collection \(toggle collection check\), cardfusion bl add\/remove \[item link\] \(manage fusion blacklist\), cardfusion bl list, cardfusion debug \[1\|2\|3\|gold\], fusestop, cardfusion register\.$/);
    if (match) return `${match[1]} / cardfusion menu — открыть меню; fuse 1 — обычные, fuse 2 — необычные, fuse 3 — редкие; fuse collection — проверка коллекции; cardfusion bl add/remove [ссылка] — чёрный список; cardfusion bl list — показать список; cardfusion debug — диагностика; fusestop — остановить слияние; cardfusion register — зарегистрировать фрагменты.`;

    match = text.match(/^Not enough gold for (common|uncommon|rare) fusion \(have ([\d,]+g \d{2}s \d{2}c), need ([\d,]+g \d{2}s \d{2}c)\)\. Fusion stopped\.$/);
    if (match) return 'Недостаточно золота для слияния ' + RU[match[1]] + ' карт (есть ' + match[2] + ', нужно ' + match[3] + '). Слияние остановлено.';
    if (Object.prototype.hasOwnProperty.call(RU, text)) return RU[text];
    if (text.startsWith('Fusion is unavailable. ')) return `Слияние недоступно. ${text.slice('Fusion is unavailable. '.length)}`;
    if (text.startsWith('Collection check is unavailable. ')) return `Проверка коллекции недоступна. ${text.slice('Collection check is unavailable. '.length)}`;
    if (text.startsWith('Registration is unavailable. ')) return `Регистрация недоступна. ${text.slice('Registration is unavailable. '.length)}`;
    if (text.startsWith('Could not register ')) return `Не удалось зарегистрировать сочетание клавиш: ${text.slice('Could not register '.length)}`;
    return text;
}

module.exports = { translate };
