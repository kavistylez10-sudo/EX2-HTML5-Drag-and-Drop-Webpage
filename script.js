/**
 * EX-2: HTML5 Native Drag and Drop API Handler
 * Events: dragstart, dragend, dragover, dragenter, dragleave, drop
 */

let draggedElementId = null;

function logEvent(message, type = 'info') {
  const logTerminal = document.getElementById('eventLogs');
  if (!logTerminal) return;
  const time = new Date().toLocaleTimeString();
  const entry = document.createElement('div');
  entry.className = `log-entry ${type}`;
  entry.textContent = `[${time}] ${message}`;
  logTerminal.appendChild(entry);
  logTerminal.scrollTop = logTerminal.scrollHeight;
}

function clearEventLogs() {
  const logTerminal = document.getElementById('eventLogs');
  if (logTerminal) {
    logTerminal.innerHTML = '<div class="log-entry system">[SYSTEM]: Event logs cleared.</div>';
  }
}

// 1. Drag Start: Triggered when user starts dragging an item
function handleDragStart(event) {
  draggedElementId = event.currentTarget.id;
  event.currentTarget.classList.add('dragging');
  
  // Set data to be transferred
  event.dataTransfer.setData('text/plain', draggedElementId);
  event.dataTransfer.effectAllowed = 'move';
  
  const itemName = event.currentTarget.getAttribute('data-name');
  logEvent(`EVENT: dragstart fired for "${itemName}" (ID: ${draggedElementId})`, 'dragstart');
}

// 2. Drag End: Triggered when dragging finishes (successful or cancelled)
function handleDragEnd(event) {
  event.currentTarget.classList.remove('dragging');
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('drag-over'));
}

// 3. Drag Over: Necessary to allow drop by preventing default behavior
function handleDragOver(event) {
  event.preventDefault();
  event.dataTransfer.dropEffect = 'move';
}

// 4. Drag Enter: Visual feedback when hovering over a drop target
function handleDragEnter(event) {
  event.preventDefault();
  const targetPanel = document.getElementById('dropTarget');
  if (targetPanel) {
    targetPanel.classList.add('drag-over');
  }
}

// 5. Drag Leave: Remove visual feedback when leaving drop target
function handleDragLeave(event) {
  const targetPanel = document.getElementById('dropTarget');
  if (targetPanel && !targetPanel.contains(event.relatedTarget)) {
    targetPanel.classList.remove('drag-over');
  }
}

// 6. Drop into Target Zone (Cart / Workspace)
function handleDropToTarget(event) {
  event.preventDefault();
  const targetPanel = document.getElementById('dropTarget');
  if (targetPanel) targetPanel.classList.remove('drag-over');

  const id = event.dataTransfer.getData('text/plain') || draggedElementId;
  const element = document.getElementById(id);
  const cartContainer = document.getElementById('cartContainer');
  const emptyState = document.getElementById('emptyState');

  if (element && cartContainer) {
    if (emptyState) emptyState.style.display = 'none';
    cartContainer.appendChild(element);
    
    const itemName = element.getAttribute('data-name');
    logEvent(`EVENT: drop fired! "${itemName}" moved to Workspace Cart.`, 'drop');
    updateStats();
  }
}

// 7. Drop back to Source Inventory
function handleDropToSource(event) {
  event.preventDefault();
  const id = event.dataTransfer.getData('text/plain') || draggedElementId;
  const element = document.getElementById(id);
  const inventoryContainer = document.getElementById('inventoryContainer');

  if (element && inventoryContainer) {
    inventoryContainer.appendChild(element);
    const itemName = element.getAttribute('data-name');
    logEvent(`EVENT: drop fired! "${itemName}" returned to Inventory.`, 'drop');
    updateStats();
  }
}

// Update counts, empty state, and total price calculation
function updateStats() {
  const inventoryContainer = document.getElementById('inventoryContainer');
  const cartContainer = document.getElementById('cartContainer');
  const emptyState = document.getElementById('emptyState');

  const inventoryItems = inventoryContainer ? inventoryContainer.querySelectorAll('.drag-item').length : 0;
  const cartElements = cartContainer ? cartContainer.querySelectorAll('.drag-item') : [];
  const cartCount = cartElements.length;

  document.getElementById('inventoryCount').textContent = `${inventoryItems} Items Available`;
  document.getElementById('cartCount').textContent = `${cartCount} Items`;
  document.getElementById('summaryCount').textContent = cartCount;

  if (cartCount === 0 && emptyState) {
    emptyState.style.display = 'flex';
  } else if (emptyState) {
    emptyState.style.display = 'none';
  }

  let totalValue = 0;
  cartElements.forEach(item => {
    const price = parseInt(item.getAttribute('data-price'), 10) || 0;
    totalValue += price;
  });

  document.getElementById('summaryTotal').textContent = `₹${totalValue.toLocaleString('en-IN')}`;
}

// Reset all items back to Inventory
function resetAllItems() {
  const inventoryContainer = document.getElementById('inventoryContainer');
  const cartContainer = document.getElementById('cartContainer');
  if (!inventoryContainer || !cartContainer) return;

  const droppedItems = cartContainer.querySelectorAll('.drag-item');
  droppedItems.forEach(item => {
    inventoryContainer.appendChild(item);
  });

  logEvent(`ACTION: Reset all items back to Inventory`, 'system');
  updateStats();
}

// Confirm Selection
function checkoutItems() {
  const cartContainer = document.getElementById('cartContainer');
  const cartElements = cartContainer ? cartContainer.querySelectorAll('.drag-item') : [];
  if (cartElements.length === 0) {
    alert('Your workspace cart is empty. Drag some items first!');
    return;
  }
  const total = document.getElementById('summaryTotal').textContent;
  alert(`Success! You have selected ${cartElements.length} items with a total value of ${total}.`);
  logEvent(`ACTION: User confirmed workspace selection of ${cartElements.length} items (${total})`, 'system');
}

// Initialize stats on load
document.addEventListener('DOMContentLoaded', () => {
  updateStats();
});
