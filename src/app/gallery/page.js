import fs from "fs";
import path from "path";
import GalleryGrid from "../../components/GalleryGrid";

export const metadata = {
  title: "Gallery | Center State Construction, Inc.",
  description:
    "Explore our completed custom homes and remodeling projects across Ocala and Central Florida.",
};

const CATEGORIES = [
  { label: "ALL", folder: null },
  { label: "THE MEDITERRANEAN DREAM", folder: "The-Mediterranean-Dream" },
  { label: "THE DANVILLE", folder: "The-Danville" },
  { label: "THE CROFT", folder: "The-Croft" },
  { label: "THE MADISON", folder: "The-Madison" },
  { label: "THE BELLECHASE", folder: "The-Bellechase" },
  { label: "THE RICHMOND", folder: "The-Richmond" },
  { label: "THE BEACH HOUSE", folder: "The-Beach-House" },
  { label: "THE SOUTH POINT", folder: "The-South-Point" },
  { label: "THE DEL MAR", folder: "The-Del-Mar" },
  { label: "THE MONTICELLO", folder: "The-Monticello" },
  { label: "THE DERBY", folder: "The-Derby" },
  { label: "DERBY II", folder: "Derby-II" },
  { label: "THE DRAKE", folder: "The-Drake" },
];

function getGalleryImages() {
  const publicDir = path.join(process.cwd(), "public");
  const allImages = [];

  for (const cat of CATEGORIES) {
    if (!cat.folder) continue;
    const folderPath = path.join(publicDir, cat.folder);
    if (!fs.existsSync(folderPath)) continue;

    const files = fs
      .readdirSync(folderPath)
      .filter((f) => /\.(jpe?g|png|webp)$/i.test(f));

    for (const file of files) {
      allImages.push({
        src: `/${cat.folder}/${encodeURIComponent(file)}`,
        category: cat.label,
        title: cat.label
          .toLowerCase()
          .replace(/\b\w/g, (c) => c.toUpperCase()),
      });
    }
  }

  return allImages;
}

export default function GalleryPage() {
  const images = getGalleryImages();

  return (
    <main>
      {/* Gallery Hero */}
      <section className="about-hero-section">
        <div className="container">
          <div
            className="about-hero-box"
            style={{ backgroundImage: "url('/assets/galleryBGNEW.webp')" }}
          >
            <div className="about-hero-overlay" />
            <h1 className="about-hero-title">Gallery</h1>
          </div>
        </div>
      </section>

      {/* Filterable Gallery Grid + Lightbox */}
      <GalleryGrid categories={CATEGORIES} images={images} />
    </main>
  );
}
