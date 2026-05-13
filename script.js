const baseInput = document.getElementById('base');
const heighInput = document.getElementById('height');
const resultCalc = document.getElementById('calculateTriangleAreaButton');
const result = document.getElementById('result');

function calculateArea() {
   let base = Number(baseInput.value);
   let height = Number(heighInput.value);
   let area = 0.5 * base * height;
    // resultCalc.textContent = `The area of the triangle is : ${area}`;
    resultCalc.textContent = "Calculate ";
    result.textContent = `The area of the triangle is : ${area}`;
    
}

const squareSideInput = document.getElementById('sideLength');
const squareResult = document.getElementById('calculateSquareAreaButton');
const squareResultCalc = document.getElementById('squareResult')


function calculateSquareArea () {
    let sideLength = Number(squareSideInput.value)
    let area = sideLength * sideLength;
    squareResultCalc.textContent = `The area of the square is : ${area}`;
    squareResult.textContent = ` Calculate`;
}


const circleRadiusInput = document.getElementById('radius');
const circleResult = document.getElementById('calculateCircleAreaButton');
const circleResultCalc = document.getElementById('circleResult')


function calculateCircleArea () {
    let radius = Number(circleRadiusInput.value)
    let area = Math.PI * radius * radius;
    circleResult.textContent = ` Calculate`;
    circleResultCalc.textContent = `The area of the circle is : ${area}`;
}



const quadrilateralDiagonal1Input = document.getElementById('quadrilateralDiagonal1');
const quadrilateralDiagonal2Input = document.getElementById('quadrilateralDiagonal2');
const quadrilateralResult = document.getElementById('calculateQuadrilateralAreaButton');
const quadrilateralResultCalc = document.getElementById('quadrilateralResult')

function calculateQuadrilateralArea () {
    let diagonal1 = Number(quadrilateralDiagonal1Input.value);
    let diagonal2 = Number(quadrilateralDiagonal2Input.value);
    let area = 0.5 * diagonal1 * diagonal2;
    quadrilateralResult.textContent = ` Calculate`;
    quadrilateralResultCalc.textContent = `The area of the quadrilateral is : ${area}`;
}


 const baseparallelogramInput = document.getElementById('parallelogramBase');
 const heightparallelogramInput = document.getElementById('parallelogramHeight');
 const parallelogramResult = document.getElementById('calculateParallelogramAreaButton');
 const parallelogramResultCalc = document.getElementById('parallelogramResult')

 function calculateParallelogramArea () {
    let base = Number(baseparallelogramInput.value);
    let height = Number(heightparallelogramInput.value);
    let area = base * height;
    // console.log (area)
    // parallelogramResult.textContent = "Calculate";
    parallelogramResultCalc.textContent = `The area of the parallelogram is : ${area}`;

}


const trapeziumBase1Input = document.getElementById('trapeziumBase1');
const trapeziumBase2Input = document.getElementById('trapeziumBase2');
const trapeziumHeightInput = document.getElementById('trapeziumHeight');
const trapeziumResult = document.getElementById('calculateTrapeziumAreaButton');
const trapeziumResultCalc = document.getElementById('trapeziumResult')

function calculateTrapeziumArea () {
    let base1 = Number(trapeziumBase1Input.value);
    let base2 = Number(trapeziumBase2Input.value);
    let height = Number(trapeziumHeightInput.value);
    let area = 0.5 * (base1 + base2) * height;
    // console.log (area)   
    trapeziumResultCalc.textContent = `The area of the Trapezium is : ${area}`;
    
}


const rhombusDiagonalPInput = document.getElementById('rhombusDiagonalP');
const rhombusDiagonalQInput = document.getElementById('rhombusDiagonalQ');
const rhombusResult = document.getElementById('calculateRhombusAreaButton');
const rhombusResultCalc = document.getElementById('rhombusResult');

