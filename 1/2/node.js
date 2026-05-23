import axios from 'axios';

const REQUEST_URL = 'https://vk.com';

try {
  console.log('Отправляем GET-запрос...');

  const response = await axios.get(REQUEST_URL, {
    timeout: 10000,
    validateStatus: () => true
  });

  console.log(`Статус: ${response.status}`);
  console.log(String(response.data).slice(0, 500));
} catch (error) {
  console.error(`Ошибка: ${error.message}`);
}
