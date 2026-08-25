# EX-2: Interactive Webpage using HTML5 Drag and Drop API

## Aim
To design and implement an interactive web application that demonstrates the native **HTML5 Drag and Drop API** for transferring, organizing, and calculating items between distinct DOM containers with real-time feedback and state tracking.

---

## Objectives
1. Implement the `draggable="true"` attribute on DOM elements.
2. Master the core HTML5 Drag and Drop event listeners:
   - `ondragstart`
   - `ondragend`
   - `ondragover`
   - `ondragenter`
   - `ondragleave`
   - `ondrop`
3. Use the `DataTransfer` object (`setData()`, `getData()`, `effectAllowed`, `dropEffect`) to transfer element identifiers across drop zones.
4. Dynamically update DOM tree elements, calculate totals, and log events in real time.

---

## System Requirements
- **Operating System:** Windows / Linux / macOS
- **Browser:** Google Chrome / Mozilla Firefox / Microsoft Edge
- **Code Editor:** VS Code / Antigravity IDE / Notepad++

---

## Algorithm / Procedure
1. **HTML Layout Definition:**
   - Create two primary panels: **Source Panel (Available Inventory)** and **Target Panel (Selected Workspace Cart)**.
   - Attach `ondragover` and `ondrop` handlers to both panels so items can be dragged back and forth.
2. **Draggable Items Setup:**
   - Define draggable item cards with `draggable="true"` and `ondragstart="handleDragStart(event)"`.
   - Store metadata (item name, price, category) in HTML5 data attributes (`data-name`, `data-price`).
3. **Drag & Drop JavaScript Logic:**
   - In `handleDragStart()`: Extract the element `id` and set `event.dataTransfer.setData('text/plain', id)`.
   - In `handleDragOver()`: Call `event.preventDefault()` to allow dropping.
   - In `handleDropToTarget()`: Retrieve the element ID using `event.dataTransfer.getData()`, append the element to the target container, and recompute total value and item count.
4. **Visual Feedback & Event Logging:**
   - Add/remove CSS classes on dragenter and dragleave to highlight active drop zones.
   - Print lifecycle events (`dragstart`, `drop`, `reset`) to a real-time monitor panel.
5. **Execution:**
   - Open `index.html` in a web browser to test dragging items between inventory and cart.

---

## Source Code & File Structure
```
EX2-HTML5-Drag-and-Drop-Webpage/
├── index.html       # Webpage structure with Inventory & Drop Zone panels
├── style.css        # Modern dark-theme styling, animations, and drop target indicators
├── script.js        # HTML5 Drag & Drop event handlers, DOM manipulation & stats calculator
└── README.md        # Lab record documentation & viva questions
```

---

## Sample Input & Output
- **Interaction:**
  - Drag `MacBook Pro M3 (₹1,49,990)` and `Sony WH-1000XM5 (₹26,990)` from Inventory into the Workspace Cart.
- **Output:**
  - Items are visually removed from Inventory and rendered inside the Cart.
  - Drop zone highlights in green upon hover.
  - Live statistics update: **2 Items**, Total Value: **₹1,76,980**.
  - Real-time Event Monitor logs `dragstart` and `drop` events with timestamps.

---

## Viva Voce / Lab Review Questions

1. **What is the purpose of `event.preventDefault()` in the `dragover` event handler?**
   - By default, browsers prevent dropping data onto other HTML elements. Calling `event.preventDefault()` in `dragover` overrides the default behavior to allow a valid drop operation.

2. **What methods and properties are provided by the `DataTransfer` object?**
   - `setData(format, data)`: Stores data to be dragged.
   - `getData(format)`: Retrieves the transferred data during a drop.
   - `clearData()`: Clears stored data.
   - `effectAllowed` & `dropEffect`: Control drag-and-drop cursor indicators (copy, move, link).

3. **Which HTML attribute makes an element draggable?**
   - The `draggable="true"` boolean attribute.

4. **Can items be dragged between multiple drop zones?**
   - Yes, by assigning `dragover` and `drop` event listeners to multiple container elements and updating the parent node with `appendChild()`.

---

## Result
The interactive HTML5 Drag and Drop webpage was designed and verified successfully.
