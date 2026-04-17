
let cart = [];

const savedCart = localStorage.getItem("cart"); 

if (savedCart) {
    cart = JSON.parse(savedCart); 
    renderCart();
}


const filterSelect = document.querySelector('#filter');
const products = document.querySelectorAll('.product');

filterSelect.addEventListener('change', () => {
    const selected = filterSelect.value;
    products.forEach(product => {
        if (selected === 'all' || product.dataset.category === selected) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
});


const addButtons = document.querySelectorAll('.add-btn');


addButtons.forEach(button => {
    button.addEventListener('click', () => {
        
        const name = button.dataset.name;
        const price = Number(button.dataset.price);
        
        
        cart.push({ name, price });
        
        
        renderCart();
    });
});


const calculateTotal = () => {
    let total = 0;
    cart.forEach(item => total += item.price);
    return total;
};


const renderCart = () => {
    const cartDiv = document.querySelector('#cart-items');
    const totalSpan = document.querySelector('#cart-total');
    
    
    while (cartDiv.firstChild) {
        cartDiv.removeChild(cartDiv.firstChild);
    }
    
    
    cart.forEach((item, index) => {
        
        const itemDiv = document.createElement('div');
        
        
        itemDiv.textContent = `${item.name} - ${item.price} руб. `;
        
        
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Удалить';
        removeBtn.dataset.index = index;
        
        
        removeBtn.addEventListener('click', () => {
            cart.splice(index, 1); 
            renderCart();           
        });
        
        itemDiv.appendChild(removeBtn);
        cartDiv.appendChild(itemDiv);
    });
    
    
    totalSpan.textContent = `Итого: ${calculateTotal()} руб.`;

    localStorage.setItem("cart", JSON.stringify(cart));
};


const checkoutBtn = document.querySelector('#checkout');
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Корзина пуста');
    } else {
        alert('Оплата прошла успешно!');
        cart = [];           
        renderCart();        
    }
});

