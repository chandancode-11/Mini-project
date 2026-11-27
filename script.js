
document.getElementById("resultForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;

    let html = Number(document.getElementById("html").value);
    let css = Number(document.getElementById("css").value);
    let js = Number(document.getElementById("js").value);

    let result = document.getElementById("result");

    let total = html + css + js;

    let percentage = total / 3;

    if (html >= 40 && css >= 40 && js >= 40) {

        result.innerHTML =
            "Student Name: " + name +
            "<br>Roll Number: " + roll +
            "<br>Total Marks: " + total + "/300" +
            "<br>Percentage: " + percentage.toFixed(2) + "%" +
            "<br>Result: PASS";

        result.style.color = "green";

    } else {

        result.innerHTML =
            "Student Name: " + name +
            "<br>Roll Number: " + roll +
            "<br>Total Marks: " + total + "/300" +
            "<br>Percentage: " + percentage.toFixed(2) + "%" +
            "<br>Result: FAIL";

        result.style.color = "red";

    }

});
