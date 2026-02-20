document.addEventListener("DOMContentLoaded", function(){
    console.log("script.js is running after DOM loads");

    const boxContainer = document.querySelector("#box-container");
    const newBoxButton = document.querySelector("#new-box-button");
    const colorForm = document.querySelector("#color-form");
    const colorInput = document.querySelector("#color-input");
    
    let boxColor = "black";
    let boxIdCounter = 1;

    colorForm.addEventListener("submit", function(event){
        event.preventDefault();

    const newColor = colorInput.value.trim();
    if (newColor === "") return;

    boxColor = newColor;

    console.log("New box color is:", boxColor);

    const allBoxes = document.querySelectorAll(".box");
    allBoxes.forEach(function (box){
        box.style.backgroundColor = boxColor;
    });

    colorInput.value = "";
    });

    function addNewBox(){
        const box = document.createElement("div");
        const currentId = boxIdCounter;

        box.classList.add("box");
        box.textContent = currentId;
        box.dataset.boxId = currentId;

        box.style.backgroundColor = boxColor;
        boxContainer.appendChild(box);

        boxIdCounter += 1;
    }

    newBoxButton.addEventListener("click", function(event){
        event.preventDefault();
        addNewBox();
    });

    document.addEventListener("dblclick", function(event){
        if (event.target.classList.contains("box")){
            event.target.remove();
        }
    });

    document.addEventListener("mouseover", function(event){
        if (event.target.classList.contains("box")){
            const x = event.pageX;
            const y = event.pageY;
            event.target.textContent = `(${x}, ${y})`;
        }
    });

    document.addEventListener("mouseout", function(event){
        if (event.target.classList.contains("box")){
            event.target.textContent = event.target.dataset.boxId;
        }
    });

    document.addEventListener("keydown", function(event){
        if(document.activeElement === colorInput) return;

        if(event.key === "n" || event.key === "N") {
            addNewBox();
        }
    });

});