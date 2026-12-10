import { useState, type ChangeEvent } from "react";

export function UploadImageForm({onUploadSuccess,}: {onUploadSuccess: (url: string) => void;}) {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [message, setMessage] = useState("");
  
    async function handleUpload() {
      if (!selectedFile) {
        setMessage("Please choose an image.");
        return;
      }
  
      setIsUploading(true);
  
      try {
        const presignResponse = await fetch("http://localhost:3002/presign", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fileName: selectedFile.name,
            fileType: selectedFile.type,
          }),
        });
  
        if (!presignResponse.ok) throw new Error("Presign failed");
  
        const { signedUrl, key, publicUrl } = await presignResponse.json(); // use this key 
        console.log(publicUrl);
  
        const uploadResponse = await fetch(signedUrl, {
          method: "PUT",
          headers: { "Content-Type": selectedFile.type },
          body: selectedFile,
        });
  
        if (!uploadResponse.ok) throw new Error("Upload to R2 failed");
  
        onUploadSuccess(URL.createObjectURL(selectedFile));

        // add the whole url and key to the DB 
        setMessage("Upload successful!");
      } catch {
        setMessage("Upload failed");
      } finally {
        setIsUploading(false);
      }
    }
  
    return (
      <div className="flex flex-col gap-3">
        <input
          type="file"
          accept="image/*"
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setSelectedFile(e.target.files?.[0] ?? null)
          }
        />
        <button onClick={handleUpload}>
          {isUploading ? "Uploading..." : "Upload Image"}
        </button>
        {message && <p>{message}</p>}
      </div>
    );
  }


  export default UploadImageForm;