// Get HTML elements
const cameraButton = document.getElementById("cameraButton");
const galleryButton = document.getElementById("galleryButton");

const cameraInput = document.getElementById("cameraInput");
const galleryInput = document.getElementById("galleryInput");

const imagePreview = document.getElementById("imagePreview");
const emptyMessage = document.getElementById("emptyMessage");

const incidentForm = document.getElementById("incidentForm");
const statusMessage = document.getElementById("statusMessage");

// Store selected images
let selectedImages = [];

// Open camera
cameraButton.addEventListener("click", () => {
  cameraInput.click();
});

// Open gallery
galleryButton.addEventListener("click", () => {
  galleryInput.click();
});

// Handle images from camera
cameraInput.addEventListener("change", () => {
  addImages(cameraInput.files);
  cameraInput.value = "";
});

// Handle images from gallery
galleryInput.addEventListener("change", () => {
  addImages(galleryInput.files);
  galleryInput.value = "";
});

// Add selected images
function addImages(files) {
  statusMessage.textContent = "";

  for (const file of files) {
    // Check that the file is an image
    if (!file.type.startsWith("image/")) {
      statusMessage.textContent = "Kun bildefiler er tillatt.";
      continue;
    }

    // Maximum file size: 10 MB
    if (file.size > 10 * 1024 * 1024) {
      statusMessage.textContent = "Bildet kan ikke være større enn 10 MB.";
      continue;
    }

    selectedImages.push({
      file: file,
      url: URL.createObjectURL(file),
    });
  }

  displayImages();
}

// Display selected images
function displayImages() {
  imagePreview.innerHTML = "";

  emptyMessage.hidden = selectedImages.length > 0;

  selectedImages.forEach((image, index) => {
    const imageContainer = document.createElement("div");
    imageContainer.className = "image-container";

    const img = document.createElement("img");
    img.src = image.url;
    img.alt = `Vedlagt bilde ${index + 1}`;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-button";
    removeButton.textContent = "Fjern bilde";

    removeButton.addEventListener("click", () => {
      removeImage(index);
    });

    imageContainer.appendChild(img);
    imageContainer.appendChild(removeButton);

    imagePreview.appendChild(imageContainer);
  });
}

// Remove selected image
function removeImage(index) {
  URL.revokeObjectURL(selectedImages[index].url);
  selectedImages.splice(index, 1);

  displayImages();
}

// Handle incident form
incidentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const description = document.getElementById("description").value.trim();

  if (!description) {
    statusMessage.textContent = "Vennligst beskriv avviket.";
    return;
  }

  // Prepare incident data for future backend integration
  const incidentData = {
    description: description,
    images: selectedImages.map((image) => image.file),
  };

  statusMessage.textContent =
    `Avvik klargjort med ${incidentData.images.length} bilde(r). ` +
    "Demo: Avviket er ikke sendt til en server.";
});
