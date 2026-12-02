  // Show only purchased grandmas in rows above and to the right of the cookie.
  function renderOwnedBuildings() {
    const grandmas = Array.from(
      { length: state.buildings.grandma || 0 },
      () => buildings.find((item) => item.id === 'grandma')
    );
    const key = String(grandmas.length);
    if (key === renderedOwnedKey) return;

    const fragment = document.createDocumentFragment();
    for (const item of grandmas) {
      const icon = document.createElement('span');
      icon.className = 'owned-building owned-building-grandma';
      icon.textContent = item.icon;
      icon.title = item.name;
      icon.setAttribute('aria-label', item.name);
      fragment.appendChild(icon);
    }
    ownedBuildingsEl.replaceChildren(fragment);
    renderedOwnedKey = key;
  }
