function LoadCategories(){

    fetch(`https://fakestoreapi.com/products/categories`)

    .then(function(response){

        return response.json();

    })

    .then(function(categories){

        categories.unshift("all");

        categories.map(function(category){

             var option = document.createElement("option");

             option.text = category.toUpperCase();

             option.value = category;

             document.getElementById("lstCategories").appendChild(option);

        })

    })

}



function LoadProducts(url){

    document.querySelector("main").innerHTML = "";

    fetch(url)

    .then(function(response){

        return response.json();

    })

    .then(function(products){

         products.map(function(product){

              var div = document.createElement("div");

              div.className = "card m-2 p-2";

              div.style.width = "200px";

              div.innerHTML = `

                 <img src=${product.image} class="card-img-top" height="120">

                 <div class="card-header overflow-auto" style="height:100px">

                    ${product.title}

                 </div>

                 <div class="card-body">

                    <dl>

                      <dt>Price</dt>

                      <dd>${product.price}</dd>

                      <dt>Rating</dt>

                      <dd>${product.rating.rate} <span class="bi bi-star-fill text-success"></span></dd>

                    </dl>

                 </div>

                 <div class="card-footer">

                   <button onclick="AddClick(${product.id})" class="btn bi bi-cart4 btn-warning w-100"> Add to Cart </button>

                 </div>

              `;

              document.querySelector("main").appendChild(div);

         })

    })

}




function bodyload(){

    LoadCategories();

    LoadProducts("https://fakestoreapi.com/products");

    GetCartCount();

}



function CategoryChange(){

    var categoryName = document.getElementById("lstCategories").value;

    if(categoryName=="all"){

        LoadProducts("https://fakestoreapi.com/products&quot;");

    } else {

        LoadProducts(`https://fakestoreapi.com/products/category/${categoryName}`);

    }

}



function SearchClick(){

    var searchString = document.getElementById("txtSearch").value;

    LoadProducts(`https://fakestoreapi.com/products/category/${searchString}`);

}



function SearchKeyUp(){

    var searchString = document.getElementById("txtSearch").value;

    var cards = document.getElementsByClassName("card");

    for(var card of cards){

         if(card.textContent.includes(searchString)){

               card.style.display = "block";

         } else {

               card.style.display = "none";

         }

    }

}



var cartItems = [];







function GetCartCount(){

    document.getElementById("lblCount").innerHTML = cartItems.length;

}



function GetCartTotal(){

    var total = 0;

    for(var item of cartItems){

        total+=item.price;

    }

    document.getElementById("lblTotal").innerHTML = `Total Cart Cost : <span class="fw-bold fs-4 text-danger">${total}</span>`;

}



function AddClick(id){

    fetch(`https://fakestoreapi.com/products/${id}`)

    .then(function(response){

        return response.json();

    })

    .then(function(product){

         cartItems.push(product);

         alert(`${product.title}\nAdded to Cart`);

         GetCartCount();

         GetCartTotal();

    })

}



function ShowCartClick(){

    document.querySelector("tbody").innerHTML = "";

     cartItems.map(function(item){

          var tr = document.createElement("tr");

          var tdTitle = document.createElement("td");

          var tdImage = document.createElement("td");

          var tdPrice =document.createElement("td");

          tdTitle.textContent = item.title;

          tdPrice.textContent = item.price;

          tdImage.innerHTML = `<img width="50" height="50" src=${item.image}>`;

          tr.appendChild(tdTitle);

          tr.appendChild(tdImage);

          tr.appendChild(tdPrice);

          document.querySelector("tbody").appendChild(tr);

     })

     GetCartTotal();

}