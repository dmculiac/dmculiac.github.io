'use strict';
for (const [id, open] of [['expand',true],['collapse',false]]) {
  document.getElementById(id).addEventListener('click', () => {
    document.querySelectorAll('main details').forEach(entry => { entry.open = open; });
  });
}
