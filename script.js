window.addEventListener("scroll", () => {

document.querySelectorAll(".reveal").forEach(section => {

const top = section.getBoundingClientRect().top;

if(top < window.innerHeight - 100){
section.classList.add("active");
}

});

});

function exportExcel(){

const name =
document.getElementById("name").value;

const phone =
document.getElementById("phone").value;

const message =
document.getElementById("message").value;

let table = `
<table border="1">
<tr>
<th>Họ tên</th>
<th>Số điện thoại</th>
<th>Nội dung</th>
</tr>

<tr>
<td>${name}</td>
<td>${phone}</td>
<td>${message}</td>
</tr>
</table>
`;

let link =
document.createElement("a");

link.href =
"data:application/vnd.ms-excel," +
encodeURIComponent(table);

link.download =
"khachhang.xls";

link.click();
}