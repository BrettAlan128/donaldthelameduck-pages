/* Falling King shirt picker: color buttons filter the size list, price and photos.
   Without this script the size list shows every color and still works. */
(() => {
  const card = document.querySelector('[data-fk-shirt]');
  if (!card) return;
  const colors = card.querySelector('[data-fk-colors]');
  const radios = [...colors.querySelectorAll('input')];
  const select = card.querySelector('select');
  const price = card.querySelector('[data-fk-price]');
  const fromPrice = price.innerHTML;
  const photos = [...card.querySelectorAll('[data-white]')].map((img) => ({ img, gray: img.src, white: img.dataset.white, alt: img.alt }));
  const groups = new Map([...select.querySelectorAll('optgroup')].map((g) => [g.label, [...g.children]]));
  const sizeOf = (option) => option.textContent.split(' · ')[0];

  const showPrice = () => {
    const amount = select.selectedOptions[0] && select.selectedOptions[0].dataset.price;
    price.innerHTML = amount ? `$${amount} <small>USD</small>` : fromPrice;
  };
  const showColor = () => {
    const color = radios.find((radio) => radio.checked).value;
    const wanted = select.value ? sizeOf(select.selectedOptions[0]) : '';
    select.replaceChildren(select.options[0], ...groups.get(color));
    const same = groups.get(color).find((option) => sizeOf(option) === wanted && !option.disabled);
    select.value = same ? same.value : '';
    photos.forEach(({ img, gray, white, alt }) => {
      img.src = color === 'White' ? white : gray;
      img.alt = color === 'White' ? alt.replace('heather gray', 'white') : alt;
    });
    showPrice();
  };

  radios.forEach((radio) => { radio.name = 'fk-color'; radio.setAttribute('form', 'fk-none'); radio.addEventListener('change', showColor); });
  select.addEventListener('change', showPrice);
  window.addEventListener('pageshow', showColor);
  card.querySelector('[data-fk-size-label]').textContent = 'Size';
  colors.hidden = false;
  showColor();
})();
