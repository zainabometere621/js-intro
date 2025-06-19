var nice_paragraphs = document.getElementsByClassName("nice-paragraph");

for(let paragraph of nice_paragraphs){
    paragraph.style.color ="red";
}

var not_nice_paragraph = document.querySelectorAll("p.not-nice-paragraph");
for(let nnp of not_nice_paragraph){
    nnp.style.color = "purple";
    nnp.style.fontSize = "50px"; 
}





    