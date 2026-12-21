const test = require('node:test');
const assert = require('node:assert');
const employees = [
    { id: 1, name: 'Rahul', role: 'Developer' },
    { id: 2, name: 'Amit', role: 'Tester' }
];

test('Employee list should contain two employees', () => {
    assert.strictEqual(employees.length, 2);
});