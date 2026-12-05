const _ = require('lodash');
const {input, testInput} = require('./input');
const helper = require('../../helpers');




const pressTwoSequence = (first, second) => pressButton(second,pressButton(first,0));
const pressThreeSequence = (first, second, third) => pressButton(third,pressButton(second,pressButton(first,0)));

function pressButton(button, startVal) {
    switch(button[0]) {
        case 'add':
            return Number('' + startVal + button[1]);
        case 'mult':
            return startVal * button[1];
        case 'div':
            return Math.floor(startVal / button[1]);
        case 'repl':
            return Number(("" + startVal).replaceAll(button[1][0], button[1][1]));
        case 'oct':
            return Number(startVal.toString(8));
        case 'bksp':
            return Number((''+startVal).slice(0,(''+startVal).length-1));
    }
}

function buildMicrowave(buttonList) {
    const buttons = [];
    for(button of buttonList) {
        let inst = button.slice(1, button.length-1);
        if(inst === 'oct' || inst === 'bksp') {
            buttons.push([inst, 0]);
        } else if (inst.includes('->')) {
            let [from,to] = inst.split('->').map(Number);
            buttons.push(['repl',[from,to]])
        } else {
            switch(inst[0]) {
                case '*':
                    buttons.push(['mult', Number(inst[1])])
                    break;
                case '/':
                    buttons.push(['div', Number(inst[1])])
                    break;
                default:
                    buttons.push(['add', Number(inst[0])])
                    break;
            }
        }
    }
    return buttons;
}

function part1(input) {
    const buttons = buildMicrowave(input);
    
    let possibleVals = new Set();
    for (let i = 0; i < buttons.length; i++) {
        let first = buttons[i];
        for (let j = 0; j < buttons.length; j++) {
            let second = buttons[j];
            for (let k = 0; k < buttons.length; k++) {
                let third = buttons[k];
                let outcome = pressThreeSequence(first, second, third); 
                possibleVals.add(outcome);
            }
            let outcome = pressTwoSequence(first, second);
            possibleVals.add(outcome);
        }
        let outcome = pressButton(first, 0);
        possibleVals.add(outcome);
    }

    return [...possibleVals].reduce((a,b) => a+b);
}

function part2(input) {
    const buttons = buildMicrowave(input);
    
    let possibleVals = new Set();
    let queue = [0];
    // while we have something to eval, loop
    // grab one off of the queue
    // apply a button press for all buttons 
    //      check if the number would go beyond 4 digits, if not, put in possible values and push to queue
    while (queue.length > 0) {
        let curVal = queue.shift();
        for (button of buttons) {
            let nextVal = pressButton(button, curVal);
            if (nextVal <= 9999) {
                if (!possibleVals.has(nextVal)) {
                    queue.push(nextVal);
                    possibleVals.add(nextVal);
                }
            }
        }
    }

    return [...possibleVals].reduce((a,b) => a+b);
}

console.log("Part 1 - " + part1(input));
console.log("Part 2 - " + part2(input));


// console.log(pressButton(['add',3], 0));
// console.log(pressButton(['add',3], 3));
// console.log(pressButton(['mult',11], 0));
// console.log(pressButton(['mult',11], 123));
// console.log(pressButton(['div',7], 118));
// console.log(pressButton(['div',7], 16));
// console.log(pressButton(['repl',[1,8]], 101));
// console.log(pressButton(['repl',[0,8]], 0));
// console.log(pressButton(['oct',0], 123));
// console.log(pressButton(['oct',0], 173));
// console.log(pressButton(['bksp',0], 26));
// console.log(pressButton(['bksp',0], 2));