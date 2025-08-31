const menu = document.querySelector(".menu");
const closer = document.querySelector(".close");
const nav = document.querySelector("nav");
const container_event = document.querySelector(".container_event");


document.addEventListener("scroll" ,(e)=>{
   /* The `if (window.scrollY > 120)` statement is checking if the vertical scroll position of the
   window is greater than 120 pixels. If the condition is true, the code block inside the `if`
   statement will be executed. In this case, the code block is empty, so nothing will happen when
   the condition is met. */
    if (window.scrollY > 120) {
        nav.classList.add("background");
    }else{
        nav.classList.remove("background");
    }
    
})

menu.addEventListener("click", ()=>{
    container_event.style.right="0";
    closer.classList.add("closer")
})

closer.addEventListener("click" , ()=>{
    container_event.style.right="-100%";
    closer.classList.remove("closer")

})

const links = document.querySelectorAll(".nav_bar li");
if (container_event.style.right == 0) {
    console.log("bonjour");
    
    links.forEach(e=>{
        e.addEventListener("click",()=>{
            container_event.style.right = "-100%";
            closer.classList.remove("closer")

        })
    })
}
 
  
  
  
  
  
  function aos_init() {
    AOS.init({
      duration: 1000,
      once: true
    });
  }
  window.addEventListener('load', function() {
    aos_init();
  });