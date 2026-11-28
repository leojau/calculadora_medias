/*selecao*/
var ep1 = document.getElementById("p1");
var et1 = document.getElementById("t1");
var ep2 = document.getElementById("p2");
var et2 = document.getElementById("t2");
var ebtn = document.getElementById("btn");
var ed1 = document.getElementById("d1");
var ed2 = document.getElementById("d2");

function calc()
{
    // alert("pã!");
    var vp1 = Number(ep1.value);
    var vt1 = Number(et1.value);
    var vp2 = Number(ep2.value);
    var vt2 = Number(et2.value);
    var res = (vp1*0.35) + (vt1*0.1) + (vp2*0.45) + (vt2*0.1)
    ed1.innerText = res.toFixed(1);//arredonda pra uma casa decimal
    var status = "Reprovado";
    if(res<4)
    {
        status = "Reprovado";
        ed1.className = "rep"; 
        ed2.className = "rep";
    }
    else if(res<6)
    {
        status = "Recuperação";
        ed1.className = "rec"; 
        ed2.className = "rec";
    }
    else
    {
        status = "Aprovado";
        ed1.className = "apr";
        ed2.className = "apr";
    }
    ed2.innerText = status;
}

function zeros()
{
    ep1.value = "0.0";
    et1.value = "0.0";
    ep2.value = "0.0";
    et2.value = "0.0";
    ed1.innerText = "0.0";
    ed1.className = "rep"
    ed2.innerText = "Reprovado";
    ed2.className = "rep";
}
function estouro(elemento)
{
    var entrada = elemento.value;
    if(entrada<0 || entrada>10 || isNaN(entrada))//Not a Number
    {
        elemento.style.backgroundColor = "pink";
        elemento.focus();//seleciona o elemento
    }
    else{

        elemento.style.backgroundColor = "white";
    }
}