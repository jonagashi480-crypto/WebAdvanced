var v_button = document.getElementById('btn1');
var v_button2 = document.getElementById('btn2');
var txt = document.getElementById('txt1');

v_button.onclick=function(){
    txt.style.color = "red";
    txt.style.backgroundColor = "red";
    txt.style.textAlign = "red";
    txt.style.fontSize = "100px";
    txt.style.paddibng = "20px";
};

v_text.onmouseover=function(){
    v_text.style.cssText = "color = red; background-color: lightblue; text-align: center; font-size:100px; padding:20px;";
};

v_button.onclick = function(){
    v_text.setAttribute("class", "test");
};

v_button.onclick = function(){
    v_text.setAttribute("class", "test2");

};