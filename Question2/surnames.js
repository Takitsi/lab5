window.onload = function () {
  document.getElementById("blend-btn").addEventListener("click", function () {
    const output = document.getElementById("output");
    output.innerHTML = ""; // clear previous letters

    const surname = document.getElementById("surname").value.trim();
    if (!surname) return alert("Please enter a surname!");

    const font    = document.getElementById("font").value;
    const color   = document.getElementById("color-select").value;
    const size    = document.getElementById("font-size-input").value + "px";
    const pos     = document.querySelector("input[name='pos']:checked").value;

    let chars = surname.split("");
    if (pos === "rev") chars.reverse();

    chars.forEach(function (char, i) {
      const span = document.createElement("span");
      span.textContent = char;
      span.style.position   = "absolute";
      span.style.fontFamily = font;
      span.style.color      = color;
      span.style.fontSize   = size;

      if (pos === "rand") {
        // Random position: x 0-300px, y 0-100px
        span.style.left = Math.floor(Math.random() * 300) + "px";
        span.style.top  = Math.floor(Math.random() * 100) + "px";
      } else {
        const offset    = (i + 1) * 15;
        span.style.left = offset + "px";
        span.style.top  = offset + "px";
      }

      output.appendChild(span);
    });
  });
};