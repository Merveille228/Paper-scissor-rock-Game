let userScore = 0;
    let cpuScore = 0;

function upcard(n){
     if(document.getElementById(n).classList.contains('up')){
      document.getElementById(n).classList.remove('up')
      document.getElementById(n).classList.add('down')
    } else {
      document.getElementById(n).classList.add('up')
      document.getElementById(n).classList.remove('down')
    }
}
  function play(userChoice){
      const choices = ["pierre","papier", "ciseau"];
      const cpuChoice = choices[Math.floor(Math.random() * 3)];

      let result = "";
      if (userChoice === cpuChoice){
        result="Egalité !";
      } else if (
        (userChoice === "pierre" && cpuChoice==="ciseau") ||(userChoice==="papier" && cpuChoice==="pierre") || (userChoice==="ciseau" && cpuChoice==="papier")
     ) {
        result = "Tu as gagné !";
        userScore++;
      }else{
        result = "Tu as perdu !";
        cpuScore++;
      }

document.getElementById("scoreUser").innerText = userScore;
document.getElementById("scoreCPU").
innerText = cpuScore;
document.getElementById("resultText").innerText = `CPU a choisi : ${cpuChoice}`;
document.getElementById("resultText2").innerText = ` Vous avez choisi : ${userChoice}.`;
document.getElementById("result").innerText = `${result}`;
/*if(result==="Tu as perdu !"){
    document.getElementById("result").classList.add('colorText');
}else if (result==="Tu as gagné !"){
    document.getElementById("result").classList.add('colorText2')
    
}*/
  }

  