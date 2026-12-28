import { ChangeEvent, DragEvent, FC, useRef, useState } from "react";
import { File as FileIcon, Upload, X } from "lucide-react";

interface Props {
  onFilesChange: (files: File[]) => void;
  multiple?: boolean;
  files?: File[];
}

const FileDnD: FC<Props> = ({
  onFilesChange,
  multiple = false,
  files = [],
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const dragCountRef = useRef(0);
  const [isDragActive, setIsDragActive] = useState(false);

  const updateFiles = (selectedFiles: FileList | File[]) => {
    const nextFiles = Array.from(selectedFiles);
    onFilesChange(multiple ? nextFiles : nextFiles.slice(0, 1));
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.currentTarget.files) {
      updateFiles(event.currentTarget.files);
    }
    event.currentTarget.value = "";
  };

  const handleDragEnter = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    dragCountRef.current += 1;
    setIsDragActive(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    dragCountRef.current -= 1;
    if (dragCountRef.current <= 0) {
      dragCountRef.current = 0;
      setIsDragActive(false);
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    dragCountRef.current = 0;
    setIsDragActive(false);
    if (event.dataTransfer.files.length > 0) {
      updateFiles(event.dataTransfer.files);
    }
  };

  const removeFile = (fileIndex: number) => {
    onFilesChange(files.filter((_, index) => index !== fileIndex));
  };

  return (
    <div className="space-y-3">
      <div
        onDragEnter={handleDragEnter}
        onDragOver={(event) => {
          event.preventDefault();
          event.dataTransfer.dropEffect = "copy";
        }}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`rounded-md border-2 border-dashed p-6 text-center transition-colors ${
          isDragActive
            ? "border-primary bg-primary/5"
            : "border-muted-foreground/30 hover:border-muted-foreground/60"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple={multiple}
          onChange={handleFileChange}
          className="sr-only"
          tabIndex={-1}
        />
        <Upload
          className="mx-auto mb-2 size-6 text-muted-foreground"
          aria-hidden="true"
        />
        <p className="text-sm font-medium">Datei hierher ziehen</p>
        <p className="mt-1 text-sm text-muted-foreground">oder</p>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-2 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Datei{multiple ? "en" : ""} auswählen
        </button>
      </div>

      {files.length > 0 && (
        <ul className="space-y-2" aria-label="Ausgewählte Dateien">
          {files.map((file, index) => (
            <li
              key={`${file.name}-${file.lastModified}-${index}`}
              className="flex min-w-0 items-center gap-2 rounded-md border p-2 text-sm"
            >
              <FileIcon
                className="size-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <span className="min-w-0 flex-1 truncate">{file.name}</span>
              <span className="shrink-0 text-xs text-muted-foreground">
                {(file.size / 1024).toFixed(1)} KB
              </span>
              <button
                type="button"
                onClick={() => removeFile(index)}
                aria-label={`${file.name} entfernen`}
                className="rounded-sm p-1 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FileDnD;
