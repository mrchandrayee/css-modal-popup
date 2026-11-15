# CSS Modal Popup — Runnable Project

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/css-modal-popup/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Recreated from the supplied 13.1-second screen recording.

## What is visible in the video

The video title reads **CSS Modal Popup**. The screen shows a black page with an `Open Modal` button. Clicking it reveals a centered white modal over a semi-transparent black overlay. The modal scales up into view. The modal content reads:

- `Modal Title`
- `This is a modal with animation.`
- `Close`

Clicking **Close** hides the modal with the reverse animation.

## Code transcribed from the visible editor

### HTML (visible in the recording)

```html
<button onclick="openModal()">Open Modal</button>
<div class="modal">
  <div class="modal-box">
    <h2>Modal Title</h2>
    <p>This is a modal with animation.</p>
    <button onclick="closeModal()">Close</button>
  </div>
</div>
```

### CSS (visible declarations transcribed)

```css
body {
  background-color: #000;
}

.modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  opacity: 0;
  pointer-events: none;
  transition: 0.4s;
}

.modal-box {
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  transform: scale(0.7);
  transition: 0.3s;
}
```

The recording shows the `.modal.show` and `.modal.show .modal-box` selectors being edited/used; their behavior is completed below to match the demonstrated open/close animation.

## Features
- Open modal button
- Centered modal overlay
- Fade-in/fade-out backdrop transition
- Scale-in/scale-out modal box animation
- Close button
- Additional convenience: click outside the modal or press Escape to close

## Run
Extract the ZIP and open `index.html` in a modern browser. No dependencies or installation are required.

## Project files
- `index.html`
- `style.css`
- `script.js`
- `README.md`

## Source accuracy
The HTML shown in the editor is legible and has been transcribed. Most of the CSS declarations are also readable and transcribed above. The JavaScript editor is only partly visible at the bottom of the recording; the small visible portion begins with `function openModal(){ document.querySelector(".modal").classL...`. The `classList.add("show")` and corresponding remove behavior are reconstructed from the UI's demonstrated interaction. This is a faithful runnable reconstruction, not a claim that every original source character was recovered.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
