// Order management JavaScript
let orderItems = {};

// Initialize the order system
document.addEventListener('DOMContentLoaded', function() {
    updateOrderSummary();
    
    // Add form submission handler
    document.getElementById('order-form').addEventListener('submit', handleOrderSubmission);
});

// Adjust quantity for a dish
function adjustQuantity(dishName, change) {
    const currentQty = orderItems[dishName] || 0;
    const newQty = Math.max(0, currentQty + change);
    
    if (newQty === 0) {
        delete orderItems[dishName];
    } else {
        orderItems[dishName] = newQty;
    }
    
    updateQuantityDisplay(dishName, newQty);
    updateOrderSummary();
    updateCardSelection(dishName, newQty > 0);
}

// Update the quantity display on the card
function updateQuantityDisplay(dishName, quantity) {
    const qtyElement = document.getElementById(`qty-${dishName}`);
    if (qtyElement) {
        qtyElement.textContent = quantity;
    }
}

// Update card visual selection state
function updateCardSelection(dishName, isSelected) {
    const card = document.querySelector(`[data-dish="${dishName}"]`);
    if (card) {
        if (isSelected) {
            card.classList.add('selected');
        } else {
            card.classList.remove('selected');
        }
    }
}

// Update the order summary panel
function updateOrderSummary() {
    const orderItemsContainer = document.getElementById('order-items');
    const totalAmountElement = document.getElementById('total-amount');
    
    // Clear current items
    orderItemsContainer.innerHTML = '';
    
    let total = 0;
    
    // Add each item to the summary
    Object.keys(orderItems).forEach(dishName => {
        const quantity = orderItems[dishName];
        const card = document.querySelector(`[data-dish="${dishName}"]`);
        const price = parseFloat(card.dataset.price);
        const itemTotal = price * quantity;
        total += itemTotal;
        
        const itemElement = document.createElement('div');
        itemElement.className = 'order-item';
        itemElement.innerHTML = `
            <div class="item-info">
                <span class="item-name">${dishName}</span>
                <span class="item-price">$${price.toFixed(2)}</span>
            </div>
            <div class="item-quantity">Qty: ${quantity}</div>
            <div class="item-total">$${itemTotal.toFixed(2)}</div>
        `;
        
        orderItemsContainer.appendChild(itemElement);
    });
    
    // Update total
    totalAmountElement.textContent = total.toFixed(2);
    
    // Show/hide clear button
    const clearBtn = document.querySelector('.clear-btn');
    if (Object.keys(orderItems).length === 0) {
        clearBtn.style.display = 'none';
    } else {
        clearBtn.style.display = 'block';
    }
}

// Clear all items from order
function clearOrder() {
    orderItems = {};
    
    // Reset all quantity displays
    document.querySelectorAll('.quantity').forEach(qty => {
        qty.textContent = '0';
    });
    
    // Remove selection from all cards
    document.querySelectorAll('.selectable-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    updateOrderSummary();
}

// Handle form submission
async function handleOrderSubmission(event) {
    event.preventDefault();
    
    // Validate that there are items in the order
    if (Object.keys(orderItems).length === 0) {
        showToast('Please select at least one item to order!', 'error');
        return;
    }
    
    // Get form data
    const formData = new FormData(event.target);
    const orderData = {
        customer_name: formData.get('customer_name'),
        contact_info: formData.get('contact_info'),
        delivery_address: formData.get('delivery_address'),
        delivery_method: formData.get('delivery_method'),
        payment_method: formData.get('payment_method'),
        special_instructions: formData.get('special_instructions'),
        order_items: JSON.stringify(orderItems),
        total_amount: calculateTotal()
    };
    
    try {
        // Submit order to backend
        const response = await fetch('/api/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(orderData)
        });
        
        if (response.ok) {
            showToast('Order successfully placed! We\'ll prepare your magical feast.', 'success');
            clearOrder();
            event.target.reset();
        } else {
            throw new Error('Failed to submit order');
        }
    } catch (error) {
        console.error('Error submitting order:', error);
        showToast('Failed to place order. Please try again.', 'error');
    }
}

// Calculate total amount
function calculateTotal() {
    let total = 0;
    Object.keys(orderItems).forEach(dishName => {
        const card = document.querySelector(`[data-dish="${dishName}"]`);
        const price = parseFloat(card.dataset.price);
        total += price * orderItems[dishName];
    });
    return total;
}

// Show toast notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    // Auto-hide after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
