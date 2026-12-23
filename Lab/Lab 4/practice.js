// const myName = "Laxmi";
// console.log("Hello, " + myName);

// function sum(a,b)
// {
//     return a+b;
// }
// console.log(sum(16,9));

// for(let i=1; i<=5;i++)
// {
//     console.log(i);
// }

// const skills = ["Web", "Python", "C"]
// // function vitra same name na lekhnu ,array haina as a parameter 
// skills.forEach(function(skill){
//     console.log(skill);
// })

// let marks=50;
// if(marks>=40)
// {
//     console.log("Passss");
// }
// else
// {
//     console.log("Faillll");
// }


const themeBtn = document.getElementById("theme-btn");
themeBtn.addEventListener("click",function()
{
    const isDark = document.body.classList.toggle("dark");
    if(isDark)
    {
        themeBtn.textContent = "Light Mode";
    }
    else
    {
        themeBtn.textContent = "Dark Mode";
    }
});

// const inputField = document.getElementById("skill-input");
const inputField = document.getElementById("skill-input");
const addSkillBtn = document.getElementById("add-skill");
const skillList = document.getElementById("skill-list");

addSkillBtn.addEventListener("click", function() {
    const skill = inputField.value;
    const li = document.createElement("li");
    skillList.appendChild(li);
    li.textContent = skill;
    inputField.value = "";
})
