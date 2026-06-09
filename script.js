// Assignment block
const app = document.querySelector("#app");
const itemCard = app.querySelector(".item-card"); //remove to clone later
const removeFromCartButton = itemCard.querySelector("[data-action = 'removefromcart']"); //remove to clone later
removeFromCartButton.remove();
itemCard.remove();

const itemsContainer = app.querySelector(".items-container");
const emptyArrayText = itemsContainer.querySelector(".empty-array-text");
emptyArrayText.remove();

const shoppingCart = app.querySelector(".shopping-cart");
const cartNumberHolder = shoppingCart.querySelector(".cart-number"); //remove to append later
cartNumberHolder.remove()

const outerOverlay = app.querySelector('.outer-overlay'); //remove to append later
outerOverlay.remove()
const innerOverlay = outerOverlay.querySelector(".inner-overlay");
const emptyCartArrayText = innerOverlay.querySelector('.empty-cart-text');
const cartItemTemplate = innerOverlay.querySelector('#cart-list-item-template');


// State
const state = {
    inventoryArray: [],
    cartArray: [],
    totalInventoryItems: 0,
    totalCartItems: 0
}

// render logic
function renderItems() {
    // clear all elements within container
    itemsContainer.replaceChildren();

    if (!state.totalInventoryItems) {
        itemsContainer.append(emptyArrayText);
        return;
    }

    // loop through inventory array and render accordingly
    for (let i = 0; i < state.inventoryArray.length; i++) {
        // clone card and grab sections of card
        const card = itemCard.cloneNode(true);
        const productName = card.querySelector(".product-name");
        const prodID = card.querySelector(".product-id");
        const removeButton = removeFromCartButton.cloneNode(true);
        const buttonsContainer = card.querySelector('.card-buttons-container');

        // write data from array to grabbed sections
        productName.textContent = state.inventoryArray[i].item_name;
        prodID.textContent = `ID: ${state.inventoryArray[i].product_Id}`;

        if (state.inventoryArray[i].addedToCart) {
            buttonsContainer.append(removeButton);
        } else if (!state.inventoryArray[i].addedToCart) {
            removeButton.remove();
        }

        // Assign card its id as dataset from inventory array
        card.dataset.id = state.inventoryArray[i].product_Id;

        // append card to container
        itemsContainer.append(card);
    }

    // -------------------CART ARRAY RENDERING------------------
    // clear all items withn inner overlay
    innerOverlay.replaceChildren();

    if (!state.totalCartItems) {
        innerOverlay.append(emptyCartArrayText);
        return
    }

    // loop through cart array
    for (let i = 0; i < state.cartArray.length; i++) {
        // clone cart item template and write data to it
        const itemTemplate = cartItemTemplate.content.cloneNode(true);
        const cardItem = itemTemplate.querySelector('.card');
        const itemTemplateProductID = itemTemplate.querySelector('.cart-item-product-id');
        const itemTemplateProductName = itemTemplate.querySelector('.cart-item-product-name');
        cardItem.dataset.id = state.cartArray[i].product_Id;
        itemTemplateProductID.textContent = `ID: ${state.cartArray[i].product_Id}`;
        itemTemplateProductName.textContent = state.cartArray[i].item_name;

        // apped to inner overlay
        innerOverlay.append(itemTemplate);
    }

}

function appendOrRemoveCartNumber() {
    if (!state.totalCartItems) {
        cartNumberHolder.remove();
        console.log("Removed");
    } else {
        shoppingCart.append(cartNumberHolder);
        console.log("Appended");
    }
}

function updateCartNumber() {
    cartNumberHolder.textContent = state.totalCartItems;
    appendOrRemoveCartNumber();
}

// general functions 
function generateProductID() {
    return Math.floor(Math.random() * 1000) + 100;
}


// actions map 
const actionsMap = {
    additem: (_, event) => {
        // prevent default form behaviour
        event.preventDefault();

        // grab input field 
        const inputField = app.querySelector("#add-item-input");
        if (!inputField.value) return; //guard clause

        // grab input field value and grnerate product id
        const itemName = inputField.value;
        const productId = generateProductID();

        // create item object and push to inventory array
        const itemObject = {};
        itemObject['item_name'] = itemName;
        itemObject['product_Id'] = productId;
        itemObject['addedToCart'] = false;
        state.inventoryArray.push(itemObject);
        state.totalInventoryItems += 1;

        // reset input field
        inputField.value = '';

        // render
        renderItems()
    },
    addtocart: (element) => {
        // grab product id from card
        const card = element.closest('[data-id]');
        const productId = Number(card.dataset.id);

        // clone remove button and append to button container
        const removeButton = removeFromCartButton.cloneNode(true);
        const buttonsContainer = card.querySelector('.card-buttons-container');

        // loop through inventory array
        for (let index = 0; index < state.inventoryArray.length; index++) {
            // grab item with matching ID
            if (state.inventoryArray[index].product_Id === productId) {
                if (state.inventoryArray[index].addedToCart) return;

                //set addedToCart as true, push into cart array and updateCartItems
                state.inventoryArray[index].addedToCart = true;
                state.cartArray.push(state.inventoryArray[index]);
                state.totalCartItems += 1;
            }
        }

        // append remove button to button container
        buttonsContainer.append(removeButton);

        // update cart number and re-render
        updateCartNumber();
        renderItems()
    },
    removefromcart: (element) => {
        // grab product id from card
        const card = element.closest('[data-id]');
        const productId = Number(card.dataset.id);

        // loop through cart array
        for (let index = 0; index < state.cartArray.length; index++) {
            // grab item with matching ID
            if (state.cartArray[index].product_Id === productId) {
                state.cartArray[index].addedToCart = false;
                state.cartArray.splice(index, 1);
                state.totalCartItems -= 1;
            }
            updateCartNumber();
            renderItems()
        }
    },
    openoverlay: () => {
        app.append(outerOverlay);
    },
    closeoverlay: () => {
        outerOverlay.remove()
    }
}

// Dispatcher
app.addEventListener('click', (event) => {
    const element = event.target.closest("[data-action]");
    if (!element) return //guard clause

    const action = element.dataset.action.toLowerCase();
    if (!actionsMap[action]) return //guard clause

    actionsMap[action](element, event);
})

renderItems();