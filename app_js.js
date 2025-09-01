// Инициализация VK Bridge
vkBridge.send('VKWebAppInit');

// Показ уведомления
function showNotification() {
    vkBridge.send('VKWebAppShowSnackbar', {
        text: '🎊 Отлично! Приложение работает!'
    });
}

// Получение информации о пользователе
function getUserInfo() {
    vkBridge.send('VKWebAppGetUserInfo')
        .then(data => {
            document.getElementById('user-info').innerHTML = `
                <div style="margin-top: 20px; padding: 15px; background: rgba(255,255,255,0.2); border-radius: 10px;">
                    <img src="${data.photo_200}" width="100" style="border-radius: 50%; margin-bottom: 10px;">
                    <h3>${data.first_name} ${data.last_name}</h3>
                    <p>ID: ${data.id}</p>
                </div>
            `;
        })
        .catch(error => {
            console.error('Ошибка:', error);
        });
}

// Открытие ссылки
function openVKLink() {
    vkBridge.send('VKWebAppOpenURL', {
        url: 'https://vk.com'
    });
}

// Автоматически получаем информацию о пользователе при загрузке
document.addEventListener('DOMContentLoaded', function() {
    getUserInfo();
});