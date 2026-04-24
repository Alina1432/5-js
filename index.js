//1
const keys = ["a","s","d","f","g","h","j","k","l","q"]
const keyEl = document.getElementById("key")
const btn = document.getElementById("btn")

let currentKey = keys[Math.floor(Math.random() * keys.length)]
keyEl.textContent = currentKey;

document.addEventListener("keydown", function(e) {
  if (e.key === currentKey) {
    PNotify.success({
      text: "Правильно"
    })
    currentKey = keys[Math.floor(Math.random() * keys.length)]
    keyEl.textContent = currentKey
  } else {
    PNotify.error({
      text: "Неправильно"
    })
  }
})

document.addEventListener("keypress", function(e) {
  e.preventDefault()
})

btn.addEventListener("click", function() {
  currentKey = keys[Math.floor(Math.random() * keys.length)]
  keyEl.textContent = currentKey
  PNotify.info({
    text: "Нова гра"
  })
})



//2
const chartData = {
  labels: ["1","2","3","4","5","6","7","8","9","10",
           "11","12","13","14","15","16","17","18","19","20",
           "21","22","23","24","25","26","27","28","29","30"],
  datasets: [
    {
      label: "Продажі за останній місяць",
      data: [150,220,180,200,250,300,280,350,400,380,
             420,450,500,550,600,650,700,750,800,850,
             900,950,1000,1050,1100,1150,1200,1250,1300,1350],
      borderColor: "#2196f3",
      backgroundColor: "#2196f3",
      borderWidth: 1,
      fill: false
    }
  ]
}

const ctx = document.getElementById("myChart")

new Chart(ctx, {
  type: "line",
  data: chartData
})