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
      
  }

  