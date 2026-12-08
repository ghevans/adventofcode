const _ = require('lodash');
const {input, testInput} = require('./input');
const helper = require('../../helpers')

function part1(input) {
    let locs = new Map();
    while(input.length > 0) {
        let inst = input.shift();
        let parts = inst.split(' ');
        switch(parts.length) {
            case 4: // actual
                locs.set(parts[0], parts[3].split(',').map(Number));
                break;
            case 5: // from
                let relative = parts[4];
                if (locs.has(relative)) {
                    let [moveX, moveY] = parts[2].split(',').map(Number);
                    let [x, y] = locs.get(relative);
                    locs.set(parts[0], [(x+moveX), (y+moveY)])
                } else {
                    input.push(inst);
                }
                break;
            case 6: // between
                let first = parts[3], second = parts[5];
                if(locs.has(first) && locs.has(second)) {
                    let firstLoc = locs.get(first), secondLoc = locs.get(second);
                    locs.set(parts[0], [(firstLoc[0]+secondLoc[0])/2, (firstLoc[1]+secondLoc[1])/2])
                } else {
                    input.push(inst);
                }
                break;
        }

        if (locs.has('SHOVEL')) {
            break;
        }
    }
    return locs.get('SHOVEL');
}


function part2(input) {
    findPoints(input)
    //Start at - GG is between X and DFVGMW
    let locs = new Map();
    locs.set('GG', new Set(['GG is between X and DFVGMW']))

    let queue = ['X']
    while(queue.length > 0) {
        let target = queue.shift();
        const regex = new RegExp(`\\b${target}\\b`);
        const matches = input.filter(line => regex.test(line));
        
        for (let line of matches) {
            let parts = line.split(' ');
            switch(parts.length) {
                case 4: // actual (A is at 10606,13707)
                    if (!locs.has(parts[0])) {
                        locs.set(parts[0], new Set());
                    }
                    locs.get(parts[0]).add(line);
                    break;
                case 5: // from (B is +17,-161 from A)
                    if (!locs.has(parts[0])) {
                        locs.set(parts[0], new Set());
                        queue.push(parts[0])
                    }
                    locs.get(parts[0]).add(line);

                    if(!locs.has(parts[4])) {
                        locs.set(parts[4], new Set());
                        queue.push(parts[4])
                    }
                    locs.get(parts[4]).add(line);
                    break;
                case 6: // between (D is between E and B)
                    let key = parts[0], first = parts[3], second = parts[5];
                    if (!locs.has(key)) {
                        locs.set(key, new Set());
                    }
                    locs.get(key).add(line);
                    
                    if (!locs.has(first)) {
                        locs.set(first, new Set());
                        queue.push(first);
                    }
                    locs.get(first).add(line);
                    
                    if (!locs.has(second)) {
                        locs.set(second, new Set());
                        queue.push(second);
                    }
                    locs.get(second).add(line);
                    break
            }
        }
    }
    // console.log(locs)
}

function parse(input) {
    let locs = new Map();
    let queue = new Set([...input]);


    while(queue.size > 0) {
        let inst = queue.values().next().value;
        if (inst !== undefined) {
            queue.delete(inst);
        }

        let parts = inst.split(' ');
        if (!locs.has(parts[0])) {
            switch(parts.length) {
                case 4: // actual
                    locs.set(parts[0], {type: 'act', pos: parts[3].split(',').map(Number)});
                    break;
                case 5: // from
                    // let relative = parts[4];
                    // if (locs.has(relative)) {
                        let [moveX, moveY] = parts[2].split(',').map(Number);
                        // let [x, y] = locs.get(relative);
                        locs.set(parts[0], {type: 'from', pos: parts[2].split(',').map(Number)});
                    // } else {
                    //     let [moveX, moveY] = parts[2].split(',').map(Number);
                    //     let instruction = `${parts[4]} is ${-1*moveX},${-1*moveY} from ${parts[0]}`;
                    //     // console.log(`ORIGINAL: ${inst}`)
                    //     // console.log(`UPDATED: ${instruction}`)
                    //     // input.push(instruction);
                    //     queue.add(instruction)
                    // }
                    break;
                case 6: // between
                    let first = parts[3], second = parts[5];
                    // if(locs.has(first) && locs.has(second)) {
                    // let firstLoc = locs.get(first), secondLoc = locs.get(second);
                    locs.set(parts[0], {type: 'btwn', pos: [first, second]});
                    // } else {
                    //     queue.add(inst);
                    // }
                    break;
            }
        }
    }

    const sortedAsc = new Map(
        [...locs.entries()].sort((a, b) => a[0].localeCompare(b[0]))
    );
    return sortedAsc;
}

// console.log("Part 1 - " + part1(input));
console.log("Part 2 - " + part2(input));