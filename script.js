let arr = [
    {
        id:'0', 
        q: "Which method converts a JSON string into a JavaScript object?",
        ans: 'JSON.parse()',
        allOption: ['JSON.stringify()','JSON.parse()', 'JSON.convert()', 'JSON.toObject()']
    },
    {
        id:'1', 
        q: "Which keyword is used to declare a block-scoped variable?",
        ans: 'let',
        allOption: ['var', 'let', 'define', 'static']
    },
    {
        id:'2', 
        q: "What will typeof null return in JavaScript?",
        ans: 'object',
        allOption: ["null","object","undefined","number"]
    },
    {
        id:'3', 
        q: "Which array method creates a new array without modifying the original",
        ans: 'map()',
        allOption: ['push()', 'splice()', 'map()', 'pop()']
    },
    {
        id:'4', 
        q: "Which statement is true about === in JavaScript?",
        ans: 'It compares value and type',
        allOption: ['It compares only values','It compares only data types','It compares value and type','It converts both values to strings before comparing']
    },
    
]

let score = 0;
let totalScore = arr.length;
let count = 0;

let ans = document.querySelector('.ans')
let nextBtn = document.querySelector('.nextBtn')
let content = document.querySelector('.content')
let buttons = document.querySelectorAll('.btn')  
let result = document.querySelector('.result')


render(count)

// Answer click
ans.addEventListener('click', (e) => {

    if (!e.target.classList.contains('btn')) return;

    let buttons = document.querySelectorAll('.btn')

    // disable all buttons
    buttons.forEach(btn => btn.disabled = true)

    let userAns = e.target.textContent

    if (userAns === arr[count].ans) {
        e.target.style.backgroundColor = 'green'
        score++
    } else {
        e.target.style.backgroundColor = 'red'
    }
    nextBtn.disabled = false
})

// Next button click
nextBtn.addEventListener('click', () => {

    count++

    if (count < arr.length) {
        render(count)
    } else {
        finishRender()
    }
    if(count == arr.length-1){
        nextBtn.innerText = 'Finish'
    }
})

function render(count) {
    nextBtn.disabled = true

    let que = document.getElementById('que')
    que.innerText = arr[count].q

    let op = arr[count].allOption

    buttons.forEach((b, i) => {
        b.textContent = op[i]
        b.style.backgroundColor = 'aliceblue'
        b.disabled = false   // enable again for next question
    })
}

function finishRender() {

    document.querySelector('.appQ').style.display = 'none'
    document.querySelector('.ans').style.display = 'none'
    document.querySelector('.next').style.display = 'none'

    result.style.display = 'block'

    document.querySelector('.finalScore').innerText =
        `Score : ${score} / ${totalScore}`
}

let resetBtn = document.querySelector('.resetBtn')
resetBtn.addEventListener('click', () => {

    score = 0
    count = 0
    nextBtn.innerText = 'Next'

    document.querySelector('.appQ').style.display = 'block'
    document.querySelector('.ans').style.display = 'block'
    document.querySelector('.next').style.display = 'block'
    document.querySelector('.result').style.display = 'none'

    render(count)
})

