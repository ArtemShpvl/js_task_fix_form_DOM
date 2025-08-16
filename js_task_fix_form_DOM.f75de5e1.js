'use strict';
const Allfields = document.body.querySelectorAll('.field input');
Allfields.forEach((input)=>{
    const label = document.createElement('label');
    label.classList.add('field-label');
    label.setAttribute('for', input.id);
    label.textContent = input.name[0].toUpperCase() + input.name.slice(1);
    input.placeholder = input.name[0].toUpperCase() + input.name.slice(1);
    input.parentElement.appendChild(label);
});

//# sourceMappingURL=js_task_fix_form_DOM.f75de5e1.js.map
