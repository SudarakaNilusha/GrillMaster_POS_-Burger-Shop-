let productList = [];

function addProductsOnAction() {

let productName = document.getElementById("txtproductName").value;
let productCategory = document.getElementById("txtproductCategory").value;
let productPrice = document.getElementById("txtproductPrice").value;
let productDescription = document.getElementById("txtproductDescription").value;

let product = {
    name: productName,
    category: productCategory,
    price: productPrice,
    description: productDescription
}

productList.push(product);

localStorage.setItem("productList", JSON.stringify(productList));

console.log(localStorage.getItem("productList"));

}



