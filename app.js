let boxes = document.querySelectorAll(".box");
let msgcontainer = document.querySelector(".msg-container")
let msg = document.querySelector("#msg")
let trunO =true;

const winpattterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

boxes.forEach((box)=> {
    box.addEventListener("click", ()=>{
        console.log("box is clicked")
        if (trunO) {
            box.innerText="O";
        trunO= false;
        }else{
            box.innerText="x";
            trunO=true;
        }
        box.disabled =  true;

       cheakwinner();
    });
});
const disableBoxes = ()=>{
    for(let box of boxes) {
        box.disabled =true;
    }
} 
const enableBoxes = ()=>{
    for(let box of boxes) {
        box.enbale =true;
        box.innerText = "";
    }
} 
const showwinner = (winner) =>{
    msg.innerText =`congrats winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableBoxes()
}
const cheakwinner = () =>{
    for( let pattern of winpattterns) {
            let pos1val =boxes[pattern[0]].innerText;
            let pos2val =boxes[pattern[1]].innerText;
            let pos3val =boxes[pattern[2]].innerText;
            if(pos1val !="" && pos2val != "" && pos3val !="") {
                if(pos1val === pos2val && pos2val === pos3val) {
                    console.log("winner",pos1val);
                    showwinner(pos1val);

                }
            }
    }

}
