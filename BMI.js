const a = document.getElementById("Height");
const b = document.getElementById("Weight");
const d = document.getElementById("Result");


function BMI() {

    let height = Number(a.value) / 100;
    let weight = Number(b.value);

    d.innerText = Number(weight / (height * height)); //console ke jagah innertextka use
}

document.getElementById("Submit").addEventListener("click", BMI);

