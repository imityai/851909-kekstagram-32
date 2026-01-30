// 1. Функция для проверки длины строки. Она принимает строку, которую нужно проверить,
// и максимальную длину и возвращает true, если строка меньше или равна указанной длине,
// и false, если строка длиннее. Эта функция нам пригодится для валидации формы. Примеры использования функции:


//Так как функция возвращает boolean, логичнее назвать:
const isStringLengthValid = (string, maxLength) => string.length <= maxLength;
isStringLengthValid('проверяемая строка', 20);

// 2. Функция для проверки, является ли строка палиндромом.
// Палиндром — это слово или фраза, которые одинаково читаются и слева направо и справа налево.
// Если хотите усложнить задание, предусмотрите случай, когда в строке встречаются пробелы. Они не должны учитываться при проверке!

// Строка является палиндромом
const isPalindrome = (string) => {
  const NO_BRAKES_LOWSTRING = string.replaceAll(' ', '').toLowerCase();
  let REVERSE_STRING = '';

  for (let i = NO_BRAKES_LOWSTRING.length - 1; i >= 0; i--) {
    REVERSE_STRING += NO_BRAKES_LOWSTRING[i];
  }

  return REVERSE_STRING === NO_BRAKES_LOWSTRING;
};

const isPalindromeRefactored = (string) => {
  const normalized = string.replaceAll(' ', '').toLowerCase();

  // 2️⃣ Превращаем строку в массив символов, переворачиваем массив и собираем обратно в строку
  //    split('') — разбивает строку на массив символов
  //    reverse() — переворачивает массив
  //    join('') — соединяет символы обратно в строку
  const reversed = normalized.split('').reverse().join('');

  return normalized === reversed;
};

isPalindrome('топот'); // true
isPalindromeRefactored('ДовОд'); // true
