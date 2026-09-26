import { UploadFileItem } from "../components/upload/upload-dropzone";

// A simple in-memory upload history tracker
const uploadHistory: UploadFileItem[] = [];

export function addUploadHistory(item: UploadFileItem) {
  uploadHistory.push(item);
}

export function getUploadHistory(): UploadFileItem[] {
  return [...uploadHistory];
}