function calculateRhombusArea () {
    let diagonalP = Number(rhombusDiagonalPInput.value);
    let diagonalQ = Number(rhombusDiagonalQInput.value);
    area = 0.5 * diagonalP * diagonalQ ;
    // console.log(area)
    rhombusResultCalc.textContent = `The area of the rhombus : ${area}`;
}


const bodyMassInput = document.getElementById('massIndex');
const bodyHeightInput = document.getElementById('heightIndex');
const BMIResultButton = document.getElementById('calculateResultBMIIndex')
const BMIResultCalc = document.getElementById('BMIResult')


function calculateBMI () {
let mass = Number(bodyMassInput.value);
let height = Number(bodyHeightInput.value);
 answer = mass/(height * height);
// console.log(answer)
// BMIResultButton.textContent = "Calculate";
BMIResultCalc.textContent = `Your BMI index is : ${answer}`;
}
 

/* Auto-clear results when inputs are cleared */

// Triangle
baseInput.addEventListener('input', () => {
    if (baseInput.value === '' || heighInput.value === '') {
        result.textContent = '';
    }
});
heighInput.addEventListener('input', () => {
    if (baseInput.value === '' || heighInput.value === '') {
        result.textContent = '';
    }
});

// Square
squareSideInput.addEventListener('input', () => {
    if (squareSideInput.value === '') {
        squareResultCalc.textContent = '';
    }
});

// Circle
circleRadiusInput.addEventListener('input', () => {
    if (circleRadiusInput.value === '') {
        circleResultCalc.textContent = '';
    }
});

// Quadrilateral
quadrilateralDiagonal1Input.addEventListener('input', () => {
    if (quadrilateralDiagonal1Input.value === '' || quadrilateralDiagonal2Input.value === '') {
        quadrilateralResultCalc.textContent = '';
    }
});
quadrilateralDiagonal2Input.addEventListener('input', () => {
    if (quadrilateralDiagonal1Input.value === '' || quadrilateralDiagonal2Input.value === '') {
        quadrilateralResultCalc.textContent = '';
    }
});

// Parallelogram
baseparallelogramInput.addEventListener('input', () => {
    if (baseparallelogramInput.value === '' || heightparallelogramInput.value === '') {
        parallelogramResultCalc.textContent = '';
    }
});
heightparallelogramInput.addEventListener('input', () => {
    if (baseparallelogramInput.value === '' || heightparallelogramInput.value === '') {
        parallelogramResultCalc.textContent = '';
    }
});

// Trapezium
trapeziumBase1Input.addEventListener('input', () => {
    if (trapeziumBase1Input.value === '' || trapeziumBase2Input.value === '' || trapeziumHeightInput.value === '') {
        trapeziumResultCalc.textContent = '';
    }
});
trapeziumBase2Input.addEventListener('input', () => {
    if (trapeziumBase1Input.value === '' || trapeziumBase2Input.value === '' || trapeziumHeightInput.value === '') {
        trapeziumResultCalc.textContent = '';
    }
});
trapeziumHeightInput.addEventListener('input', () => {
    if (trapeziumBase1Input.value === '' || trapeziumBase2Input.value === '' || trapeziumHeightInput.value === '') {
        trapeziumResultCalc.textContent = '';
    }
});

// Rhombus
rhombusDiagonalPInput.addEventListener('input', () => {
    if (rhombusDiagonalPInput.value === '' || rhombusDiagonalQInput.value === '') {
        rhombusResultCalc.textContent = '';
    }
});
rhombusDiagonalQInput.addEventListener('input', () => {
    if (rhombusDiagonalPInput.value === '' || rhombusDiagonalQInput.value === '') {
        rhombusResultCalc.textContent = '';
    }
});

// BMI
bodyMassInput.addEventListener('input', () => {
    if (bodyMassInput.value === '' || bodyHeightInput.value === '') {
        BMIResultCalc.textContent = '';
    }
});
bodyHeightInput.addEventListener('input', () => {
    if (bodyMassInput.value === '' || bodyHeightInput.value === '') {
        BMIResultCalc.textContent = '';
    }
});

 