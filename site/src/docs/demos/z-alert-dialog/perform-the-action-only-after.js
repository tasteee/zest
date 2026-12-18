const dialog = document.querySelector('#confirm')
const log = document.querySelector('#log')

// Cancel, Escape and backdrop clicks all leave the project intact.
dialog.addEventListener('confirm', () => (log.textContent = 'confirm → project deleted'))
dialog.addEventListener('cancel', () => (log.textContent = 'cancel → nothing changed'))
