fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?f=a")
  .then(res => res.json())
  .then(data => displayProduct(data.drinks));

const displayProduct = (products) => {
    const productContainer = document.getElementById("product-container");
    
    
     productContainer.innerHTML = "";
     
     if (products==null) {
        productContainer.innerHTML = `
                <h1 class="search-invalid">Your searched drink is not found</h1>
        `;
        return;
    }
    products.forEach((product) => {
        const div = document.createElement("div");
        div.classList.add("card");
        div.innerHTML = `
            <img class="cardimg" src="${product.strDrinkThumb}" alt="" />
            <h5>${product.strDrink}</h5>
            <p>Category: ${product.strCategory}</p>
            <p>Instructions: ${product.strInstructions.slice(0,15)}</p>
            <button class="cardbutton1" onclick="handleAddToCart('${product.strDrink}', '${product.strCategory}',this )">Add To Cart</button>
            <button class="cardbutton" onclick="showDetails('${product.idDrink}')">Details</button>
        `;
        productContainer.appendChild(div);
    });
};


const handleAddToCart = (name, category,buttonElement) => {
    const cartCount = document.getElementById("count").innerText;
    let convertedCount = parseInt(cartCount);

    if (convertedCount >= 7) {
        alert("You cannot add more than 7 items!");
        return;
    }

    convertedCount = convertedCount + 1;
    document.getElementById("count").innerText = convertedCount;

    const container = document.getElementById("cart-main-container");
    const div = document.createElement("div");
    div.classList.add("cart-info");
    div.innerHTML = `
        <p>${name}</p>
        <p>${category}</p>
    `;
    container.appendChild(div);

    buttonElement.innerText = "Already Selected";
    buttonElement.disabled = true;
    buttonElement.style.backgroundColor = "#6c757d";
    buttonElement.style.cursor = "not-allowed";
};


const showDetails = (id) => {
    
     fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
     .then(response => response.json())
      .then(data => da(data.drinks[0]));
     
     
     function da(drink) {
      console.log(drink);
      
    const modalBody = document.getElementById("modal-body");
    modalBody.innerHTML = `
        <img class="dimg" src="${drink.strDrinkThumb}" />
        <h3>${drink.strDrink}</h3>
        <p><b>Category:</b> ${drink.strCategory}</p>
        <p><b>Alcoholic:</b> ${drink.strAlcoholic}</p>
        <p><b>Glass:</b> ${drink.strGlass}</p>
        <p><b>Instructions:</b> ${drink.strInstructions}</p>
    `;
    const mo=document.getElementById("modal");
    mo.classList.remove("hidden");
   }
};


document.getElementById("search-btn").addEventListener("click", () => {
    const qu= document.getElementById("search-input").value;
    

    
    let enp = "";

    if (qu.length == 1) 
    {
        
        enp = `https://www.thecocktaildb.com/api/json/v1/1/search.php?f=${qu}`;
    } 
    else 
    {
        
        enp = `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${qu}`;
    }
    

    fetch(enp)
        .then(res => res.json())
        .then(data => {
            displayProduct(data.drinks);
        })

});
 


document.getElementById("close-modal").addEventListener("click", () => {
    const cm=document.getElementById("modal");
    cm.classList.add("hidden");
});