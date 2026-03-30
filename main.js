const ul = document.querySelector(".ul-navbar ");
const close = document.getElementById('close')
const bar = document.getElementById("bar");

if (bar) {
  bar.addEventListener("click", (e) => {
    e.preventDefault();
    ul.classList.add("active");
  
   
  });
}

if (close) {
    close.addEventListener('click',(e)=>{
        e.preventDefault()
        ul.classList.remove('active')
    })
}
