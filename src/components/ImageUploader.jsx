
export default function ImageUploader({ onFileSelect }) {
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) onFileSelect(file);
  };

  return (
    <div className="mt-3">
      <label className="block mb-1 text-sm font-medium">Upload Image</label>
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="border p-2 rounded-lg w-full"
      />
    </div>
  );
}