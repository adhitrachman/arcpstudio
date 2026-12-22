// DOM Elements
const loginWrapper = document.getElementById("login-wrapper");
const loginForm = document.getElementById("login-form");
const cmsWrapper = document.getElementById("cms-wrapper");
const cmsForm = document.getElementById("cms-form");
const logoutBtn = document.getElementById("logout-btn");
const toast = document.getElementById("status-toast");
const toastText = document.getElementById("status-text");
const toastSpinner = document.getElementById("status-spinner");

// Portfolio dialog elements
const portfolioDialog = document.getElementById("portfolio-dialog");
const portfolioItemForm = document.getElementById("portfolio-item-form");
const dialogTitle = document.getElementById("dialog-title");
const dialogItemIndex = document.getElementById("dialog-item-index");
const dialogCategory = document.getElementById("dialog-category");
const dialogItemTitle = document.getElementById("dialog-item-title");
const dialogDescription = document.getElementById("dialog-description");
const dialogVideoUrl = document.getElementById("dialog-video-url");
const dialogThumbnail = document.getElementById("dialog-thumbnail");
const dialogDuration = document.getElementById("dialog-duration");
const dialogBeforeImage = document.getElementById("dialog-before-image");
const dialogAfterImage = document.getElementById("dialog-after-image");
const addPortfolioItemBtn = document.getElementById("add-portfolio-item-btn");
const portfolioItemsList = document.getElementById("portfolio-items-list");

// In-memory data store
let currentContent = {
  profile: {},
  hero: {},
  about: {},
  showreel: {},
  contact: {},
  portfolio_items: []
};

// Check session on load
document.addEventListener("DOMContentLoaded", checkSession);

// Password visibility toggle
const passwordToggle = document.querySelector("[data-password-toggle]");
passwordToggle?.addEventListener("click", () => {
  const passwordInput = document.querySelector(`#${passwordToggle.getAttribute("aria-controls")}`);
  const isVisible = passwordInput.type === "text";
  passwordInput.type = isVisible ? "password" : "text";
  passwordToggle.setAttribute("aria-label", isVisible ? "Show password" : "Hide password");
});

// Handle Login
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  showToast("Signing in...", true);
  
  const username = loginForm.elements.username.value;
  const password = loginForm.elements.password.value;
  
  try {
    const response = await fetch("api/login.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });
    
    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.error || "Login failed");
    }
    
    hideToast();
    showEditorView();
    await loadContent();
  } catch (error) {
    showToast(error.message, false, true);
  }
});

// Handle Logout
logoutBtn.addEventListener("click", async () => {
  showToast("Signing out...", true);
  try {
    await fetch("api/logout.php", { method: "POST" });
    hideEditorView();
    showToast("Signed out successfully", false);
  } catch (error) {
    showToast("Logout failed", false, true);
  }
});

// Check Session
async function checkSession() {
  try {
    const response = await fetch("api/session.php");
    const result = await response.json();
    if (result.authenticated) {
      showEditorView();
      await loadContent();
    } else {
      hideEditorView();
    }
  } catch (error) {
    hideEditorView();
  }
}

function showEditorView() {
  loginWrapper.style.display = "none";
  cmsWrapper.style.display = "block";
}

function hideEditorView() {
  loginWrapper.style.display = "flex";
  cmsWrapper.style.display = "none";
}

// Load Content from DB
async function loadContent() {
  showToast("Loading content...", true);
  try {
    const response = await fetch("api/content.php");
    if (!response.ok) throw new Error("Could not load content");
    
    currentContent = await response.json();
    populateForm(currentContent);
    renderPortfolioList();
    
    showToast("Content loaded successfully", false);
  } catch (error) {
    showToast(error.message, false, true);
  }
}

// Helper to access nested objects via path string (e.g. 'profile.name')
function getPathValue(obj, path) {
  return path.split(".").reduce((val, key) => val?.[key], obj);
}

// Helper to write to nested objects via path string
function setPathValue(obj, path, value) {
  const keys = path.split(".");
  const lastKey = keys.pop();
  const parent = keys.reduce((o, k) => {
    o[k] = o[k] || {};
    return o[k];
  }, obj);
  parent[lastKey] = value;
}

function populateForm(content) {
  // Bind input fields by name attribute matching path (e.g. name="profile.name")
  Array.from(cmsForm.elements).forEach(field => {
    if (!field.name) return;
    const value = getPathValue(content, field.name);
    field.value = value ?? "";
  });
  
  // Set up previews
  updatePreviewImage("portrait-preview", content.about?.portrait_image);
  updatePreviewImage("favicon-preview", content.profile?.favicon);
}

