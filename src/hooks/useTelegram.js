
import { useState, useEffect } from 'react';

const useTelegramAuth = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const checkTelegramAuth = async () => {
            try {
                const tg = window.Telegram?.WebApp;
                
                if (!tg) {
                    throw new Error('Не запущено в Telegram');
                }

                
                const initData = tg.initData;
                const botId = 9007199254740991; 

                if (!initData) {
                    throw new Error('Нет данных инициализации');
                }

                
                const response = await fetch('http://185.100.55.54:3000/webapp/check_telegram_exists', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        bot_id: botId,
                        init_data: initData
                    })
                });

                if (!response.ok) {
                    throw new Error(`Ошибка сервера: ${response.status}`);
                }

                const result = await response.json();
                
                
                setUser(result.user || tg.initDataUnsafe.user);
                setIsAuthenticated(true);
                
                
                tg.ready();
                tg.expand();
                
            } catch (err) {
                console.error('Ошибка авторизации:', err);
                setError(err.message);
                setIsAuthenticated(false);
            } finally {
                setLoading(false);
            }
        };

        checkTelegramAuth();
    }, []);

    return { isAuthenticated, user, loading, error };
};

export default useTelegramAuth;