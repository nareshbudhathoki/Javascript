let bagItemObjects;
onLoad();

function onLoad(){
  loadBagItemsObjects(); 
  displayBagItems();
  displayBagSummary();
  displayBagIcons();
}

function displayBagSummary(){
  let bagSummaryElement = document.querySelector(".bag-summary");
  let totalItems = bagItemObjects.length;
  let totalMRP = 0;
  let totalDiscount = 0;
  const CONVENIENCE_FEE = 99;
  bagItemObjects.forEach(item => {
    totalMRP = totalMRP + item.original_price;
    totalDiscount = totalDiscount + (item.original_price - item.current_price);
  });
  let finalPayment = totalMRP - totalDiscount + CONVENIENCE_FEE;

  bagSummaryElement.innerHTML = `
   <div class="bag-details-container">
            <div class="price-header">PRICE DETAILS (${totalItems} item) </div>
            <div class="price-item">
              <span class="price-item-tag">Total Price</span>
              <span class="price-item-value">${totalMRP}</span>
            </div>
            <div class="price-item">
              <span class="price-item-tag">Discount on MRP</span>
              <span class="price-item-value priceDetail-base-discount">-Rs ${totalDiscount}</span>
            </div>
            <div class="price-item">
              <span class="price-item-tag">Convenience Fee</span>
              <span class="price-item-value">Rs ${CONVENIENCE_FEE}</span>
            </div>
            <hr>
            <div class="price-footer">
              <span class="price-item-tag">Total Amount</span>
              <span class="price-item-value">Rs ${finalPayment}</span>
            </div>
          </div>
          <button class="btn-place-order">
            <div class="css-xjhrni">PLACE ORDER</div>
          </button>
          `;
}


function loadBagItemsObjects(){

  bagItemObjects = bagItems.map(itemId => {
    for(let i = 0; i < items.length; i++){
      if(items[i].id == itemId){
        return items[i];  
      }
    }
  });
}
function displayBagItems(){
  let containerElement = document.querySelector(".bag-items-container");
  let innerHTML = '';
  bagItemObjects.forEach(item => {
    innerHTML = innerHTML + generateItemHTML(item);
  } );
  containerElement.innerHTML = innerHTML; 
  // containerElement.innerHTML = 
}
function removeFromBag(itemId){
  bagItems =  bagItems.filter(bagItemId => bagItemId != itemId);
  localStorage.setItem("bagItems", JSON.stringify(bagItems));
  loadBagItemsObjects();
  displayBagItems();
  displayBagIcons();
  displayBagSummary();
}

function generateItemHTML(item){
  return `
            <div class="bag-item-container">
            <div class="item-left-part">
              <img class="bag-item-img" src="../${item.image}">
            </div>
            <div class="item-right-part">
              <div class="company">${item.company}</div>
              <div class="item-name">${item.item_name}</div>
              <div class="price-container">
                <span class="current-price">${item.current_price}</span>
                <span class="original-price">${item.original_price}</span>
                <span class="discount-percentage">(${item.discount_percentage}% OFF)</span>
              </div>
              <div class="return-period">
                <span class="return-period-days">${item.return_period}</span> return available
              </div>
              <div class="delivery-details">
                Delivery by
                <span class="delivery-details-days">${item.delivery_date}</span>
              </div>
            </div>

            <div class="remove-from-cart" onclick ="removeFromBag(${item.id});">X</div>
          </div>
          `;
}