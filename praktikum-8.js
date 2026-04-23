function updateClock() {
    const greetingElement = document.getElementById('display-greeting');
    const clockElement = document.getElementById('clock');
    
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    const currentTimeScore = (hours * 100) + minutes;
    let greeting = "";

    if (currentTimeScore >= 1 && currentTimeScore <= 1059) {
        greeting = "SELAMAT PAGI";
    } else if (currentTimeScore >= 1100 && currentTimeScore <= 1359) {
        greeting = "SELAMAT SIANG";
    } else if (currentTimeScore >= 1400 && currentTimeScore <= 1759) {
        greeting = "SELAMAT SORE";
    } else {
        greeting = "SELAMAT PETANG";
    }

    const displayHours = String(hours).padStart(2, '0');
    const displayMinutes = String(minutes).padStart(2, '0');
    const displaySeconds = String(seconds).padStart(2, '0');
    
    const fullTimeStr = `${displayHours}:${displayMinutes}:${displaySeconds}`;

    greetingElement.textContent = greeting;
    clockElement.textContent = `Waktu saat ini: ${fullTimeStr}`;
}

updateClock();
setInterval(updateClock, 1000);