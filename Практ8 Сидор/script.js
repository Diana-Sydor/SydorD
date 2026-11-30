function convertletters() {
    let text = document.getElementById("source-text").value;
    let result = document.getElementById("result-text");

    result.innerHTML = "";

    let delay = 0;

    for (let letter of text) {
        if (letter === " ") {
            let emptyspace = document.createElement("span");
            emptyspace.innerHTML = "&nbsp;";
            result.appendChild(emptyspace);
        }
        else {
            let img = document.createElement("img");

            if (letter === letter.toUpperCase()) {
                img.src = "./up/" + letter.toLowerCase() + ".png";
            } else {
                img.src = "./low/small_" + letter + ".png";
            }
            img.style.setProperty("--anim-delay", delay + "s");
            img.style.setProperty("--shift", "0px");
            result.appendChild(img);
            delay += 0.1;
        }
    }
}
document.getElementById("go").addEventListener("click", convertletters);