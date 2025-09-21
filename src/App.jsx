import "./styles.css";
import { useState, useEffect } from "react";
import SearchBar from "./components/Searchbar";
import Button from "./components/Button";
import ImageGallery from "./components/ImageGallery";
import ImageGalleryItem from "./components/ImageGalleryItem";
import Loader from "./components/Loader";
import Modal from "./components/Modal";

function App() {
  const [query, setQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [totalHits, setTotalHits] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);

  const handleSearch = (newQuery) => {
    console.log(newQuery);

    if (newQuery === "") return;

    setSearchTerm(newQuery);
    setImages([]);
    setPage(1);
  };

  useEffect(() => {
    if (searchTerm === "") return;
    const fetchImages = async () => {
      setLoading(true);
      try {
         const response = await fetch (
          `https://pixabay.com/api/?q=${searchTerm}&page=${page}&key=48165883-65f9cee792e12f4d73d6b41d8&image_type=photo&orientation=horizontal&per_page=12`
        );
      const data = await response.json();
      const filtered = data.hits.map(({ id, webformatURL, largeImageURL }) => ({ id, webformatURL, largeImageURL }));
      setImages(prevImages => [...prevImages, ...filtered]);
    } catch (error) {
        console.log(error);
    } finally {
      setLoading(false);
    }
    };

    fetchImages();
  }, [searchTerm, page]);

  const handleLoadMore = () => {
    setPage(prevPage => prevPage + 1);
  }
  
  const openModal = (image) => {
    setSelectedImage(image);
  }

  const closeModal = () => {
    setSelectedImage(null);
  }

  return (
    <>
      <SearchBar query={query} setQuery={setQuery} onSubmit={handleSearch} />
      <ImageGallery images={images} onImageClick={openModal} />
      <ImageGalleryItem />
      {loading && <Loader />}
      {!loading && images.length > 0 && <Button onClick={handleLoadMore} />}
      {selectedImage && <Modal image={selectedImage} onClose={closeModal} />}
    </>
  );
}

export default App;
