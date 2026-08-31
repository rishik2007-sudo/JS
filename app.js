/*console.log("Hello World");
console.log("Rishik");
let a=5;
let b=8;
console.log(a+b);


let age=23;
if(age>=18){
    console.log("You are eligible to vote");
} 

else if (age<18){
    console.log("You are not eligible to vote");
}

let marks=100;
if(marks>=90){
    console.log("A+");
}

else if(marks>=80){
    console.log("A");
}

else if(marks>=70){
    console.log("B");
}

else if(marks<=30){
    console.log("Fail");
}


let color="green";
if(color==="red"){
    console.log("Stop");
}
else{
    console.log("Go");
}

let size="XL";

if(size==="S"){
    console.log("price is 50");
}
else if(size==="M"){
    console.log("price is 100");
}
else if(size==="L"){
    console.log("price is 200");
}
else if(size==="XL"){
    console.log("price is 250");
}
else{
    console.log("Size not available");
}


let marks1=90;
if(marks1>=33 || marks1>=90){
    console.log("Grade A+");
}
else if(marks1<90 && marks1>=80){
    console.log("Grade A");
}
else if(marks1<80 && marks1>=70){
    console.log("Grade B");
}
else{
    console.log("Fail");
}

let marks2=45;
if((marks2>=33 && marks2<=100) || !false){
    console.log("Pass");
}

let color1="red";
switch(color){
    case "red":
        console.log("Stop");
        break;
    case "yellow":
        console.log("Get Ready");
        break;
    case "green":
        console.log("Go");
        break;
    default:
        console.log("Invalid Color");
}

let day=2;
switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid Day");
}


alert("Danger");
console.log("Alert displayed");
console.error("This is an error message");
console.warn("This is a warning message");

let firstName=prompt("Enter your first name:");
let lastName=prompt("Enter your last name:");
let msg="Hello " + firstName  +" " +lastName +" "+ "welcome!";
alert(msg);



for(let i=1;i<=5;i++){
    console.log(i);
}

for(let i=10;i>=5;i--){
    console.log(i);
}

for(let i=2;i<=10;i=i+2){
    console.log(i);
}

for(let i=4;i<=40;i=i+4){
    console.log(i);
}
let n=prompt("Enter a number to print its table:");
n=parseInt(n);


for(let i=n;i<n*10;i=i+n){
    console.log(i);
}

for(let i=1;i<=5;i++){
    for(let j=1;j<=i;j++){
        console.log("*");
    }
    console.log("\n");
}
//let i=10;
while(i>=1){
    console.log(i);
    i--;
}

let favmovie="Geeta Govindam";
let guess=prompt("Guess my favorite movie:");
while((guess!=favmovie) && (guess!="quit")){
    console.log("Wrong guess! Try again.");
    guess=prompt("Wrong guess! Try again or type 'quit' to exit:");
}

if(guess===favmovie){
    console.log("Congratulations! You guessed it right.");
}


let i=4;
while(i<=5){
    if(i===3){
        break;
    }
    console.log(i);
    i++;
}

let fruits=["Apple","Banana","Orange","Grapes"];
fruits.push("Mango");
for(let i=0;i<fruits.length-1;i++){
    console.log(fruits[i]);
}

let heroes=[["Superman","Batman","Spiderman","Ironman"],["Thor","Hulk","Flash"]];
for(let i=0;i<heroes.length;i++){
    conaole.log('List #${i}');
    for(let j=0;j<heroes[i].length;j++){
        console.log(heroes[i][j]);
    }
}

for(let hero of heroes[0]){
    console.log(hero);
}*/



