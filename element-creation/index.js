var div = document.getElementById("my-div");
var paragraph_to_add = document.createElement("p");
var paragraph_text = document.createTextNode("This is a paragraph created from javascript");
paragraph_to_add.appendChild(paragraph_text);
div.appendChild(paragraph_to_add);

function removeParagraph(){
    div.removeChild(paragraph_to_add);
}