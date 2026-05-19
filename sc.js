// Мобилдик менюну ачуу жана жабуу
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('active');
}

// Меню категориялары боюнча чыпкалоо (фильтрация)
function filterMenu(category, clickedButton) {
    const cards = document.querySelectorAll('.product-card');
    const buttons = document.querySelectorAll('.tab-btn');

    // Активдүү кнопканын стилин алмаштыруу
    buttons.forEach(btn => btn.classList.remove('active'));
    const activeButton = clickedButton || document.querySelector('.tab-btn.active');
    if (activeButton) {
        activeButton.classList.add('active');
    }

    cards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');

        if (category === 'all' || cardCategory === category) {
            card.style.display = 'flex';
            // Кичине кечигүү менен ачылуучу эффект кошуу
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
            }, 50);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.95)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 200);
        }
    });
}

// Тез арада тамак тандап үстөл ээлөө функциясы
function quickBook(dishName) {
    const wishesField = document.getElementById('bookingWishes');
    wishesField.value = `Биз барарыбызга ушул тамакты даярдап койсоңуздар: ${dishName}`;

    // Форма жайгашкан бөлүмгө жылмакай жылдыруу
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

// Брондоо формасын жөнөтүү жана иштетүү
function handleBooking(event) {
    event.preventDefault();

    const name = document.getElementById('bookingName').value;
    const phone = document.getElementById('bookingPhone').value;
    const date = document.getElementById('bookingDate').value;
    const time = document.getElementById('bookingTime').value;
    const guests = document.getElementById('bookingGuests').value;
    const zone = document.getElementById('bookingZone').value;

    // Модалдык терезенин ичиндеги текстти кыргызча өзгөртүү
    const modalText = document.getElementById('modalText');
    modalText.innerHTML = `Урматтуу конок <strong>${name}</strong>, Сиздин суроо-талабыңыз ийгиликтүү катталды!<br><br>Сизди <strong>${date}</strong> күнү саат <strong>${time}</strong>дө <strong>${guests}</strong> конок менен <strong>${zone}</strong> зонабызда чыдамсыздык менен күтөбүз.<br><br>Биздин администратор жакынкы убакта сиз көрсөткөн <strong>${phone}</strong> номерине чалып, брондоону толук тастыктайт. Рахмат!`;

    // Модалдык терезени ачуу
    const modal = document.getElementById('successModal');
    modal.classList.add('active');

    // Форманы тазалоо
    event.target.reset();
}

// Модалдык терезени жабуу
function closeModal() {
    const modal = document.getElementById('successModal');
    modal.classList.remove('active');
}

// Календарга бүгүнкү күндү автоматтык түрдө коюу
document.addEventListener('DOMContentLoaded', () => {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('bookingDate').value = today;
});