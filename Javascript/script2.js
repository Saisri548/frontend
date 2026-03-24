const a=document.getElementById("heading")
const b=document.getElementById("box")
const c=document.getElementById("container")
const a1=document.getElementById("btn1")
const b2=document.getElementById("btn2")
const c3=document.getElementById("btn3")
a1.addEventListener("click",()=>{
    a.innerHTML="Text will be changed"
})
b2.addEventListener("click",()=>{
    a.classList.toggle("red")
})
c3.addEventListener("click",()=>{
  const u=document.createElement("ul")
  for (let i=0;i<=3;i++)
  {
    const l=document.createElement("li")
    l.innerHTML=i+1
    u.appendChild(l)
  }

  c.appendChild(u)
})