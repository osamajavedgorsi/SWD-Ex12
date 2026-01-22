let rand;
let Elements= document.getElementsByClassName('box');

let color={
    col1: "green",
    col2: "red",
    col3: "black",
    col4: "blue",
    col5: "yellow"
}

for (i=0; i<5; i++){
    rand= Math.random();
if(rand<0.20){
    Elements[i].style.backgroundColor=color.col1;
}
else if(rand<0.40){
    Elements[i].style.backgroundColor=color.col2;
}
else if(rand<0.60){
    Elements[i].style.backgroundColor=color.col3;
}
else if(rand<0.80){
    Elements[i].style.backgroundColor=color.col4;
}
else {
    Elements[i].style.backgroundColor=color.col5;
}
}


for (i=0; i<5; i++){
    let rand1= Math.random();
if(rand1<0.20){
    Elements[i].style.color=color.col1;
}
else if(rand1<0.40){
    Elements[i].style.color=color.col2;
}
else if(rand1<0.60){
    Elements[i].style.color=color.col3;
}
else if(rand1<0.80){
    Elements[i].style.color=color.col4;
}
else{
    Elements[i].style.color=color.col5;
}

}

