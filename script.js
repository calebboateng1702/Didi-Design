const themeToggle = document.getElementById('toggle-theme');
const enterButton = document.getElementById('enter-experience');
const message = document.getElementById('scene-message');
const stats = {
    viewers: document.getElementById('active-viewers'),
    looks: document.getElementById('looks-unlocked'),
    countries: document.getElementById('countries-joined')
};

const targetDate = new Date('2026-06-14T19:00:00');
const dateElements = {
    days: document.getElementById('days'),
    hours: document.getElementById('hours'),
    minutes: document.getElementById('minutes'),
    seconds: document.getElementById('seconds')
};

const format = (value) => String(value).padStart(2, '0');

function updateCountdown() {
    const now = new Date();
    const gap = targetDate - now;

    if (gap <= 0) {
        Object.values(dateElements).forEach((node) => {
            node.textContent = '00';
        });
        return;
    }

    const totalSeconds = Math.floor(gap / 1000);
    const days = Math.floor(totalSeconds / (3600 * 24));
    const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    dateElements.days.textContent = format(days);
    dateElements.hours.textContent = format(hours);
    dateElements.minutes.textContent = format(minutes);
    dateElements.seconds.textContent = format(seconds);
}

setInterval(updateCountdown, 1000);
updateCountdown();

enterButton.addEventListener('click', () => {
    message.textContent = 'Welcome in! Start with hotspot 1 for a guided collection story.';
    stats.viewers.textContent = (Number(stats.viewers.textContent.replace(/,/g, '')) + 1).toLocaleString();
});

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isPressed = themeToggle.getAttribute('aria-pressed') === 'true';
    themeToggle.setAttribute('aria-pressed', String(!isPressed));
});

Array.from(document.querySelectorAll('.hotspot')).forEach((hotspot) => {
    hotspot.addEventListener('click', () => {
        const title = hotspot.dataset.title;
        const description = hotspot.dataset.description;
        message.innerHTML = `<strong>${title}:</strong> ${description}`;
        stats.looks.textContent = String(Number(stats.looks.textContent) + 1);
    });
});

let countryTick = 42;
setInterval(() => {
    countryTick += Math.random() > 0.5 ? 1 : 0;
    stats.countries.textContent = String(countryTick);
}, 3500);
