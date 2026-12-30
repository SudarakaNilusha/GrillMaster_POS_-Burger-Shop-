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
     <button class="edit-btn" onclick="editCustomer()">Edit</button>
     <button class="delete-btn" onclick="deleteCustomer()">Delete</button>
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





