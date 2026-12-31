let productList = [];

function addProductsOnAction() {

let product = {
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

function loadtblOnAction(){
    let tblCustomer = document.getElementById("tblCustomer");

    let body = "";
    
    for (let i = 0; i < productList.length; i++){
body += `
<tr>
    <td>${productList[i]. name}</td>
    <td>${productList[i]. category}</td>
    <td>${productList[i]. price}</td>
    <td>${productList[i]. description}</td>
    <td>
     <input type="button" class="btn-edite" value="Update" onclick="editeProductsOnAction()">
     <input type="button" class="btn-delete" value="Delete" onclick="deleteProductsOnAction()">
    </td>
</tr>
`
}
tblCustomer.innerHTML = body;
}

function searchProductsOnAction() {
let name = document.getElementById("txtproductName").value;

let product = productList.find(product => product.name === name);

if(product){
    document.getElementById("txtproductCategory").value = product.category;
    document.getElementById("txtproductPrice").value = product.price;
    document.getElementById("txtproductDescription").value = product.description;
}else{
    alert("not found!");
}
}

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

function deleteProductsOnAction(){
    let name = document.getElementById("txtproductName").value;

    let Index = productList.findIndex(product => product.name === name);

if (Index !== -1) {
productList.splice(Index, 1);
localStorage.setItem("productList", JSON.stringify(productList));
loadtblOnAction();
}else{
    alert("NP!");
}
}






