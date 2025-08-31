// declartion des constantes et de variable
const menu = document.querySelector(".menu");
const closer = document.querySelector(".close");
const nav = document.querySelector("nav");
const container_event = document.querySelector(".container_event");
const AllInputs = document.querySelectorAll(".invalideInput");
const succes =  document.querySelector("#succesMess")



const form = document.querySelector("#form");


const formData = new FormData(form);

console.log(AllInputs);

AllInputs.forEach(input =>{
    input.addEventListener("input",(e)=>{
        
        if(e.target.classList.contains("errInput")){    
           e.target.classList.replace("errInput" , "correctInput");
           document.querySelector(`#${e.target.id}Err`).innerHTML="";
        }



    })
})

form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const  name = document.querySelector("#name");
    const  email = document.querySelector("#email");
    const  subject = document.querySelector("#subject");
    const  content = document.querySelector("#content");
    const inputs =  document.querySelectorAll(".invalideInput");
    const emailRegx = /^[a-z0-9!?_-]+@[a-z0-9!?_-]+\.[a-z]{2-6}$/

    if(name.value == "" && email.value =="" && subject.value == "" && content.value == "" ){
        document.querySelector("#nameErr").innerHTML = "pleaser enter your name !!!!"
        document.querySelector("#emailErr").innerHTML = "pleaser enter your email address !!!"
        document.querySelector("#subjectErr").innerHTML = "pleaser enter the subject !!!"
        document.querySelector("#contentErr").innerHTML = "pleaser enter a content !!!"

        inputs.forEach(input=>{
            input.classList.add('errInput')
        })
    }else if(name.value == ""){
        document.querySelector("#nameErr").innerHTML = "pleaser enter your name !!!!"
        inputs[0].classList.replace("correctInput","errInput");
    }else if (email.value == "") {
        document.querySelector("#emailErr").innerHTML = "pleaser enter your email address !!!"
        inputs[1].classList.replace("correctInput" , "errInput")
    } else if(subject.value == "" ){
        document.querySelector("#subjectErr").innerHTML = "pleaser enter the subject !!!"
        inputs[2].classList.replace("correctInput" , "errInput")
    }else if (content.value == ""){
        document.querySelector("#contentErr").innerHTML = "pleaser enter the content !!!"
        inputs[3].classList.replace("correctInput", "errInput")
    }else{
        const xhr = new XMLHttpRequest();
        document.querySelector("#send").value = "sending ...."

        formData.append("name" , name.value);
        formData.append("email" , email.value);
        formData.append("subject" , subject.value);
        formData.append("content" , content.value);

        xhr.open("POST" , "http://localhost:8000/API/index.php" ,true);
        xhr.onreadystatechange = ()=>{
            if(xhr.readyState == 4 || xhr.status == 200){
             
               succes.innerHTML = "information envoyes avec succes";
               succes.classList.add("succesVisible")
            }
        }
        xhr.send(formData)
    }
    document.querySelector("#send").value = "Send"

   
    form.reset();
    
})

setInterval(() => {
    succes.classList.remove("succesVisible");
}, 12000);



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

