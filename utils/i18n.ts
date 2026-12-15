import { getLocales } from 'expo-localization';

/**
 * Arayüz metinleri. i18next gibi bir kütüphane kurulmadı: 30 kadar sabit
 * string için düz bir tablo yetiyor, çalışma anında dil değiştirme ihtiyacı
 * yok — cihazın dili açılışta bir kez okunuyor.
 *
 * Desteklenen diller analytics'teki kullanıcı dağılımından seçildi:
 * Rusya, Japonya, İspanya. Başka bir dilde cihaz İngilizce görür.
 *
 * Ses adları da burada: constants/sounds.ts'teki `name` alanı İngilizce
 * kalıyor ve yedek olarak kullanılıyor, çeviri tablosu onu geçersiz kılar.
 */
const en = {
    saveMix: 'Save new mix',
    saveAsNewMix: '+ Save as new mix',
    tabSleep: 'SLEEP',
    nameMix: 'Name your current mix',
    cancel: 'Cancel',
    cancelTimer: 'Cancel — {time}',
    mixPlaceholder: 'e.g. Rainy Night',
    save: 'Save',
    free: 'FREE',
    savedMixes: 'SAVED MIXES',
    sounds: 'SOUNDS',
    clearAll: 'Clear all',
    sleepTimer: 'SLEEP TIMER',
    fadeEnabled: 'AUTOMATIC FADE-OUT ENABLED',
    tagline: 'Sound · Rest · Restore',
    fadeMinutes: 'Start {n} Minute Fade',
    fadeHours: 'Start {n} Hour Fade',
    updateRequired: 'Update required',
    updateAvailable: 'New version available',
    updateForcedBody: 'Please update the app to keep using Zenly Sleep.',
    updateOptionalBody: 'Update now for a better experience.',
    installed: 'Installed',
    latest: 'Latest',
    updateNow: 'Update now',
    later: 'Later',
    forest: 'Forest',
    ocean: 'Ocean',
    river: 'River',
    bass: 'Bass',
    rain: 'Rain',
    wind: 'Wind',
    fire: 'Fireplace',
    thunder: 'Thunder',
    cafe: 'Café',
    bus_noise: 'Bus noise',
    baby_sleeping: 'Baby Sleep',
    street: 'Street',
};

export type TranslationKey = keyof typeof en;

const ru: Record<TranslationKey, string> = {
    saveMix: 'Сохранить микс',
    saveAsNewMix: '+ Сохранить как новый микс',
    tabSleep: 'СОН',
    nameMix: 'Назовите текущий микс',
    cancel: 'Отмена',
    cancelTimer: 'Отмена — {time}',
    mixPlaceholder: 'напр. Дождливая ночь',
    save: 'Сохранить',
    free: 'БЕСПЛАТНО',
    savedMixes: 'СОХРАНЁННЫЕ МИКСЫ',
    sounds: 'ЗВУКИ',
    clearAll: 'Очистить все',
    sleepTimer: 'ТАЙМЕР СНА',
    fadeEnabled: 'АВТОМАТИЧЕСКОЕ ЗАТУХАНИЕ',
    tagline: 'Звук · Отдых · Восстановление',
    fadeMinutes: 'Затухание через {n} мин.',
    fadeHours: 'Затухание через {n} ч.',
    updateRequired: 'Требуется обновление',
    updateAvailable: 'Доступна новая версия',
    updateForcedBody: 'Обновите приложение, чтобы продолжить пользоваться Zenly Sleep.',
    updateOptionalBody: 'Обновите сейчас для лучшей работы.',
    installed: 'Установлена',
    latest: 'Последняя',
    updateNow: 'Обновить',
    later: 'Позже',
    forest: 'Лес',
    ocean: 'Океан',
    river: 'Река',
    bass: 'Бас',
    rain: 'Дождь',
    wind: 'Ветер',
    fire: 'Камин',
    thunder: 'Гром',
    cafe: 'Кафе',
    bus_noise: 'Шум автобуса',
    baby_sleeping: 'Детский сон',
    street: 'Улица',
};

