document.addEventListener('DOMContentLoaded', function() {
    // Элементы DOM
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    const cartButton = document.getElementById('cartButton');
    const cartModal = document.getElementById('cartModal');
    const closeCart = document.getElementById('closeCart');
    const continueShopping = document.getElementById('continueShopping');
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    const checkoutButton = document.getElementById('checkout');
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const contactForm = document.getElementById('contactForm');
    const productModal = document.getElementById('productModal');
    const closeProduct = document.getElementById('closeProduct');
    const productModalTitle = document.getElementById('productModalTitle');
    const productModalBody = document.getElementById('productModalBody');
    const viewDetailsButtons = document.querySelectorAll('.view-details');

    // Корзина
    let cart = JSON.parse(localStorage.getItem('soapStoneCart')) || [];

    // Данные товаров для модального окна
    const productData = {
        'lavender-soap': {
            title: 'Лавандовое мыло',
            price: '350 ₽',
            description: 'Натуральное мыло ручной работы с успокаивающим ароматом лаванды. Идеально подходит для чувствительной кожи, бережно очищает и увлажняет.',
            composition: 'Оливковое масло, кокосовое масло, масло ши, эфирное масло лаванды, дистиллированная вода, щелочь',
            usage: 'Идеально подходит для ежедневного умывания лица и тела. Особенно рекомендовано для чувствительной и склонной к раздражениям коже.',
            weight: '100 г',
            shelfLife: '12 месяцев'
        },
        'citrus-soap': {
            title: 'Цитрусовое мыло',
            price: '350 ₽',
            description: 'Освежающее мыло с эфирными маслами апельсина, лимона и грейпфрута. Бодрит и тонизирует кожу, идеально для утреннего умывания.',
            composition: 'Оливковое масло, кокосовое масло, касторовое масло, эфирные масла цитрусов, дистиллированная вода, щелочь',
            usage: 'Отлично подходит для жирной и комбинированной кожи. Используйте для утреннего умывания для бодрящего эффекта.',
            weight: '100 г',
            shelfLife: '12 месяцев'
        },
        'lavender-vanilla-diffuser': {
            title: 'Диффузор «Лаванда и ваниль»',
            price: '1200 ₽',
            description: 'Уютный аромат для дома, сочетающий цветочные ноты лаванды со сладковатой ванилью. Создает атмосферу спокойствия и уюта.',
            composition: 'Натуральные эфирные масла, дистиллированная вода, растительный глицерин',
            usage: 'Установите в помещении площадью до 20 м². Меняйте тростниковые палочки каждые 2-3 месяца.',
            volume: '60 мл',
            duration: '2-3 месяца'
        }, 
        'Tobacco & Cardamon-diffuser': {
            title: 'Диффузор «Tobacco & Cardamon»',
            price: '1200 ₽',
            description: 'Нежный запах, будто создан для весенних дней. Он как прогулка по утреннему цветущему парку.',
            composition: 'Тяжелый и насыщенные ноты табака гармонично разбавлены пряными акцентами кардамона. Сочетание табака и пряности звучит свежо, ненавязчиво, вкусно.',
            usage: 'Установите в помещении площадью до 20 м². Меняйте тростниковые палочки каждые 2-3 месяца.',
            volume: '60 мл',
            duration: '2-3 месяца'
        },


        // Добавьте остальные товары по аналогии
    };

    // Функция открытия модального окна товара
function openProductModal(productId) {
    const product = productData[productId];
    if (product) {
        productModalTitle.textContent = product.title;
        
        // Получаем изображение из карточки товара
        const productCard = document.querySelector(`[data-product="${productId}"]`).closest('.product-card');
        const productImageSrc = productCard.querySelector('.product-img').src;
        
        productModalBody.innerHTML = `
            <div class="product-details">
                <div class="product-details-image">
                    <img src="${productImageSrc}" alt="${product.title}" class="product-modal-img">
                </div>
                <div class="product-details-info">
                    <h3>${product.title}</h3>
                    <div class="product-details-price">${product.price}</div>
                    <div class="product-description">
                        <p>${product.description}</p>
                    </div>
                    <div class="product-composition">
                        <h4>Состав:</h4>
                        <p>${product.composition}</p>
                    </div>
                    <div class="product-usage">
                        <h4>Применение:</h4>
                        <p>${product.usage}</p>
                    </div>
                    ${product.weight ? `<div class="product-specs"><strong>Вес:</strong> ${product.weight}</div>` : ''}
                    ${product.volume ? `<div class="product-specs"><strong>Объем:</strong> ${product.volume}</div>` : ''}
                    ${product.shelfLife ? `<div class="product-specs"><strong>Срок годности:</strong> ${product.shelfLife}</div>` : ''}
                    ${product.duration ? `<div class="product-specs"><strong>Длительность аромата:</strong> ${product.duration}</div>` : ''}
                    <div class="product-modal-actions">
                        <button class="add-to-cart" data-id="${getProductIdByTitle(product.title)}" data-name="${product.title}" data-price="${product.price.replace(' ₽', '')}">
                            Добавить в корзину
                        </button>
                    </div>
                </div>
            </div>
        `;


 // Добавляем обработчик для кнопки в модальном окне
        const modalAddToCart = productModalBody.querySelector('.add-to-cart');
        if (modalAddToCart) {
            modalAddToCart.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                const name = this.getAttribute('data-name');
                const price = this.getAttribute('data-price');
                addToCart(id, name, price);
            });
        }

        productModal.style.display = 'flex';
    }
}

    // Вспомогательная функция для получения ID товара по названию
    function getProductIdByTitle(title) {
        const products = {
            'Лавандовое мыло': '1',
            'Цитрусовое мыло': '2',
            'Диффузор «Лаванда и ваниль»': '3',
            'Диффузор «Tobacco & Cardamon»': '4',


            


            // Добавьте остальные товары
        };
        return products[title] || '1';
    }

    // Обработчики для кнопок "Подробнее"
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation(); // Предотвращаем всплытие события
            const productId = this.getAttribute('data-product');
            openProductModal(productId);
        });
    });

    // Обработчики для клика по карточке товара
    productCards.forEach(card => {
        card.addEventListener('click', function() {
            const productName = this.querySelector('h3').textContent;
            // Можно добавить логику для открытия модального окна при клике на всю карточку
        });
    });

    // Закрытие модального окна товара
    closeProduct.addEventListener('click', function() {
        productModal.style.display = 'none';
    });

    window.addEventListener('click', function(event) {
        if (event.target === productModal) {
            productModal.style.display = 'none';
        }
    });

    // Остальной код корзины и фильтрации остается без изменений
    // ... (функции filterProducts, updateCart, renderCartItems, addToCart и т.д.)

    // Функция фильтрации товаров
    function filterProducts(category) {
        productCards.forEach(card => {
            if (category === 'all' || card.getAttribute('data-category') === category) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }

    // Обработчики событий для кнопок фильтрации
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            const filterValue = this.getAttribute('data-filter');
            filterProducts(filterValue);
        });
    });

    // Функции корзины (остаются без изменений)
    function updateCart() {
        localStorage.setItem('soapStoneCart', JSON.stringify(cart));
        const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalCount;
        renderCartItems();
        updateCartTotal();
    }

    function renderCartItems() {
        if (cart.length === 0) {
            cartItems.innerHTML = '<div class="empty-cart">Корзина пуста</div>';
            return;
        }
        
        cartItems.innerHTML = '';
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price} ₽</div>
                </div>
                <div class="cart-item-controls">
                    <button class="quantity-btn minus" data-id="${item.id}">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn plus" data-id="${item.id}">+</button>
                    <button class="remove-btn" data-id="${item.id}">Удалить</button>
                </div>
            `;
            cartItems.appendChild(cartItem);
        });
        
        document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                decreaseQuantity(id);
            });
        });
        
        document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                increaseQuantity(id);
            });
        });
        
        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                removeFromCart(id);
            });
        });
    }

    function updateCartTotal() {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = total;
    }

    function addToCart(id, name, price) {
        const existingItem = cart.find(item => item.id === id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: id,
                name: name,
                price: parseInt(price),
                quantity: 1
            });
        }
        
        updateCart();
        showNotification(`Товар "${name}" добавлен в корзину`);
    }

    function increaseQuantity(id) {
        const item = cart.find(item => item.id === id);
        if (item) {
            item.quantity += 1;
            updateCart();
        }
    }

    function decreaseQuantity(id) {
        const item = cart.find(item => item.id === id);
        if (item) {
            if (item.quantity > 1) {
                item.quantity -= 1;
            } else {
                removeFromCart(id);
                return;
            }
            updateCart();
        }
    }

    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        updateCart();
        showNotification('Товар удален из корзины');
    }

    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #8B7355;
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            z-index: 1001;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            transform: translateX(150%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(150%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    // Обработчики для кнопок "В корзину"
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const id = this.getAttribute('data-id');
            const name = this.getAttribute('data-name');
            const price = this.getAttribute('data-price');
            addToCart(id, name, price);
        });
    });

    // Управление модальным окном корзины
    cartButton.addEventListener('click', function() {
        cartModal.style.display = 'flex';
    });

    closeCart.addEventListener('click', function() {
        cartModal.style.display = 'none';
    });

    continueShopping.addEventListener('click', function() {
        cartModal.style.display = 'none';
    });

    window.addEventListener('click', function(event) {
        if (event.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });

    // Оформление заказа
    checkoutButton.addEventListener('click', function() {
        if (cart.length === 0) {
            alert('Корзина пуста');
            return;
        }
        
        const message = `Здравствуйте! Я хочу оформить заказ:%0A%0A${cart.map(item => 
            `- ${item.name} (${item.quantity} шт.) - ${item.price * item.quantity} ₽`
        ).join('%0A')}%0A%0AИтого: ${cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)} ₽`;
        
        window.open(`https://wa.me/79313152668?text=${message}`, '_blank');
    });

    // Обработка формы обратной связи
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Сообщение отправлено! Я свяжусь с вами в ближайшее время.');
            contactForm.reset();
        });
    }

    // Плавная прокрутка
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Инициализация
    filterProducts('all');
    updateCart();
    
    productCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
});