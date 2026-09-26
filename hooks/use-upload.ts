import { useState, useEffect } from 'react';
import { UploadFileItem } from '../components/upload/upload-dropzone';
import { addUploadHistory, getUploadHistory } from '../services/upload.service';

export function useUpload() {
  const [history, setHistory] = useState<UploadFileItem[]>([]);

  useEffect(() => {
    setHistory(getUploadHistory());
  }, []);

  function addToHistory(item: UploadFileItem) {
    addUploadHistory(item);
    setHistory(getUploadHistory());
  }

  return {
    history,
    addToHistory,
  };
}
