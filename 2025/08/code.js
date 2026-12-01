const _ = require('lodash');
const {input, testInput} = require('./input');
const helper = require('../../helpers')

function part1(input) {
    let distMap = new Map();
    for (let i = 0; i < input.length; i++) {
        distMap.set(`${input[i]}`, Array(input.length).fill(0));
    }
    
    for (let i = 0; i < input.length - 1; i++) {
        let dists = distMap.get(`${input[i]}`);
        
        for (let j = i+1; j < input.length; j++) {
            console.log(`checking ${i} against ${j}`)
            let dist = j
            dists.push(dist);
        }
        distMap.set(`${box}`, dists);
    }
    console.log(distMap);
    return "tbd";
}

function part2(input) {
    return "tbd";
}

console.log("Part 1 - " + part1(testInput));
// console.log("Part 2 - " + part2(testInput));