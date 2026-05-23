const REQUEST_URL = 'https://vk.com';
const button = document.querySelector('#request-button');
const output = document.querySelector('#output');

async function makeRequest() {
  output.textContent = 'Отправляем GET-запрос...';

  try {
    const response = await axios.get(REQUEST_URL);

    output.textContent = `Статус: ${response.status}\n\n${String(response.data).slice(0, 500)}`;
  } catch (error) {
    output.textContent =
      `Ошибка: ${error.message}\n\n` +
      'В браузере запрос к vk.com обычно блокируется из-за CORS.';
  }
}

button.addEventListener('click', makeRequest);
makeRequest();
