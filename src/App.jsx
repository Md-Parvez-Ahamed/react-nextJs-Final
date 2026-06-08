export default function App() {
  return (
    <Toolbar
      onPlayMovie={() => alert("Playing")}
      onUploadImage={() => alert("Uploading")}
    />
  );
}

function Toolbar({ onPlayMovie, onUploadImage }) {
  return (
    <div>
      <Button onSmash={onPlayMovie}>Play Movie</Button>
      <Button onSmash={onUploadImage}> Upload Image</Button>
    </div>
  );
}

function Button({ onSmash, children }) {
  return (
    <p>
      <button
        className="p-4 m-4 text-white bg-black font-bold text-2xl"
        onClick={onSmash}
      >
        {children}
      </button>
    </p>
  );
}
