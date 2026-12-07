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
    let locs = new Map();

    let noopCount = 0;
    while(input.length > 0) {
        let inst = input.shift();
        let parts = inst.split(' ');
        switch(parts.length) {
            case 4: // actual
                locs.set(parts[0], parts[3].split(',').map(Number));
                noopCount = 0;
                break;
            case 5: // from
                let relative = parts[4];
                if (locs.has(relative)) {
                    let [moveX, moveY] = parts[2].split(',').map(Number);
                    let [x, y] = locs.get(relative);
                    locs.set(parts[0], [(x+moveX), (y+moveY)]);
                    noopCount = 0;
                } else {
                    input.push(inst);
                    noopCount++;
                }
                break;
            case 6: // between
                let first = parts[3], second = parts[5];
                if(locs.has(first) && locs.has(second)) {
                    let firstLoc = locs.get(first), secondLoc = locs.get(second);
                    locs.set(parts[0], [(firstLoc[0]+secondLoc[0])/2, (firstLoc[1]+secondLoc[1])/2]);
                    noopCount = 0;
                } else {
                    input.push(inst);
                    noopCount++;
                }
                break;
        }

        if (noopCount > 1000) {
            break;
        }
    }
    // console.log(locs.size)
    // console.log([...locs.values()])

    print([...locs.values()]);


    return locs.get('X');
}

function print(points) {
    let minX = Infinity, maxX = -Infinity;
    let minY = Infinity, maxY = -Infinity;
    let activePoints = new Set();

    for (let [x,y] of points) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        activePoints.add(`${x},${y}`);
    }
    // console.log(`grid goes from ${minX},${minY} to ${maxX},${maxY}`)

    for (let y = minY; y <= maxY; y++) {
        let row = '';
        for (let x = minX; x <= maxX; x++) {
            row += activePoints.has(`${x},${y}`) ? '#' : '';
        }
        console.log(row);
    }
}

// console.log("Part 1 - " + part1(input));
console.log("Part 2 - " + part2(input));