import axios from 'axios';

const REQUEST_URL = 'https://json.geoiplookup.io/';

try {
  console.log('Отправляем GET-запрос...');

  const response = await axios.get(REQUEST_URL);

  console.log(`Статус: ${response.status}`);
  console.log(JSON.stringify(response.data, null, 2));
} catch (error) {
  console.error(`Ошибка: ${error.message}`);
}
