import "../styles.css";

export default function Button({ onClick }) {
    return (
      <>
        <div className="load-more">
          <button onClick={onClick}>Load more</button>
        </div>
      </>
    );
}
