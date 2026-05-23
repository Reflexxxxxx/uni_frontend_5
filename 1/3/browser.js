const REQUEST_URL = 'https://json.geoiplookup.io/';
const button = document.querySelector('#request-button');
const output = document.querySelector('#output');

async function makeRequest() {
  output.textContent = 'Отправляем GET-запрос...';

  try {
    const response = await axios.get(REQUEST_URL, {
      timeout: 60000
    });

    output.textContent = `Статус: ${response.status}\n\n` + JSON.stringify(response.data, null, 2);
  } catch (error) {
    output.textContent = `Ошибка: ${error.message}`;
  }
}

button.addEventListener('click', makeRequest);
makeRequest();
