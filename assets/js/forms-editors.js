/**
 * Form Editors
 */

'use strict';

(function () {


    const fullEditor = new Quill('#full-editor', {
        bounds: '#full-editor',
        placeholder: 'Type Something...',
        modules: {
          syntax: true,
          toolbar: fullToolbar
        },
        theme: 'snow'
      });
      
})();
