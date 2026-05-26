// Serviço de Notificações para PromoTracker

// Verifica se notificações são suportadas
export function isNotificationSupported() {
  return 'Notification' in window && 'serviceWorker' in navigator;
}

// Solicita permissão de notificação
export async function requestNotificationPermission() {
  if (!isNotificationSupported()) {
    return 'unsupported';
  }

  const permission = await Notification.requestPermission();
  return permission; // 'granted', 'denied', 'default'
}

// Verifica o status da permissão
export function getNotificationPermission() {
  if (!isNotificationSupported()) return 'unsupported';
  return Notification.permission;
}

// Envia uma notificação local (não precisa de servidor push)
export async function sendLocalNotification(title, body, data = {}) {
  const permission = getNotificationPermission();

  if (permission !== 'granted') {
    const newPermission = await requestNotificationPermission();
    if (newPermission !== 'granted') return false;
  }

  try {
    const registration = await navigator.serviceWorker.getRegistration();

    if (registration) {
      await registration.showNotification(title, {
        body,
        icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🛒</text></svg>',
        vibrate: [100, 50, 100],
        data,
        tag: `promo-${Date.now()}`,
        actions: [
          { action: 'open', title: '🛒 Ver' },
          { action: 'dismiss', title: 'Fechar' },
        ],
      });
      return true;
    } else {
      // Fallback: notificação sem SW
      new Notification(title, { body });
      return true;
    }
  } catch (error) {
    console.error('Erro ao enviar notificação:', error);
    return false;
  }
}

// Gera notificações de promoções (simulado - roda a cada intervalo)
export function startPromoNotifications(priceData, intervalMinutes = 30) {
  if (!isNotificationSupported()) return null;

  const checkAndNotify = () => {
    const promoProducts = [];
    Object.values(priceData).forEach((item) => {
      Object.entries(item.prices).forEach(([marketId, price]) => {
        if (price.isPromo && price.discountPercent >= 20) {
          promoProducts.push({
            product: item.productName,
            market: marketId,
            discount: price.discountPercent,
            finalPrice: price.finalPrice,
          });
        }
      });
    });

    if (promoProducts.length > 0) {
      // Escolhe uma promoção aleatória para notificar
      const randomPromo =
        promoProducts[Math.floor(Math.random() * promoProducts.length)];
      const marketNames = {
        sonda: 'Sonda',
        extra: 'Extra',
        carrefour: 'Carrefour',
        nagumo: 'Nagumo',
        assai: 'Assaí',
      };

      sendLocalNotification(
        '🏷️ Promoção Encontrada!',
        `${randomPromo.product} com ${randomPromo.discount}% OFF no ${
          marketNames[randomPromo.market]
        }! Por apenas R$ ${randomPromo.finalPrice
          .toFixed(2)
          .replace('.', ',')}`,
        { productId: randomPromo.product }
      );
    }
  };

  // Primeira notificação após 10 segundos (para demo)
  const initialTimeout = setTimeout(checkAndNotify, 10000);

  // Depois repete a cada intervalo
  const intervalId = setInterval(
    checkAndNotify,
    intervalMinutes * 60 * 1000
  );

  return {
    stop: () => {
      clearTimeout(initialTimeout);
      clearInterval(intervalId);
    },
  };
}

// Registra o Service Worker
export async function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) {
    console.log('Service Worker não suportado');
    return null;
  }

  try {
    const registration = await navigator.serviceWorker.register('/sw.js');
    console.log('Service Worker registrado:', registration.scope);
    return registration;
  } catch (error) {
    console.error('Erro ao registrar Service Worker:', error);
    return null;
  }
}
