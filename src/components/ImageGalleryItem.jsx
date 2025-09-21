import "../styles.css";

export default function ImageGalleryItem({ image, onClick }) {
    if (!image) return null;

    return (
      <>
        <li className="gallery-item">
          <img src={image.webformatURL} alt="" className="image" onClick={onClick} />
        </li>
      </>
    );
};
