# Ex.06 Design of a Standard Calculator
## Date:07-12-2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
calculator.html
<html>
    <head>
        <title>
            My Calculator
        </title>
        <link href="calc.css" rel="stylesheet">
        <script src="caal.js"></script>
    </head>
    <body>
        <h1>
            CALCULATOR
        </h1>
        <h1>
            Govarthan.P(26014378)
        </h1>
        <div class="wiz">
            <input type="text" disabled id="a"><br><br>
            <div class="wizard">
                <div class="wizzy">
                    <button onclick="append('1')">1</button>
                    <button onclick="append('2')">2</button>
                    <button onclick="append('3')">3</button>
                    <button onclick="appendoper('+')">+</button><br><br>
                </div>
                <div class="wizzy">
                    <button onclick="append('4')">4</button>
                    <button onclick="append('5')">5</button>
                    <button onclick="append('6')">6</button>
                    <button onclick="appendoper('*')">x</button><br><br>
                </div>
                <div class="wizzy">    
                    <button onclick="append('7')">7</button>
                    <button onclick="append('8')">8</button>
                    <button onclick="append('9')">9</button>
                    <button onclick="appendoper('/')">/</button><br><br>
                </div>
                <div class="wizzy"> 
                    <button onclick="append('0')">0</button>
                    <button onclick="append('.')">.</button>
                    <button onclick="Ans()">=</button>
                    <button onclick="AC()">AC</button><br><br>
                </div>
            </div>    
        </div>    
    </body>
</html>

calc.css
.wiz{
    border:3px solid black;
    width:180px;
    padding: 20px;
    margin-left:42%;
    background-color: gray;
}
h1{
    text-align: center;
}    
.wizzy{
    display:flex;
    justify-content: space-between;
    padding:15px;
}
button{
    background-color:silver;
    width:75px;
}
#a{
    padding-left: 14px;
    padding-bottom:15px;
}

caal.js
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
```

## OUTPUT:
![alt text](<Screenshot (60).png>)
![alt text](<Screenshot (61).png>)
## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
