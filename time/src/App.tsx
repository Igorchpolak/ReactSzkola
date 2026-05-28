// Obsługa czasu w React (zarządzanie datami, zegarami, opóźnieniami) opiera się głównie na natywnych funkcjach JavaScriptu (setTimeout, setInterval, Date) w połączeniu z hookami Reacta, przede wszystkim useEffect i useState.
// Oto najważniejsze zagadnienia:
// 1. Aktualizacja czasu w czasie rzeczywistym (setInterval)
// Aby wyświetlić zegar, który aktualizuje się co sekundę, należy użyć useEffect do ustawienia interwału i useState do przechowywania aktualnego czasu.
// jsx
import React, { useState, useEffect } from 'react';

function Clock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    // Ustawienie interwału (1000ms = 1s)
    const timerId = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    // Czyszczenie efektu (interval) przy odmontowaniu komponentu
    return () => clearInterval(timerId);
  }, []); // Pusta tablica oznacza, że efekt uruchomi się tylko raz

  return <div>Aktualny czas: {time}</div>;
}
// 2. Opóźnienia i akcje jednorazowe (setTimeout)
// Jeśli chcesz wykonać akcję po określonym czasie (np. ukryć komunikat po 3 sekundach), użyj setTimeout.
// jsx
useEffect(() => {
  const timer = setTimeout(() => {
    console.log("Minęły 3 sekundy!");
  }, 3000);

  // Zawsze czyść timer, jeśli komponent może zniknąć wcześniej
  return () => clearTimeout(timer);
}, []);
// 3. Wymagane czyszczenie efektów (Cleanup)
// Kluczowe jest używanie funkcji zwracanej z useEffect do czyszczenia timerów (clearInterval lub clearTimeout). Bez tego, jeśli komponent zostanie zmontowany i odmontowany kilka razy, liczniki będą działać w tle, powodując błędy i wycieki pamięci.
// 4. Biblioteki zewnętrzne
// Do zaawansowanych operacji na czasie (formatowanie, strefy czasowe, różnice między datami), standardowe Date może być niewygodne. Warto użyć lekkich bibliotek:
// date-fns: Modularna i lekka.
// Day.js: Bardzo podobna do popularnego, ale ciężkiego Moment.js.
// Przykład z date-fns:
// jsx
import { format } from 'date-fns';
const formattedDate = format(new Date(), 'yyyy-MM-dd HH:mm');
// Najczęstsze błędy:
// Brak clearInterval: Powoduje mnożenie się zegarów w tle.
// Umieszczanie setInterval bezpośrednio w ciele funkcji: To spowoduje resetowanie interwału przy każdym przerysowaniu (renderze) komponentu. Zawsze używaj useEffect.
