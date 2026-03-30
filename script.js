let employees = [];

const nameInput = document.getElementById('name');
const professionInput = document.getElementById('profession');
const ageInput = document.getElementById('age');
const addBtn = document.getElementById('add-btn');
const messageContainer = document.getElementById('message-container');
const employeeList = document.getElementById('employee-list');

function renderEmployees() {
    if (employees.length === 0) {
        employeeList.innerHTML = '<p style="font-family: Arial, sans-serif;">You have 0 Employees.</p>';
        return;
    }

    // .join('') fixes the comma glitch from your screenshot
    employeeList.innerHTML = employees.map(emp => `
        <div class="employee-row">
            <div class="data-pill">
                <span>${emp.name}</span>
                <span>${emp.profession}</span>
                <span>${emp.age}</span>
            </div>
            <button class="delete-btn" onclick="deleteUser(${emp.id})">Delete</button>
        </div>
    `).join('');
}

addBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    const profession = professionInput.value.trim();
    const age = ageInput.value.trim();

    if (!name || !profession || !age) {
        messageContainer.innerHTML = '<p class="error-text">Error :Please Make sure All the field before adding in an employee</p>';
        return;
    }

    const newEmployee = {
        id: Date.now(),
        name,
        profession,
        age
    };

    employees.push(newEmployee);
    messageContainer.innerHTML = '<p class="success-text">Success : Employee Added</p>';
    
    nameInput.value = '';
    professionInput.value = '';
    ageInput.value = '';

    renderEmployees();
});

window.deleteUser = function(id) {
    employees = employees.filter(emp => emp.id !== id);
    renderEmployees();
};