const task1 = document.getElementById("profile");
task1.style.backgroundColor="tomato";
task1.style.pading="15px";
task1.style.textAlign="center";


const task2 = document.getElementsByClassName("para");
console.log(task2);

for(let i=0;i<task2.length;i++){
    task2[i].style.color="red"
    task2[i].style.fontSize="40px"

}

console.log(task2.length)

// withou tag class and id  query selecctor me sabse phele wala p target hoga and asabko karna jh to queryselectorall

const task3 = document.querySelectorAll("#content p");
for(let i=0;i<task3.length;i++){
   task3[i].style.backgroundColor="cyan" 
}
