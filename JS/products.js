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







