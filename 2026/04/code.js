const _ = require('lodash');
const {input, testInput} = require('./input');
const helper = require('../../helpers')

const allSameOrQuestionMark = (barcode) => {
    let charSet = new Set(barcode);
    if (charSet.size === 1 || (charSet.size === 2 && charSet.has('?'))) {
        return true;
    } else {
        return false;
    }
}

function part1(input) {
    let patternLengths = [];
    for (barcode of input) {
        if (allSameOrQuestionMark(barcode)) {
            patternLengths.push(1);
        } else {
            let options = buildOptions(barcode);
            let bestOption = options[0];
            for (option of options) {
                let pattern = findPattern(option);
                if (pattern.length < option.length) {
                    if (pattern.length < bestOption.length) {
                        bestOption = pattern;
                    }
                }
            }
            patternLengths.push(bestOption.length);

        }
    }
    return patternLengths.reduce((a,b) => a+b);
}

function findPattern(barcode) {
    for (let i = 1; i < barcode.length; i++) {
        let pattern = barcode.slice(0,i);
        let dupes = Math.ceil(barcode.length / pattern.length);

        let guess = pattern.repeat(dupes).slice(0,barcode.length);
        if (guess == barcode) {
            return pattern;
        }
    }
    return barcode;
}

function buildOptions(barcode) {
    let possibleVals = new Set(barcode);
    possibleVals.delete('?');
    possibleVals = [...possibleVals];

    let options = [];
    if (barcode[0] === '?') {
        for (val of possibleVals) {
            options.push(val);
        }
    } else {
        options.push([barcode[0]]);
    }

    for (let i = 1; i < barcode.length; i++) {
        if (barcode[i] === '?') {
            let newOptions = [];
            while(options.length > 0) {
                let curOption = options.pop();
                for(val of possibleVals) {
                    newOptions.push(curOption+val);
                }
            }
            options = newOptions;
        } else {
            for (let j = 0; j < options.length; j++) {
                options[j] = options[j] + barcode[i];
            }
        }
    }
    return options;
}

function part2(input) {
    return "tbd";
}

console.log("Part 1 - " + part1(input));
// console.log("Part 2 - " + part2(testInput));

// rbg
// vr
// ovyvo
// bvbg
// b
// r