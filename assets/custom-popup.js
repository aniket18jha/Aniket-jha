/*
custom-popup.js
- Vanilla JS quick view implementation
- Fetches product JSON from /products/:handle.js
- Renders title/price/description/variants
- Adds to cart via Shopify Ajax API
- Handles special rule: when selected variant has options Black + Medium, also add "soft-winter-jacket"
*/


(function(){
// Utility: fetch JSON for a product handle
function fetchProduct(handle){
return fetch('/products/' + handle + '.js').then(function(r){
if(!r.ok) throw new Error('Product fetch failed');
return r.json();
});
}


// Modal helpers
var modal = document.getElementById('custom-quickview-modal');
var modalContent = modal && modal.querySelector('.quickview-content');


function openModal(){
modal.setAttribute('aria-hidden','false');
document.documentElement.classList.add('quickview-open');
}
function closeModal(){
modal.setAttribute('aria-hidden','true');
document.documentElement.classList.remove('quickview-open');
modalContent.innerHTML = '';
}


// Build variant select elements
function buildVariantSelectors(product){
var container = document.createElement('div');
container.className = 'variant-selectors';


product.options.forEach(function(optionName, idx){
var wrapper = document.createElement('div');
wrapper.className = 'variant-row';
var label = document.createElement('label');
label.textContent = optionName;
var select = document.createElement('select');
select.dataset.optionIndex = idx;
product.variants.forEach(function(v){
var opt = document.createElement('option');
opt.value = v.id;
opt.text = v.options[idx];
select.appendChild(opt);
});
wrapper.appendChild(label);
wrapper.appendChild(select);
container.appendChild(wrapper);
});


})();