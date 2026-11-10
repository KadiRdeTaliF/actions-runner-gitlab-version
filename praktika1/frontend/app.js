fetch('/api/items')
  .then(r => r.json())
  .then(items => {
    document.getElementById('list').innerHTML =
      items.map(i => `<li>${i.id}: ${i.name}</li>`).join('');
  });