var segundos = 0
var minutos = 0
var horas = 0

setInterval(() => {
    segundos++
    if (segundos < 10){
    document.getElementById("tempo3").textContent = "0"+segundos
    } else if (segundos < 60){
        document.getElementById("tempo3").textContent = segundos
    } else {
        segundos = 0
        document.getElementById("tempo3").textContent = "0"+segundos
        minutos++
        if (minutos < 10){
        document.getElementById("tempo2").textContent = "0"+minutos+":"
        } else if (minutos < 60){
            document.getElementById("tempo2").textContent = minutos+":"
        } else if (horas < 10) {
            minutos = 0
            document.getElementById("tempo2").textContent = "0"+minutos+":"
            horas++
            document.getElementById("tempo").textContent = "0"+horas+":"
        } else if (horas < 24){
            document.getElementById("tempo").textContent = horas+":"
        } else {
            horas = 0
            minutos = 0
            segundos = 0
            document.getElementById("tempo").textContent = "0"+horas+":"
            document.getElementById("tempo2").textContent = "0"+minutos+":"
            document.getElementById("tempo3").textContent = "0"+segundos
        }
    }
}, 1000);