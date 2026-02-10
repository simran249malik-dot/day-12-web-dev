const textInput=document.getElementById
("myInput");
textInput.addEventListener("change",(event)=>{
   // here event is targeting the entire
    element object node and event,target is
    targetting the particular element.
    event.preventDefault();
    console.log(event.target.id);
});

const form=document.getElementById("form input")
const textInput2=document.getElementById("myInput2");
const courseInput=document.getElementById("course");
const output=document.getElementById("output");

form.addEventListener("submit",=>{
    event.preventDefault();

    // to get the user input value
    const name=textInput2.value;
    const course=courseInput.value;
    console.log(name,);

    //put the name and course value inside the outputbox
    output.innerText=name+" "+course;
});