"use strict";var Allfields=document.body.querySelectorAll(".field input");Allfields.forEach(function(e){var l=document.createElement("label");l.classList.add("field-label"),l.setAttribute("for",e.id),l.textContent=e.name[0].toUpperCase()+e.name.slice(1),e.placeholder=e.name[0].toUpperCase()+e.name.slice(1),e.parentElement.appendChild(l)});
//# sourceMappingURL=js_task_fix_form_DOM.0afb6959.js.map
