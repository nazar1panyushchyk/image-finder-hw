import { useEffect } from "react";
import "../styles.css";

export default function Modal({ image, onClose }) {

  useEffect(() => {
     const handleKeyDown = (e) => {
       if (e.key === "Escape") {
         onClose();
       }
     };

     window.addEventListener("keydown", handleKeyDown);
     return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose])

  return (
    <>
      <div className="overlay" onClick={onClose}>
        <div className="modal">
          <img src={image.largeImageURL} alt="" onClick={() => openModal(img)} />
        </div>
      </div>
    </>
  );
}