/*function hello(){
    console.log("Hello");
}

hello();


function printName(){
    console.log("Rishik");

}


printName();


function PrintNos(){
    for(let i=1;i<=5;i++)
        console.log(i);
}

PrintNos();


function isAdult(){
    let age=18;
    if(age>=18){
        console.log("Adult");
    }else
        console.log("Not Adult");

}


isAdult();



function printPoem(){
    console.log("Twinkle Twinkle little star");
    console.log("How i wonder what you are");

}

printPoem();



function rollDice(){
    console.log(Math.floor(Math.random*6)+1);

}

rollDice();


function sum(a,b){
    return a+b;
}

let s =sum(2,3);
console.log(s);


function PrintInfo(name,age){
    console.log(`${name}'s age is ${age}.`);
}


PrintInfo("Rishik",18);
PrintInfo("Nikhilesh",17);



function calcavg(a,b,c){
    console.log(a+b+c/3);
}


calcavg(5,5,7);


function table(n){
    for(let i=n;i<=n*10;i=1+n){
        console.log(i);
    }
}

table(5);

function sum(n){
    let sum=0;
    for(let i=1;i<n;i++){
        sum=sum+i;
    }
    return sum;
}



let str=["Hello","Hi","Welcome","Bye"]
function concat(str){
    let result="";
    for(let i=1;i<str.length;i++){
        result+=str[i];
    }
     return result;
}

let hello=function(){
    console.log("Hello");
}

hello();



function multipleGreet(func,count){
    for(let i=1;i<=count;i++){
        func();
    }

}

let greet=function(){
    console.log("Hello");
}


multipleGreet(greet,2);



let odd=function(n){
   console.log(!(n%2==0));
}


function OddorEvenFactory(request){
    if(request=="odd"){
        let odd=function(n){
            console.log(!(n%2==0));
        }
        return odd;
    }else if(request=="even"){
        let even=function(n){
            console.log(n%2==0);
        }
        return even;
    }else
        console.log("wrong request");
}

let request="sum";


const calculator={
    num:55,
    add: function(a,b){ 
        return a+b;
    },
    sub: function(a,b){
        return a-b;    
    },
    mult: function(a,b){
        return a*b;
    }
};


//this

const student={
    name:"rishik",
    age:23,
    eng:87,
    math:95,
    phy:87,
    getAvg(){
        console.log(this);
        let avg=(this.eng+this.phy+this.math)/3;
        console.log(avg);
    }

}


try{
    console.log(a);
} catch{
    console.log("variable is not present");
}


const sum=(a,b) => {
    console.log(a+b);
};

const cube=(n)=>{
    return n*n*n;
};


const square=(n)=>{
    n*n;
};


console.log("Hi");


setTimeout(()=>{
    console.log("My home");
},2000);



console.log("welcome to");




let id=setInterval(()=>{
    console.log("Hello");
},2000);

console.log(id);
clearInterval(id);

let arr=[1,2,3,4,5];

arr.forEach(function (el){
    console.log(el);
});


let num=[1,2,3,4];

let double=num.map(function(el){
    return el*2;
});



let nums=[1,2,3,4,5,6,7,8,9];

let ans=nums.filter((el)=>{
    return el %2==0;
});

[2,3,4,6].every((el)=>el%2==0);

let numbers =[1,2,3,4];
let finalval=numbers.reduce((res,el)=>res+el);
console.log(finalval);



let nos=[2,3,4,5,3,4,7,8,1,2];
let result=nos.reduce((max,el)=>{
    if(el>max){
        return el;
    }else{
        return max;
    }
});

let array=[10,20,30,40];
let res=array.every((el)=>el%10==0);
console.log(res);



function sum3(a,b=3){
    return a+b;
}


sum3(4);

let arrays=[1,2,3,4,5];

Math.max(...arr);
console.log(...arr);


let arr1=[1,2,3,4];
let newArr=[...arr1];

let str1=[..."hello"];


function sums(...args){
    return args.reduce((add,el)=>add+el);
}


let names=["rishik","kartheek","trivikram","mukesh","harsha"];
let[winner,runnerup,...others]=names;
console.log(winner,runnerup);



const stu={
    name:"rishik",
    age:19,
    class:9,
    username:"rishi123",
    password:"abc",
    state:"Hyderabad"
};

let{username:user,password:pass,city:location="Delhi"}=stu;*/


/*function one(){
    return 1;
}
function two(){
    return one()+one();
}
function three(){
    let ans=two()+one();
    console.log(ans);
}

three();*/

/*h1=document.querySelector("h1");


function changeColor(color,delay,nextColorChange){
    setTimeout(()=>{
    h1.style.color="color";
    if(nextColorChange)nextColorChange();
    },delay);
    
}


changeColor("red",1000,() => {
    changeColor("orange",1000);
});*/
//changeColor("orange",2000);
//changeColor("yellow",3000);



/*setTimeout(function(){
  h1.style.color="red";
},1000);


setTimeout(function(){
  h1.style.color="orange";
},2000);


setTimeout(function(){
  h1.style.color="yellow";
  },3000);*/

let btn=document.querySelector("button");

btn.addEventListener("click",async()=>{
console.log("button was clicked");
let fact= await getFacts();
console.log(fact);
let p=document.querySelector("#result");
p.InnerText=fact;
});




let url="https://catfact.ninja/fact";
  async function getFacts(){
    try{
    let res=await axious.get(url);
    return res.data.fact;
} catch(e){
    console.log("error-",e);
    return "No fact found";
}
}





const url2="https://icanhazdadjoke.com/";
async function getJokes(){
try{
    const config={headers:{Accept:"application/json"}};
    let res=await axious.get(url);
    console.log(res.data);
}catch(err){
    console.log(err);
    return[];
}
}






let url3="http://universities.hipolabs.com/search?name=";
let btn1=document.querySelector("button");



btn1.addEventListener("click",async()=>{
    let country=document.querySelector("input").value;
    console.log(country);
  let colArr= await getColleges(country);
  //console.log(colArr);
    //console.log("button1 was clicked");
    show(colArr);
});


function show(colArr){
    let list=document.querySelector("#list");
    list.innerText="";
    for(col of colArr){
        console.log(col.name);
        let li=document.createElement("li");
        li.innerTest=col.name;
        list.appendChild(li);
    }
}

async function getColleges(country){
    try{
        let res1=await axious.get(url3+country);
        return res1.data;

    }catch(e){
        console.log("error",e);
        return[];
    }
}
    





