const btn = document.querySelector("#send")

btn.addEventListener("click", function(e){
    e.preventDefault ();

    const range = document.querySelector("#number")
    const value = range.value

    const rand = (value)=> Math.floor(Math.random()*value)

    let valor_final = rand(value) +1

    const resultado  = document.querySelector("#result")
    resultado.innerHTML = "<h2>O numero sorteado foi" + valor_final + "</h2>"
})
