document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const bookCards = document.querySelectorAll('.book-card');

    searchInput.addEventListener('input', (event) => {
        const searchTerm = event.target.value.toLowerCase();

        bookCards.forEach(card => {
            const title = card.querySelector('.book-title').textContent.toLowerCase();

            if (title.includes(searchTerm)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    });

    const buttons = document.querySelectorAll('.action-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function () {
            this.textContent = 'Очікує видачі';
            this.disabled = true;

            alert('Книгу успішно заброньовано!');
        });
    });
});