function updatePreviewImage(imgId, src) {
  const img = document.getElementById(imgId);
  if (img) {
    if (src) {
      img.src = src;
      img.style.display = "block";
    } else {
      img.src = "";
      img.style.display = "none";
    }
  }
}

// Render Portfolio items rows
function renderPortfolioList() {
  const items = currentContent.portfolio_items || [];
  if (items.length === 0) {
    portfolioItemsList.innerHTML = `<p style="text-align:center;padding:24px;color:var(--muted);font-family:var(--mono);font-size:13px">No items yet. Click button below to add.</p>`;
    return;
  }
  
  let html = "";
  items.forEach((item, idx) => {
    const catLabel = item.category.replace("_", " ");
    html += `
      <div class="portfolio-item-row">
        <span class="category-tag">${escapeHtml(catLabel)}</span>
        <div class="item-title">${escapeHtml(item.title || "Untitled")}</div>
        <div class="item-actions">
          <button type="button" class="btn btn-ghost" onclick="moveItem(${idx}, -1)" ${idx === 0 ? "disabled" : ""}>↑</button>
          <button type="button" class="btn btn-ghost" onclick="moveItem(${idx}, 1)" ${idx === items.length - 1 ? "disabled" : ""}>↓</button>
          <button type="button" class="btn btn-ghost" style="color:var(--accent)" onclick="openPortfolioDialog(${idx})">Edit</button>
          <button type="button" class="btn btn-danger" onclick="deleteItem(${idx})">Delete</button>
        </div>
      </div>
    `;
  });
  portfolioItemsList.innerHTML = html;
}

// Move Item (Sort order swap)
function moveItem(index, direction) {
  const targetIndex = index + direction;
  const items = currentContent.portfolio_items;
  if (targetIndex < 0 || targetIndex >= items.length) return;
  
  // Swap
  const temp = items[index];
  items[index] = items[targetIndex];
  items[targetIndex] = temp;
  
  renderPortfolioList();
}

// Delete Item
function deleteItem(index) {
  if (confirm("Are you sure you want to delete this portfolio item?")) {
    currentContent.portfolio_items.splice(index, 1);
    renderPortfolioList();
  }
}

// Portfolio Dialog Logic
addPortfolioItemBtn.onclick = () => openPortfolioDialog(-1);

function openPortfolioDialog(index = -1) {
  portfolioItemForm.reset();
  dialogItemIndex.value = index;
  
  // Set images src to empty
  updatePreviewImage("dialog-thumbnail-preview", "");
  updatePreviewImage("dialog-before-preview", "");
  updatePreviewImage("dialog-after-preview", "");
  
  if (index === -1) {
    dialogTitle.textContent = "Add Portfolio Item";
    dialogCategory.value = "short_form";
  } else {
    dialogTitle.textContent = "Edit Portfolio Item";
    const item = currentContent.portfolio_items[index];
    dialogCategory.value = item.category;
    dialogItemTitle.value = item.title;
    dialogDescription.value = item.description || "";
    dialogVideoUrl.value = item.video_url || "";
    dialogThumbnail.value = item.thumbnail || "";
    dialogDuration.value = item.duration || "0:00";
    dialogBeforeImage.value = item.before_image || "";
    dialogAfterImage.value = item.after_image || "";
    
    // Set previews
    updatePreviewImage("dialog-thumbnail-preview", item.thumbnail);
    updatePreviewImage("dialog-before-preview", item.before_image);
    updatePreviewImage("dialog-after-preview", item.after_image);
  }
  
  toggleDialogFields();
  portfolioDialog.classList.add("active");
}

function closePortfolioDialog() {
  portfolioDialog.classList.remove("active");
}

function toggleDialogFields() {
  const cat = dialogCategory.value;
  const videoField = document.getElementById("dialog-video-field");
  const thumbnailField = document.getElementById("dialog-thumbnail-field");
  const gradingFields = document.getElementById("dialog-grading-fields");
  
  if (cat === "color_grading") {
    videoField.style.display = "none";
    thumbnailField.style.display = "none";
    gradingFields.style.display = "block";
    
    // Disable required fields
    document.getElementById("dialog-video-url").required = false;
  } else {
    videoField.style.display = "block";
    thumbnailField.style.display = "block";
    gradingFields.style.display = "none";
    
    document.getElementById("dialog-video-url").required = true;
  }
}

