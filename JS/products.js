let productList = [];

// Add Products Button

function addProductsOnAction() {

let product = {
    id : document.getElementById("txtproductid").value,
    name: document.getElementById("txtproductName").value,
    category: document.getElementById("txtproductCategory").value,
    price: document.getElementById("txtproductPrice").value,
    description: document.getElementById("txtproductDescription").value
};

productList.push(product);

localStorage.setItem("productList", JSON.stringify(productList));

console.log(localStorage.getItem("productList"));
 
loadtblOnAction()
}

// Load Table Button

function loadtblOnAction(){
    let tblCustomer = document.getElementById("tblCustomer");

    let body = "";
    
    for (let i = 0; i < productList.length; i++){
body += `
<tr>
    <td>${productList[i]. id}</td>
    <td>${productList[i]. name}</td>
    <td>${productList[i]. category}</td>
    <td>${productList[i]. price}</td>
    <td>${productList[i]. description}</td>
</tr>
`
}
tblCustomer.innerHTML = body;
}

// Search Button

function searchProductsOnAction(){ 
let id = document.getElementById("txtproductid").value;

let product = productList.find(product => product.id === id);

if(product){
    document.getElementById("txtproductName").value = product.name;
    document.getElementById("txtproductCategory").value = product.category;
    document.getElementById("txtproductPrice").value = product.price;
    document.getElementById("txtproductDescription").value = product.description;
}else{
    alert("Product not found!");
}
}

// Update Button

function editeProductsOnAction(){
    let name = document.getElementById("txtproductName").value;

    let product = productList.find(product => product.name === name);

    if(product){
       product.category =  document.getElementById("txtproductCategory").value;
       product.price = document.getElementById("txtproductPrice").value;
       product.description =     document.getElementById("txtproductDescription").value;

localStorage.setItem("productList", JSON.stringify(productList));
loadtblOnAction()
    }else{
        alert ("Product not found!");
    }
}

// Delete Button

function deleteProductsOnAction(){
    let name = document.getElementById("txtproductName").value;

    let Index = productList.findIndex(product => product.name === name);

productList.splice(Index, 1);
localStorage.setItem("productList", JSON.stringify(productList));
loadtblOnAction();
}






