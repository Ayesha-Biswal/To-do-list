
var btnAdd = document.getElementById("add-item");

btnAdd.addEventListener("click", function () {
    var newListElement = document.createElement("li");
    var textNode = document.createTextNode("Listitem" + (newListElement.childElementCount + 1))
    newListElement.appendChild(textNode);
    newListElement.id = "item-3";

    newListElement.appendChild(newListElement);
    console.log(newListElement.childElementCount);
})
document.getElementsByTagName(){
    FileSystemDirectoryEntry
    URLSearchParams()

}