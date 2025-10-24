var siteNameInput = document.getElementById("siteName");
var siteURLInput = document.getElementById("siteURL");
var addBtn = document.getElementById("addBtn");
var tableContent = document.getElementById("tableContent");

var bookmarks = JSON.parse(localStorage.getItem("bookmarksList")) || [];

displayBookmarks();

addBtn.onclick = function () {
  var name = siteNameInput.value.trim();
  var url = siteURLInput.value.trim();

  if (!name || !url) {
    alert("Please fill in both fields!");
    return;
  }

  if (!isValidURL(url)) {
    alert("Please enter a valid URL (e.g. https://example.com)");
    return;
  }

  var bookmark = { name: name, url: url };
  bookmarks.push(bookmark);
  localStorage.setItem("bookmarksList", JSON.stringify(bookmarks));

  clearInputs();
  displayBookmarks();
};

function displayBookmarks() {
  var html = "";
  for (var i = 0; i < bookmarks.length; i++) {
    html += `
      <tr>
        <td>${i + 1}</td>
        <td>${bookmarks[i].name}</td>
        <td><a href="${bookmarks[i].url}" target="_blank" class="btn btn-sm visit-btn">Visit</a></td>
        <td><button onclick="deleteBookmark(${i})" class="btn btn-sm delete-btn">Delete</button></td>
      </tr>
    `;
  }
  tableContent.innerHTML = html;
}

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  localStorage.setItem("bookmarksList", JSON.stringify(bookmarks));
  displayBookmarks();
}

function clearInputs() {
  siteNameInput.value = "";
  siteURLInput.value = "";
}

function isValidURL(url) {
  var pattern = /^(https?:\/\/)([\w\-])+\.([a-z]{2,})(\/\S*)?$/i;
  return pattern.test(url);
}
