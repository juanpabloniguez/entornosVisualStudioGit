// Script simple para manejo mínimo del carrito (demo)
document.addEventListener('DOMContentLoaded', function(){
  // Actualiza año en el footer
  document.getElementById('year').textContent = new Date().getFullYear();
});

function addToCart(button){
  var card = button.closest('.card');
  if(!card) return;
  var name = card.dataset.name || 'Producto';
  var price = parseFloat(card.dataset.price) || 0;

  // contador simple en el DOM
  var countEl = document.getElementById('cart-count');
  var count = parseInt(countEl.textContent || '0', 10);
  count++;
  countEl.textContent = count;

  // Notificación temporal (toast simple)
  showToast(name + ' añadido al carrito — ' + price.toFixed(2) + ' €');
}

function showToast(message){
  var t = document.createElement('div');
  t.className = 'toast';
  t.textContent = message;
  document.body.appendChild(t);
  setTimeout(function(){ t.classList.add('visible'); }, 10);
  setTimeout(function(){ t.classList.remove('visible'); setTimeout(()=>t.remove(),300); }, 2500);
}
