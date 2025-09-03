let canvasWidth;
let canvasHeight;


canvasWidth = window.innerWidth - 10;
canvasHeight = 500;

let elementCount = 50;
const unsortedArray = []

let animationSpeed = 80;

for(let i = 0; i < elementCount; i ++){
    unsortedArray.push(Math.floor(Math.random() * canvasHeight));
}



function sleep(ms){
    return new Promise(resolve => setTimeout(resolve,ms));
}

class Canvas{
    constructor(width, height){
        this.canvas = document.getElementById("sort_visualization");
        this.canvas_ctx = this.canvas.getContext("2d");

        this.canvas.width = this.width = width;
        this.canvas.height = this.height = height; 
    
        this.initializeCanvas();
    }

    initializeCanvas(){
        this.canvas_ctx.translate(this.canvas.width / 2, this.canvas.height / 2);
        this.canvas_ctx.rotate(Math.PI);
        this.canvas_ctx.scale(-1, 1);
        this.canvas_ctx.translate(- this.canvas.width / 2, - this.canvas.height / 2);8
    }

    clearCanvas(){
        this.canvas_ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    clearElement(offsetX, height){
        let width = Math.ceil(this.width/elementCount);
        this.canvas_ctx.clearRect(offsetX * width, 0, width, height);
    }

    drawArrayElement(element, color, offsetX){
        
        let width = Math.ceil(this.width/elementCount)
        this.canvas_ctx.fillStyle = color;
        
        this.canvas_ctx.fillRect(offsetX * width, 0, width, element);
        //this.canvas_ctx.clearRect(offsetX, 0, 20, 50);
        
    }

    drawArray(array){
        let offsetX = 0;
        let rectangleWidth = Math.ceil(this.canvas.width/elementCount);
        this.canvas_ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        array.forEach(element => {
                this.canvas_ctx.fillStyle = "black";
                this.canvas_ctx.fillRect(offsetX * rectangleWidth, 0, rectangleWidth, element);
                offsetX ++;
        });
    }
}
//BUBBLE SORT 
class BubbleSort{
    sort(array){
        let sorted = false;
        let j = array.length;
        let sortedArray = [...array]; 
        do{
            sorted = true;
            for(let i = 0; i < j; i++){
                if(sortedArray[i] > sortedArray[i+1]){
                    let swap = sortedArray[i];
                    sortedArray[i] = sortedArray[i+1];
                    sortedArray[i+1] = swap;
                    sorted = false;
                }
            }
            j--;
        }while(!sorted && j > 1);
        return sortedArray; 
    }
    
    async animateSort(array, canvas){
        let i = 0;
        let j = array.length;
        let sorted;
        let sortedArray = [...array]
        
        while(!sorted){
            sorted = true;
            for(i = 0; i < j; i++){
                canvas.drawArrayElement(sortedArray[i], "red", i);
                canvas.drawArrayElement(sortedArray[i+1], "red", i+1);
                await sleep(animationSpeed)
                canvas.clearElement(i, sortedArray[i])
                canvas.clearElement(i+1, sortedArray[i+1])

                if(sortedArray[i] > sortedArray[i+1]){
                    [sortedArray[i], sortedArray[i+1]] = [sortedArray[i+1], sortedArray[i]];
                    sorted = false;
                }
                canvas.drawArrayElement(sortedArray[i], "black", i);
                canvas.drawArrayElement(sortedArray[i+1], "black", i+1);
                //}, 20);
                //await sleep(100)        
            }
            j--;
        }
        
    }
}

class SelectionSort{
    constructor(){
        
    }