// Portfolio Dialog Submit
portfolioItemForm.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const index = parseInt(dialogItemIndex.value);
  const cat = dialogCategory.value;
  
  const itemData = {
    category: cat,
    title: dialogItemTitle.value,
    description: dialogDescription.value,
    video_url: cat !== "color_grading" ? dialogVideoUrl.value : "",
    thumbnail: cat !== "color_grading" ? dialogThumbnail.value : "",
    duration: cat !== "color_grading" ? (dialogDuration.value || "0:00") : "0:00",
    before_image: cat === "color_grading" ? dialogBeforeImage.value : "",
    after_image: cat === "color_grading" ? dialogAfterImage.value : ""
  };
  
  if (index === -1) {
    currentContent.portfolio_items.push(itemData);
  } else {
    currentContent.portfolio_items[index] = itemData;
  }
  
  renderPortfolioList();
  closePortfolioDialog();
});

// Image Upload AJAX
async function uploadImage(inputEl, targetFieldId) {
  if (!inputEl.files || !inputEl.files[0]) return;
  
  const file = inputEl.files[0];
  const formData = new FormData();
  formData.append("image", file);
  
  showToast("Uploading file...", true);
  
  try {
    const response = await fetch("api/upload.php", {
      method: "POST",
      body: formData
    });
    
    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.error || "Upload failed");
    }
    
    // Set value in text input
    if (targetFieldId.startsWith("dialog-")) {
      document.getElementById(targetFieldId).value = result.path;
      updatePreviewImage(targetFieldId + "-preview", result.path);
    } else {
      const fieldEl = document.querySelector(`input[name="${targetFieldId}"]`);
      if (fieldEl) {
        fieldEl.value = result.path;
      }
      if (targetFieldId === "about.portrait_image") {
        updatePreviewImage("portrait-preview", result.path);
      }
      if (targetFieldId === "profile.favicon") {
        updatePreviewImage("favicon-preview", result.path);
      }
    }
    
    showToast("File uploaded successfully", false);
  } catch (error) {
    showToast(error.message, false, true);
  }
}

// Save all CMS settings
cmsForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  showToast("Saving all changes...", true);
  
  // Bind form settings inputs back to currentContent structure
  Array.from(cmsForm.elements).forEach(field => {
    if (!field.name) return;
    setPathValue(currentContent, field.name, field.value);
  });
  
  try {
    const response = await fetch("api/content.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(currentContent)
    });
    
    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.error || "Save failed");
    }
    
    showToast("All changes saved successfully!", false);
  } catch (error) {
    showToast(error.message, false, true);
  }
});

// Toast Notifications
function showToast(message, isSpinning = false, isError = false) {
  toastText.textContent = message;
  toastSpinner.style.display = isSpinning ? "block" : "none";
  
  toast.classList.toggle("error", isError);
  toast.classList.add("active");
  
  if (!isSpinning) {
    setTimeout(hideToast, 4000);
  }
}

function hideToast() {
  toast.classList.remove("active");
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// Change Password Event Listener
const changePasswordButton = document.querySelector("#change-password-button");
const changePasswordStatus = document.querySelector("#change-password-status");

changePasswordButton?.addEventListener("click", async () => {
  const currentPassword = document.querySelector("#change-current-password").value;
  const newPassword = document.querySelector("#change-new-password").value;
  const confirmPassword = document.querySelector("#change-confirm-password").value;

  if (changePasswordStatus) {
    changePasswordStatus.textContent = "";
    changePasswordStatus.style.color = "";
  }

  if (!currentPassword || !newPassword || !confirmPassword) {
    showPasswordStatus("All fields are required.", true);
    return;
  }

  if (newPassword !== confirmPassword) {
    showPasswordStatus("New passwords do not match.", true);
    return;
  }

  if (newPassword.length < 6) {
    showPasswordStatus("New password must be at least 6 characters.", true);
    return;
  }

  try {
    changePasswordButton.disabled = true;
    showPasswordStatus("Updating password...", false);

    const response = await fetch("api/change-password.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPassword, newPassword, confirmPassword })
    });

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.error || "Failed to update password");
    }

    showPasswordStatus("Password updated successfully!", false);
    
    // Clear inputs
    document.querySelector("#change-current-password").value = "";
    document.querySelector("#change-new-password").value = "";
    document.querySelector("#change-confirm-password").value = "";
  } catch (error) {
    showPasswordStatus(error.message, true);
  } finally {
    changePasswordButton.disabled = false;
  }
});

function showPasswordStatus(message, isError = false) {
  if (!changePasswordStatus) return;
  changePasswordStatus.textContent = message;
  changePasswordStatus.style.color = isError ? "#E5484D" : "var(--teal)";
}
