
import { useState } from "react";
import ImagePreview from "./components/ImagePreview";
import UploadImageForm from "./components/UploadImageFrom";
import "./index.css";

import logo from "./logo.svg";
import reactLogo from "./react.svg";

export function App() {

  const [previewUrl , setPreviewUrl] = useState<string | null>(null)
  return (
    <>
      <UploadImageForm onUploadSuccess={setPreviewUrl}/>
      <ImagePreview previewUrl={previewUrl}/>
    </>
  );
}

export default App;
