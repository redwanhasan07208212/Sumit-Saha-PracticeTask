let form = document.getElementById("form");
let textArea = document.getElementById("textarea");
let button = document.getElementById("button");
let successMessage = document.getElementById("success");
let errorMessage = document.getElementById("error");
let loadingMessage = document.getElementById("loading");

form.onsubmit = handleFormSubmit;
textArea.oninput = handleTextAreaChange;

async function handleFormSubmit(e) {
  e.preventDefault();
  disable(textArea);
  disable(button);
  show(loadingMessage);
  hide(errorMessage);
  try {
    await submitForm(textArea.value);
    show(successMessage);
    hide(form);
  } catch (err) {
    show(errorMessage);
    errorMessage.textContent = err.message;
  } finally {
    hide(loadingMessage);
    enable(textArea);
    enable(button);
  }
}
function handleTextAreaChange() {
  if (textArea.value.length === 0) {
    disable(button);
  } else {
    enable(button);
  }
}
function hide(e) {
  e.style.display = "none";
}
function show(e) {
  e.style.display = "";
}
function enable(e) {
  e.disabled = false;
}
function disable(e) {
  e.disabled = true;
}

function submitForm(answer) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (answer.toLowerCase() === "dhaka") {
        resolve();
      } else {
        reject(new Error("Incorrect answer. Please try again."));
      }
    }, 3000);
  });
}
// function submitForm(answer) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (answer.toLowerCase() === "dhaka") {
//         resolve();
//       } else {
//         reject(new Error("Incorrect answer. Please try again."));
//       }
//     }, 1500);
//   });
// }
