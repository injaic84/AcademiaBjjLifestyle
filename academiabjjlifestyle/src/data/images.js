// Finds images in src/assets, ignoring upper/lower case in the path
const files = import.meta.glob("../assets/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}", {
  eager: true,
  import: "default",
});

export const img = (path) => {
  const key = Object.keys(files).find((k) =>
    k.toLowerCase().endsWith("/" + path.toLowerCase()),
  );
  if (!key) console.warn(`Image not found: ${path}`);
  return files[key];
};
