const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let todos = [];

function showMenu() {
    console.log('\n1. Add task');
    console.log('2. View tasks');
    console.log('3. Delete task');
    console.log('4. Exit');
    rl.question('\nChoice: ', handleInput);
}

function handleInput(choice) {
    if (choice === '1') {
        rl.question('Task: ', task => {
            todos.push({ task, done: false });
            console.log('Added.');
            showMenu();
        });
    } else if (choice === '2') {
        if (todos.length === 0) {
            console.log('No tasks.');
        } else {
            todos.forEach((t, i) => {
                console.log(`${i + 1}. [${t.done ? 'x' : ' '}] ${t.task}`);
            });
        }
        showMenu();
    } else if (choice === '3') {
        rl.question('Task number: ', num => {
            const index = parseInt(num) - 1;
            if (index >= 0 && index < todos.length) {
                todos.splice(index, 1);
                console.log('Deleted.');
            } else {
                console.log('Invalid.');
            }
            showMenu();
        });
    } else if (choice === '4') {
        rl.close();
    } else {
        showMenu();
    }
}

showMenu();
