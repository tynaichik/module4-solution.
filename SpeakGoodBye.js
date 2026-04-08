// STEP 6: Оборачиваем всё содержимое в IIFE (Immediately Invoked Function Expression)
(function (window) {

  // STEP 7: Создаем объект 'byeSpeaker'
  var byeSpeaker = {};

  // DO NOT attach the speakWord variable to the 'byeSpeaker' object.
  var speakWord = "Good Bye";

  // STEP 8: Переписываем функцию 'speak', прикрепляя её к объекту byeSpeaker
  byeSpeaker.speak = function (name) {
    console.log(speakWord + " " + name);
  };

  // STEP 9: Экспортируем 'byeSpeaker' в глобальную область видимости (window)
  window.byeSpeaker = byeSpeaker;

})(window);