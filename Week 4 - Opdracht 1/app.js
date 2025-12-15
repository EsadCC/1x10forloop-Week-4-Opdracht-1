let div = document.getElementById("myDiv");
let nummer = 10;

for (i = 1; i <= 10; i++)
{
    div.innerHTML += i + " x " + nummer + " = " + i * nummer + "<br>";
}