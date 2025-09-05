
const displaydays = document.querySelector('.input1')
const displayhours = document.querySelector('.input2')
const displaymins = document.querySelector('.input3')
const displaysecs = document.querySelector('.input4')
const startbtn = document.querySelector('.btn')
const pausebtn = document.querySelector('.btn2')
const resetbtn = document.querySelector('.btn3')
let displaysec = 0
let displaymin = 0
let displayhour = 0
let displayday = 0
let timerId = null
function updatesecs() {
  displaysecs.value = String(displaysec).padStart(2,'0')
}
function updatemins() {
  displaymins.value = String(displaymin).padStart(2,'0')
}
function updatehours() {
  displayhours.value = String(displayhour).padStart(2,'0')
}
function updatedays() {
  displaydays.value = displayday
}
function countfrom59(minorsec) {
  if (minorsec > 59) {
    minorsec = 59;
  } else if (minorsec < 0) {
    minorsec = 0;
  }
  return minorsec;
}
function countfrom23(minorsec) {
  if (minorsec > 23) {
    minorsec = 23;
  } else if (minorsec < 0) {
    minorsec = 0;
  }
  return minorsec;
}

displaymins.addEventListener('input', () => {
  let value = parseInt(displaymins.value, 10) || 0;
  displaymin = countfrom59(value); 
  updatemins()
});
displaysecs.addEventListener('input', () => {
  let value = parseInt(displaysecs.value, 10) || 0;
  displaysec = countfrom59(value); 
  updatesecs()
});
displayhours.addEventListener('input', () => {
  let value = parseInt(displayhours.value, 10) || 0;
  displayhour = countfrom23(value); 
  updatehours()
});
displaydays.addEventListener('input', () => {
  let value = parseInt(displaydays.value, 10) || 0;
  displayday = value;
  updatedays()
});


startbtn.addEventListener('click', () => {
  displaydays.disabled = true
  displayhours.disabled = true
  displaymins.disabled = true
  displaysecs.disabled = true 
  if (timerId !== null) return;
   timerId = setInterval(() => {
     /*
     if (displaysec > 0) {
       displaysec--
     } else if (displaymin > 0 || displayhour > 0 || displayday > 0) {
       if (displaysec <= 0) {
         displaymin --
         displaysec = 59
       }
       if (displaymin < 0) {
         displayhour --
         displaymin = 59
       }
       if (displayhour < 0) {
         displayday --
         displayhour = 23
       }
     }*/
     if (displaysec > 0) {
       displaysec--
       
     }
    if (displaysec <= 0 && displaymin > 0) {
      displaymin -= 1
      displaysec = 59
    }
    if (displaysec <= 0 && displaymin <= 0 && displayhour > 0) {
  displayhour -= 1
  displaymin = 59
  displaysec = 59
}
if (displaysec <= 0 && displaymin == 0 && displayhour == 0 && displayday > 0) {
  displayday -= 1
  displayhour = 23
  displaymin = 59
  displaysec = 59
}
  if (displayhour <= 0 && displaymin <= 0 && displaysec <= 0 && displayday <= 0) {
  clearInterval(timerId);
  timerId = null
displaydays.disabled = false
displayhours.disabled = false
displaymins.disabled = false
displaysecs.disabled = false
}
  updatedays()
  updatehours()
  updatemins()
  updatesecs()
      
    },1000)
    
})
pausebtn.addEventListener('click', () => {
clearInterval(timerId)
timerId = null
})
resetbtn.addEventListener('click', () => {
  displayday = 0
  displayhour = 0
  displaymin = 0
  displaysec = 0
  updatedays()
  updatehours()
  updatemins()
  updatesecs()
displaydays.disabled = false
displayhours.disabled = false
displaymins.disabled = false
displaysecs.disabled = false
clearInterval(timerId)
timerId = null
})