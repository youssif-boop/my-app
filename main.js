let form = document.getElementById("myform");
let x = document.getElementById("i");
let title=document.getElementById("r");
let colors=["blue", "red", "green", "orange", "purple", "white"];
let i = 0;
let ss=document.getElementById("su");
let k=document.getElementById("k");
form.addEventListener("submit",function(event){
    event.preventDefault();
    let username=document.getElementById("name").value;
    let age=document.getElementById("age").value;
    let birthday=document.getElementById("date").value;
    document.getElementById("result").textContent=`\n Hello, ${username} \n\n Your age is : ${age} years old\n\n You born in : ${birthday}\n\n The password is safe and secure🫣`;
    result.style.display="block";
    d.style.display="none";
    w.style.display="block";
    v.style.display="none";
    document.querySelector("header").style.display="block"
    setInterval(function() {
    title.style.color = colors[i];
    i++;
    if (i == colors.length) {
        i = 0;
    }
},500);
k.style.display="block";
});
title.addEventListener("click",function(){
    title.style.color="white";
});
title.addEventListener("dblclick",function(){
        title.style.display="none";
        x.style.display="block";
});
x.addEventListener("click",function(){
    title.style.display="block";
    x.style.display="none";
})
ss.addEventListener("click",function(){
    v.style.display="block";
})
ss.addEventListener("mouseover",function(){
    ss.style.color="green";
    ss.style.background="purple";
})
ss.addEventListener("mouseout",function(){
    ss.style.color="#FF0000";
    ss.style.background="#3D0D5FD6";
})
k.addEventListener("click",function(){
    d.style.display="block";
    document.querySelector("header").style.display="none"
    k.style.display="none";
    r.style.display="none";
    x.style.display="block";
});