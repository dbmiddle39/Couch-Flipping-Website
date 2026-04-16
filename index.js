const fileInput = document.getElementById("formFileMultiple");
const output = document.getElementById("fileOutput");
const deleteAllBtn = document.getElementById("deleteAllBtn");

window.onload = function () {
  document.getElementById("couchForm").reset();
};

fileInput.addEventListener("change", (e) => {
  output.innerHTML = "";
  const files = Array.from(fileInput.files);
  if (files.length > 0) {
    // 2. Show the single button
    deleteAllBtn.style.display = "block";

    // 3. Render file names
    files.forEach((file) => {
      const li = document.createElement("li");
      li.textContent = file.name;
      output.appendChild(li);
    });
  } else {
    // 4. Hide if no files
    deleteAllBtn.style.display = "none";
  }
});

deleteAllBtn.addEventListener("click", function (e) {
  e.preventDefault();
  fileInput.value = "";
  output.innerHTML = "";
  deleteAllBtn.style.display = "none";
});

function clearForm() {
  document.getElementById("couchForm");
}