    sort(array){
        let sortedArray = [...array];
        //let min = canvasHeight;
        for(let j = 0; j < sortedArray.length/2; j++){
            let maxIndex = j;
            let minIndex = j;
            
            for(let i = j; i < sortedArray.length - j; i++){
                if(sortedArray[i] < sortedArray[minIndex]){
                    minIndex = i
                } 
                if(sortedArray[i] > sortedArray[maxIndex]){
                    maxIndex = i
                }                
            }
            
            let swap = sortedArray[j];
            sortedArray[j] = sortedArray[minIndex];
            sortedArray[minIndex] = swap;
            if(j === maxIndex){
                maxIndex = minIndex
            }
            swap = sortedArray[array.length-j-1];
            sortedArray[array.length-j-1] = sortedArray[maxIndex];
            sortedArray[maxIndex] = swap;
        }
        return sortedArray;
    }
    
    async animateSort(array, canvas){
        let sortedArray = [...array];
        for(let j = 0; j < sortedArray.length/2; j++){
            let maxIndex = j;
            let minIndex = j;
            
            for(let i = j; i < sortedArray.length - j; i++){
                canvas.drawArrayElement(sortedArray[i], "red", i);
                canvas.drawArrayElement(sortedArray[minIndex], "green", minIndex);
                canvas.drawArrayElement(sortedArray[maxIndex], "green", maxIndex);
                await sleep(animationSpeed)
                canvas.clearElement(i, sortedArray[i])
                canvas.clearElement(minIndex, sortedArray[minIndex])
                canvas.clearElement(maxIndex, sortedArray[maxIndex])
                canvas.drawArrayElement(sortedArray[i], "black", i);
                canvas.drawArrayElement(sortedArray[minIndex], "black", minIndex);
                canvas.drawArrayElement(sortedArray[maxIndex], "black", maxIndex);
                if(sortedArray[i] < sortedArray[minIndex]){
                    minIndex = i
                } 
                if(sortedArray[i] > sortedArray[maxIndex]){
                    maxIndex = i
                }               
            }
            canvas.clearElement(j, sortedArray[j]);
            canvas.clearElement(minIndex, sortedArray[minIndex]);
            canvas.clearElement(array.length-j-1, sortedArray[array.length-j-1]);
            canvas.clearElement(maxIndex, sortedArray[maxIndex]);
            
            let swap = sortedArray[j]; 
            sortedArray[j] = sortedArray[minIndex]; 
            sortedArray[minIndex] = swap;

            if(j === maxIndex){
                maxIndex = minIndex
            }
            if(sortedArray[maxIndex] > sortedArray[array.length-j-1]){
                swap = sortedArray[array.length-j-1]; // 411
                
                sortedArray[array.length-j-1] = sortedArray[maxIndex]; // 
                sortedArray[maxIndex] = swap;
            }

            canvas.drawArrayElement(sortedArray[j], "black", j);
            canvas.drawArrayElement(sortedArray[minIndex], "black", minIndex);
            canvas.drawArrayElement(sortedArray[array.length-j-1], "black", array.length-j-1);
            canvas.drawArrayElement(sortedArray[maxIndex], "black", maxIndex);
        }
        return sortedArray;
    }
}

let userSelection = document.getElementById("algortithm_selection");
let currentAlgorithm = userSelection.value;
const canvas1 = new Canvas(canvasWidth, canvasHeight);
let canAnimationStart = true;

userSelection.onchange = () => {
    currentAlgorithm = userSelection.value;
    canAnimationStart = true;
}

const startAnimation = () => {
    if(!canAnimationStart){
        return;
    }
    canAnimationStart = false;
    canvas1.clearCanvas()
    switch (currentAlgorithm){
        case "Bubble Sort":
            const bubble = new BubbleSort();
            bubble.animateSort(unsortedArray, canvas1);
            break;
        case "Selection Sort": 
            const selection = new SelectionSort();
            selection.animateSort(unsortedArray, canvas1);
            break
    }
}

const changeAnimationSpeed = (html_element) => {
    console.log(html_element.value);
    animationSpeed = 150 - (150 * html_element.value) / 100;
    console.log(animationSpeed)
}

const changeElementCount = (html_element) => {
    console.log(html_element.value)
    elementCount = html_element.value;
}


