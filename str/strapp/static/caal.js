function append(i)
{
    document.getElementById('a').value += i;
}
function appendoper(j)
{
    document.getElementById('a').value += j;
}
function Ans()
{
    var z = document.getElementById('a').value;
    document.getElementById('a').value = eval(z);
}
function AC()
{
    document.getElementById('a').value = "";
}
window.AC = AC;