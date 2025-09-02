// Утилиты для работы с закрепленным заголовком

export const initStickyHeader = () => {
    let lastScrollY = 0;
    let ticking = false;
  
    const updateHeader = () => {
      const header = document.querySelector('.header');
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
  
      if (!header) return;
  
      // Если скроллим вниз и прошли больше 100px, немного уменьшаем заголовок
      if (scrollY > lastScrollY && scrollY > 50) {
        header.style.transform = 'translateY(-5px)';
        header.style.boxShadow = '0 4px 12px rgba(74, 144, 226, 0.3)';
      } else {
        header.style.transform = 'translateY(0)';
        header.style.boxShadow = '0 2px 8px rgba(74, 144, 226, 0.2)';
      }
  
      lastScrollY = scrollY;
      ticking = false;
    };
  
    const requestTick = () => {
      if (!ticking) {
        requestAnimationFrame(updateHeader);
        ticking = true;
      }
    };
  
    // Добавляем обработчик скролла
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
      mainContent.addEventListener('scroll', requestTick, { passive: true });
    }
  
    // Очистка при размонтировании
    return () => {
      if (mainContent) {
        mainContent.removeEventListener('scroll', requestTick);
      }
    };
  };
  
  // Функция для расчета высоты заголовка
  export const getHeaderHeight = () => {
    const header = document.querySelector('.header');
    return header ? header.offsetHeight : 0;
  };
  
  // Функция для скролла к элементу с учетом заголовка
  export const scrollToElement = (elementId, offset = 20) => {
    const element = document.getElementById(elementId);
    const mainContent = document.querySelector('.main-content');
    
    if (element && mainContent) {
      const headerHeight = getHeaderHeight();
      const elementPosition = element.offsetTop - headerHeight - offset;
      
      mainContent.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };
  
  // Функция для получения текущей позиции скролла
  export const getScrollPosition = () => {
    const mainContent = document.querySelector('.main-content');
    return mainContent ? mainContent.scrollTop : 0;
  };
  
  // Функция для установки позиции скролла
  export const setScrollPosition = (position) => {
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
      mainContent.scrollTop = position;
    }
  };