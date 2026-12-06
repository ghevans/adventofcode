const _ = require('lodash');
const {input, testInput} = require('./input');
const helper = require('../../helpers')

function part1(input) {
    let map = buildMap(input);
    let grid = buildGrid(map);
    // printGrid(grid);
    return grid[Math.floor(grid.length/2)][Math.floor(grid[0].length/2)];
}

function buildMap(input) {
    let grid = new Map();
    
    for (inst of input) {
        let [key,values] = inst.split('-');
        key = Number(key);
        values = values.split(',').map(Number);

        if (grid.has(key)) {
            grid.set(key, new Set([...grid.get(key),...values]));
        } else {
            grid.set(key,new Set(values));
        }

        for (val of values) {
            if (grid.has(val)) {
                grid.set(val, new Set([...grid.get(val), key]))
            } else {
                grid.set(val, new Set([key]));
            }
        }
    }

    return grid;
}

function buildGrid(nodes) {
    // Corners will always have only 2 neighbors
    const corner = [...nodes.keys()].find(k => nodes.get(k).size === 2);
    const visited = new Set([corner]);
    const rows = [[corner]];

    // Trace the top row along boundary nodes until the next corner
    let curr = corner;
    while (true) {
        const next = findNeighbor(nodes, curr, visited, 3);
        if (next === undefined) break;

        rows[0].push(next);
        visited.add(next);
        curr = next;

        // We've  hit the other corner
        if (nodes.get(curr).size === 2) 
            break;
    }

    // Build each row downward, going left->right until we've used the full grid
    while (visited.size < nodes.size) {
        let prevRow = rows[rows.length - 1];
        let nextRow = [];

        for (let node of prevRow) {
            let belowNode = findNeighbor(nodes, node, visited, 4); // size doesn't matter
            visited.add(belowNode);
            nextRow.push(belowNode);
        }

        rows.push(nextRow);
    }

    return rows;
}

function findNeighbor(grid, node, visited, size) {
  for (const neighbor of grid.get(node)) {
    if (!visited.has(neighbor) && grid.get(neighbor).size <= size) {
      return neighbor;
    }
  }
  return undefined;
}

function printGrid(grid) {
    // Draw grid with padding for different 
    const padWidth = Math.max(...[...grid.keys()].map(k => String(k).length));
    const pad = str => String(str).padStart(padWidth, ' ');

    let printedGrid = '';
    for (let i = 0; i < grid.length; i++) {
        let curRow = grid[i], curLine = '';
        for (let j = 0; j < curRow.length; j++) {
            curLine += pad(curRow[j]);
            curLine += (j < curRow.length-1) ? '--' : '';
        }
        curLine +='\n';
        printedGrid += curLine;
    }
    console.log(printedGrid)
}

// The light with ID 1 goes at coordinates 47,30.
// The light with ID 2 goes at coordinates 29,59.
// The light with ID 3 goes at coordinates 56,35.
function part2(input) {
    const grid = new Map();
    
    for (inst of input) {
        let [key,values] = inst.split('-');
        key = Number(key);
        values = values.split(',').map(Number);

        if (grid.has(key)) {
            grid.set(key, new Set([...grid.get(key),...values]));
        } else {
            grid.set(key,new Set(values));
        }

        for (val of values) {
            if (grid.has(val)) {
                grid.set(val, new Set([...grid.get(val), key]))
            } else {
                grid.set(val, new Set([key]));
            }
        }
    }
    let cleanGrid = printGrid(grid);
    return cleanGrid[Math.floor(cleanGrid.length/2)][Math.floor(cleanGrid[0].length/2)]
}

console.log("Part 1 - " + part1(input));
// console.log("Part 2 - " + part2(testInput));