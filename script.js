document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate');
    const genderSelect = document.getElementById('gender');
    const quantityInput = document.getElementById('quantity');
    const namesContainer = document.getElementById('names-container');

    const maleNames = ['James', 'John', 'Robert', 'Michael', 'William', 'David', 'Richard', 'Joseph', 'Thomas', 'Charles'];
    const femaleNames = ['Mary', 'Patricia', 'Jennifer', 'Linda', 'Elizabeth', 'Barbara', 'Susan', 'Jessica', 'Sarah', 'Karen'];
    const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];

    generateBtn.addEventListener('click', () => {
        const gender = genderSelect.value;
        const quantity = quantityInput.value;
        namesContainer.innerHTML = '';

        for (let i = 0; i < quantity; i++) {
            let firstName;
            if (gender === 'male') {
                firstName = maleNames[Math.floor(Math.random() * maleNames.length)];
            } else if (gender === 'female') {
                firstName = femaleNames[Math.floor(Math.random() * femaleNames.length)];
            } else {
                const allFirstNames = [...maleNames, ...femaleNames];
                firstName = allFirstNames[Math.floor(Math.random() * allFirstNames.length)];
            }
            const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
            const nameItem = document.createElement('div');
            nameItem.classList.add('name-item');
            nameItem.textContent = `${firstName} ${lastName}`;
            namesContainer.appendChild(nameItem);
        }
    });
});