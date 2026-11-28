
'use strict';

// Grid configuration.
const gridConfiguration = {
  left: {
    elementId: 'left-grid',
    label: 'Left',
    nextIndex: 1,
  },
  right: {
    elementId: 'right-grid',
    label: 'Right',
    nextIndex: 1,
  },
};

// DOM references.
const statusElement = document.getElementById('grid-status');
const controlsElement = document.querySelector('.grid-controls');

// Initialise grid counters based on existing elements.
Object.values(gridConfiguration).forEach((configuration) => {
  const grid = document.getElementById(configuration.elementId);

  configuration.nextIndex = grid.children.length + 1;
});

// Update the remove button according to the grid contents.
function updateRemoveButton(gridName) {
  const configuration = gridConfiguration[gridName];
  const grid = document.getElementById(configuration.elementId);
  const removeButton = controlsElement.querySelector(
    `[data-grid="${gridName}"][data-action="remove"]`,
  );

  removeButton.disabled = grid.children.length === 0;
}

// Announce changes to assistive technologies.
function announceChange(message) {
  statusElement.textContent = message;
}

// Add an element to the selected grid.
function addGridItem(gridName) {
  const configuration = gridConfiguration[gridName];
  const grid = document.getElementById(configuration.elementId);

  const item = document.createElement('li');

  item.className = 'grid-item';
  item.textContent = `${configuration.label} ${configuration.nextIndex}`;

  grid.appendChild(item);

  configuration.nextIndex += 1;

  updateRemoveButton(gridName);

  announceChange(`${item.textContent} added to ${configuration.label} Grid.`);
}

// Remove the last element from the selected grid.
function removeGridItem(gridName) {
  const configuration = gridConfiguration[gridName];
  const grid = document.getElementById(configuration.elementId);

  if (grid.children.length === 0) {
    return;
  }

  const removedItem = grid.lastElementChild.textContent;

  grid.lastElementChild.remove();

  updateRemoveButton(gridName);

  announceChange(`${removedItem} removed from ${configuration.label} Grid.`);
}

// Handle all grid control interactions.
controlsElement.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-grid][data-action]');

  if (!button || !controlsElement.contains(button)) {
    return;
  }

  const { grid, action } = button.dataset;

  if (!Object.hasOwn(gridConfiguration, grid)) {
    return;
  }

  if (action === 'add') {
    addGridItem(grid);
  }

  if (action === 'remove') {
    removeGridItem(grid);
  }
});

// Initialise button states.
Object.keys(gridConfiguration).forEach(updateRemoveButton);
