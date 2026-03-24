console.log("Hello world")
console.log(a)
var a=20
const a1=20
console.log(a1)
let a2=30
console.log(a2)
console.log("Operators")
let a3=4.5
let a4=7.8
let name="Saisri"
let isActive=true
console.log(typeof null)
console.log("Operators")
let x=10
if(x=0){
    console.log(x)
}
else{
    console.log("falied")
}
//basic even and odd
let n=20
if(n%2===0){
    console.log("Even")
}
else{
    console.log("Odd")
}
let s=1
let d=3
let f=9
if(s>d&&s>f)
{
   console.log(s)
}
else if(d>f){
    console.log(d)
}
else{
    console.log(f)
}
let num=-10
if(num>0){
    console.log("Positive")
}
else if(num<0){
    console.log("Negative")
}
else{
    console.log("zero")
}
let marks=78
if(marks>=90){
    console.log("A+")
}
else if(marks>=80){
    console.log("A")
}
else if(marks>=70){
     console.log("B")
}
else if(marks>=60){
 console.log("C")
}
else{
    console.log("failed")
}
let leapYear=2020
if((leapYear%4===0 && leapYear%100!==0) || leapYear%400===0)
{
    console.log("Leapyear")
}
else{
    console.log("NOt LeapYear")
}
let age=18
if(age>=18){
    console.log("Eligible for voting")
}
else{
    console.log("Not eligible for vote")
}
let username="Admin"
let password="Ruthvik123"
let u1=prompt("ENter username")
let p1=prompt("Enter password")
if(u1===username &&p1===password){
    console.log("Valid")
}
else{
    console.log("Invalid")
}
if([]){
    console.log("Yes")
}
let ageA=20
let hasID=true
let s5=ageA>18?hasID?"okay":"Not eleigible":"Noeligible"
console.log(s5)
for(let i=1;i<=5;i++){
    console.log(i)
}
for(let i=n;i>=1;i--){
    console.log(i)
}
for(let i=1;i<=50;i++){
    if(i%2===0)
    {
        console.log(i)
    }
}
for(let i=1;i<=50;i++){
    if(i%2!==0)
    {
        console.log(i)
    }
}
let m=15
let sum=(m*(m+1))/2
console.log(sum)
let mul=5
for(let i=1;i<=10;i++){
    console.log(i*mul)
}
let Pro=1
for(let i=1;i<=5;i++)
{
    Pro*=i
}
console.log(Pro)
//----count of Digits
let num2=12345
let count=0
while(num2!=0){
    count=count+1
    num2=Math.floor(num2/10)
}
console.log(count)
let rev=1234
let sumR=0
while(rev!=0){
    let t=rev%10
    sumR=sumR*10+t
    rev = Math.floor(rev / 10)
}
console.log(sumR)
let sumT=0
let numS=123
while(numS>0){
    sumT=sumT+numS%10
    numS=Math.floor(numS/10)
}
console.log(sumT)
let arr1=[10, 45, 2, 99]
let max=0
for(let i=0;i<arr1.length;i++)
{
    if(max<arr1[i])
    {
        max=arr1[i]
    }
}
console.log(max)
let arr2=[10,20,40]
let min=arr2[0]
for(let i=0;i<arr2.length;i++)
{
    if(min>arr2[i])
    {
        min=arr2[i]
    }
}
console.log(min)