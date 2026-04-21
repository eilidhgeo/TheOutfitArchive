function makeItems(category, files) {
  return files.map((entry) => {
    const file = typeof entry === "string" ? entry : entry.file;
    return {
    name: file.replace(".png", "").replace(`${category}-`, "").replaceAll("-", " ").toUpperCase(),
    src: `assets/cutouts/${file}`,
    alt: `${category} garment`,
    scale: typeof entry === "string" ? "" : entry.scale || "",
    };
  });
}

const wardrobe = {
  tops: makeItems("top", [
    "top-834a8177.png",
    "top-834a8166.png",
    "top-834a8178.png",
    "top-834a8149.png",
    "top-834a8152.png",
    "top-834a8154.png",
    "top-834a8161.png",
    "top-834a8170.png",
    "top-834a8173.png",
    "top-834a8185.png",
    "top-834a8186.png",
    "top-834a8190.png",
    "top-834a8193.png",
    "top-834a8196.png",
    "top-834a8197.png",
    "top-834a8200.png",
    "top-834a8211.png",
    "top-834a8212.png",
    "top-834a8218.png",
    "top-834a8223.png",
    "top-834a8228.png",
    "top-834a8234.png",
    "top-black.png",
    "top-cream.png",
    "top-leopard.png",
  ]),
  bottoms: makeItems("bottom", [
    "bottom-834a8056.png",
    "bottom-834a8070.png",
    "bottom-834a8075.png",
    "bottom-834a8077.png",
    "bottom-834a8079.png",
    "bottom-834a8085.png",
    "bottom-834a8089.png",
    "bottom-834a8093.png",
    "bottom-834a8100.png",
    "bottom-834a8107.png",
    { file: "bottom-834a8111.png", scale: "compact" },
    { file: "bottom-834a8113.png", scale: "compact" },
    { file: "bottom-834a8120.png", scale: "compact" },
    { file: "bottom-834a8123.png", scale: "compact" },
    { file: "bottom-834a8133.png", scale: "compact" },
    { file: "bottom-834a8136.png", scale: "compact" },
    { file: "bottom-834a8139.png", scale: "compact" },
    { file: "bottom-black.png", scale: "compact" },
    "bottom-denim.png",
    "bottom-grey.png",
    { file: "shoe-img-8522.png", scale: "compact" },
    { file: "shoe-img-8526.png", scale: "compact" },
    "shoe-img-8537.png",
    { file: "top-834a8145.png", scale: "compact" },
    { file: "top-834a8226.png", scale: "compact" },
  ]),
  shoes: makeItems("shoe", [
    "shoe-img-8418.png",
    "shoe-img-8432.png",
    "shoe-img-8435.png",
    "shoe-img-8441.png",
    "shoe-img-8455.png",
    "shoe-img-8475.png",
    "shoe-img-8483.png",
    "shoe-img-8498.png",
    "shoe-img-8504.png",
    "shoe-img-8508.png",
    "shoe-pink.png",
    "shoe-silver.png",
    "top-834a8239.png",
    "top-834a8245.png",
    "top-834a8246.png",
    "top-834a8257.png",
    "top-834a8263.png",
    "top-834a8272.png",
    "top-834a8283.png",
    "top-834a8289.png",
    "top-834a8297.png",
    "top-834a8304.png",
    "top-834a8316.png",
    "top-834a8323.png",
  ]),
};

const productPhotos = [
  { src: "assets/book-gallery/book-photo-8658.png", alt: "The Outfit Archive book held in a studio photograph" },
  { src: "assets/book-gallery/book-photo-8696.png", alt: "Open printed archive book in a studio photograph" },
  { src: "assets/book-gallery/book-photo-8700.png", alt: "Printed archive book product photograph" },
  { src: "assets/book-gallery/book-photo-8715.png", alt: "Printed archive book pages in a studio photograph" },
];

const state = {
  tops: 0,
  bottoms: 0,
  shoes: 0,
  saved: 0,
};

const rows = document.querySelectorAll(".garment-row");
const saveNote = document.querySelector("#save-note");
const randomiseButton = document.querySelector("[data-randomise]");
const saveButton = document.querySelector("[data-save]");
const uploadCategory = document.querySelector("#upload-category");
const uploadName = document.querySelector("#upload-name");
const uploadPhoto = document.querySelector("#upload-photo");
const galleryImage = document.querySelector(".book-product-image");
const galleryButtons = document.querySelectorAll("[data-gallery-direction]");
let productPhotoIndex = 0;

function renderRow(row) {
  const category = row.dataset.category;
  const item = wardrobe[category][state[category]];
  const image = row.querySelector("img");

  image.src = item.src;
  image.alt = item.alt;
  image.dataset.scale = item.scale;
}

function move(category, direction) {
  const items = wardrobe[category];
  state[category] = (state[category] + direction + items.length) % items.length;
  renderRow(document.querySelector(`[data-category="${category}"]`));
}

rows.forEach((row) => {
  row.querySelectorAll("[data-direction]").forEach((button) => {
    button.addEventListener("click", () => {
      move(row.dataset.category, Number(button.dataset.direction));
    });
  });
});

randomiseButton.addEventListener("click", () => {
  Object.keys(wardrobe).forEach((category) => {
    state[category] = Math.floor(Math.random() * wardrobe[category].length);
  });
  rows.forEach(renderRow);
});

saveButton.addEventListener("click", () => {
  state.saved += 1;
  saveNote.textContent = `Saved look ${String(state.saved).padStart(3, "0")} to your private archive.`;
});

uploadPhoto.addEventListener("change", () => {
  const file = uploadPhoto.files[0];

  if (!file) {
    return;
  }

  const category = uploadCategory.value;
  const name = uploadName.value.trim() || "New archive piece";
  const src = URL.createObjectURL(file);

  wardrobe[category].push({ name, src, alt: name });
  state[category] = wardrobe[category].length - 1;
  renderRow(document.querySelector(`[data-category="${category}"]`));
  saveNote.textContent = `${name} added to ${category}.`;
});

galleryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    productPhotoIndex =
      (productPhotoIndex + Number(button.dataset.galleryDirection) + productPhotos.length) %
      productPhotos.length;
    galleryImage.src = productPhotos[productPhotoIndex].src;
    galleryImage.alt = productPhotos[productPhotoIndex].alt;
  });
});

rows.forEach(renderRow);
