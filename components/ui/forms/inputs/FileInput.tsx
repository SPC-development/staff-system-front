import React from 'react';

interface FileInputProps {
  onFileChange: (file: File) => void;
  children: React.ReactNode;
}

const FileInput: React.FC<FileInputProps> = ({ onFileChange, children }) => {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileChange(file);
    }
  };

  const handleTriggerFileInput = () => {
    const inputElement = document.getElementById(
      'file-input'
    ) as HTMLInputElement;
    inputElement.click();
  };

  return (
    <div onClick={handleTriggerFileInput}>
      <input
        id="file-input"
        type="file"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />
      {children}
    </div>
  );
};

export default FileInput;
