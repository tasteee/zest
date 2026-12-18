const format = document.querySelector('#format')
const log = document.querySelector('#log')

format.addEventListener('change', (event) => (log.textContent = `change → ${JSON.stringify(event.detail.value)}`))
