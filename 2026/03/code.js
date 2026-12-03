const _ = require('lodash');
const {input, testInput} = require('./input');
const helper = require('../../helpers')

function part1(input) {
    let grid = input.split('\n').map(line => line.split(''));

    let squares = 0;
    for (let y = 0; y < grid.length; y++) {
        for (let x = 0; x < grid[0].length; x++) {
            if (grid[y][x] === '#') {
                for (x2 = x+1; x2 < grid[0].length; x2++) {
                    if (grid[y][x2] === '#') {
                        let y2 = y + (x2 - x);
                        if (grid?.[y2]?.[x] === '#' && grid?.[y2]?.[x2] === '#') {
                            squares++;
                        }
                    }
                }
            }
        }
    }

    return squares;
}

function part2(input) {
    let grid = input.split('\n').map(line => line.split(''));
    let trees = getTrees(grid);
    let squares = 0;

    for (let tree of trees) {
        for (let y = tree[0]; y < grid.length; y++) {
            for (let x = tree[1]+1; x < grid[0].length; x++) {
                if (grid[y][x] === '#') {
                    let tree3x = x - (y - tree[0]);
                    let tree3y = y + (x - tree[1]);

                    let tree4x = tree[1] - (y - tree[0]);
                    let tree4y = tree[0] + (x - tree[1]);

                    if (grid?.[tree3y]?.[tree3x] === '#' && grid?.[tree4y]?.[tree4x] === '#') {
                        squares++;
                    }
                }
            }
        }
    }


    return squares;
}

function getTrees(grid) {
    let locs = [];
    for (let y = 0; y < grid.length; y++) {
        for (let x = 0; x < grid[0].length; x++) {
            if (grid[y][x] === '#') {
                locs.push([y,x])
            }
        }
    }
    return locs;
}

console.log("Part 1 - " + part1(input));
console.log("Part 2 - " + part2(input));