const ja: Record<TranslationKey, string> = {
    saveMix: 'ミックスを保存',
    saveAsNewMix: '+ 新しいミックスとして保存',
    tabSleep: 'スリープ',
    nameMix: 'ミックスに名前を付ける',
    cancel: 'キャンセル',
    cancelTimer: 'キャンセル — {time}',
    mixPlaceholder: '例: 雨の夜',
    save: '保存',
    free: '無料',
    savedMixes: '保存済みミックス',
    sounds: 'サウンド',
    clearAll: 'すべて削除',
    sleepTimer: 'スリープタイマー',
    fadeEnabled: '自動フェードアウト有効',
    tagline: '音・休息・回復',
    fadeMinutes: '{n}分後にフェード開始',
    fadeHours: '{n}時間後にフェード開始',
    updateRequired: '更新が必要です',
    updateAvailable: '新バージョンがあります',
    updateForcedBody: 'Zenly Sleepを利用するにはアプリを更新してください。',
    updateOptionalBody: '最新版にアップデートして快適にご利用ください。',
    installed: 'インストール済み',
    latest: '最新版',
    updateNow: '今すぐ更新',
    later: '後で',
    forest: '森',
    ocean: '海',
    river: '川',
    bass: 'ベース',
    rain: '雨',
    wind: '風',
    fire: '暖炉',
    thunder: '雷',
    cafe: 'カフェ',
    bus_noise: 'バスの音',
    baby_sleeping: '赤ちゃんの眠り',
    street: '通り',
};

const es: Record<TranslationKey, string> = {
    saveMix: 'Guardar mezcla',
    saveAsNewMix: '+ Guardar como nueva mezcla',
    tabSleep: 'DORMIR',
    nameMix: 'Nombre de la mezcla',
    cancel: 'Cancelar',
    cancelTimer: 'Cancelar — {time}',
    mixPlaceholder: 'p. ej. Noche lluviosa',
    save: 'Guardar',
    free: 'GRATIS',
    savedMixes: 'MEZCLAS GUARDADAS',
    sounds: 'SONIDOS',
    clearAll: 'Borrar todo',
    sleepTimer: 'TEMPORIZADOR',
    fadeEnabled: 'DESVANECIMIENTO AUTOMÁTICO',
    tagline: 'Sonido · Descanso · Renovación',
    fadeMinutes: 'Desvanecer en {n} min',
    fadeHours: 'Desvanecer en {n} h',
    updateRequired: 'Se requiere actualización',
    updateAvailable: 'Nueva versión disponible',
    updateForcedBody: 'Actualiza la app para seguir usando Zenly Sleep.',
    updateOptionalBody: 'Actualiza ahora para una mejor experiencia.',
    installed: 'Instalada',
    latest: 'Última',
    updateNow: 'Actualizar',
    later: 'Más tarde',
    forest: 'Bosque',
    ocean: 'Océano',
    river: 'Río',
    bass: 'Bajos',
    rain: 'Lluvia',
    wind: 'Viento',
    fire: 'Chimenea',
    thunder: 'Truenos',
    cafe: 'Cafetería',
    bus_noise: 'Ruido de bus',
    baby_sleeping: 'Sueño de bebé',
    street: 'Calle',
};

/** Eksik anahtar İngilizceye düşsün diye hepsi Partial. */
const translations: Record<string, Partial<Record<TranslationKey, string>>> = {
    en,
    ru,
    ja,
    es,
};

const deviceLanguage = getLocales()[0]?.languageCode ?? 'en';
const active = translations[deviceLanguage] ?? en;

/**
 * Çeviriyi döndürür. Dil tablosunda anahtar yoksa İngilizceye düşer, böylece
 * yarım bırakılmış bir çeviri boş metin değil İngilizce metin gösterir.
 *
 * `vars` ile {n} gibi yer tutucular doldurulur.
 */
export function t(key: TranslationKey, vars?: Record<string, string | number>): string {
    let out = active[key] ?? en[key];
    if (vars) {
        for (const [name, value] of Object.entries(vars)) {
            out = out.replace(`{${name}}`, String(value));
        }
    }
    return out;
}

/** Ses adı: çeviri varsa onu, yoksa sounds.ts'teki İngilizce adı verir. */
export function soundName(id: string, fallback: string): string {
    return active[id as TranslationKey] ?? en[id as TranslationKey] ?? fallback;
}
