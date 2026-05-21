// ============================================
// CHARIO SAAS - Firebase Storage Config
// ============================================

import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import {
  getStorage,
  ref,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
  type FirebaseStorage,
  type UploadTaskSnapshot,
} from "firebase/storage";

const firebaseConfig = {
  apiKey:            process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
  authDomain:        process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN!,
  projectId:         process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
  storageBucket:     process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET!,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID!,
  appId:             process.env.NEXT_PUBLIC_FIREBASE_APP_ID!,
};

let app: FirebaseApp;
let storage: FirebaseStorage;

if (typeof window !== "undefined") {
  app     = getApps().length ? getApp() : initializeApp(firebaseConfig);
  storage = getStorage(app);
}

// ---- Upload Progress Callback ----
export type UploadProgressCallback = (progress: number) => void;

// ---- Upload File to Firebase Storage ----
export async function uploadFile(
  file: File,
  path: string,
  onProgress?: UploadProgressCallback
): Promise<string> {
  if (!storage) throw new Error("Firebase Storage non initialisé");

  const storageRef  = ref(storage, path);
  const uploadTask  = uploadBytesResumable(storageRef, file);

  return new Promise((resolve, reject) => {
    uploadTask.on(
      "state_changed",
      (snapshot: UploadTaskSnapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        onProgress?.(Math.round(progress));
      },
      (error) => reject(error),
      async () => {
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
        resolve(downloadURL);
      }
    );
  });
}

// ---- Upload Product Cover Image ----
export async function uploadProductCover(
  file: File,
  productId: string,
  onProgress?: UploadProgressCallback
): Promise<string> {
  const ext  = file.name.split(".").pop();
  const path = `products/${productId}/cover.${ext}`;
  return uploadFile(file, path, onProgress);
}

// ---- Upload Product Digital File ----
export async function uploadProductFile(
  file: File,
  productId: string,
  onProgress?: UploadProgressCallback
): Promise<string> {
  const ext  = file.name.split(".").pop();
  const path = `products/${productId}/file.${ext}`;
  return uploadFile(file, path, onProgress);
}

// ---- Upload Store Avatar ----
export async function uploadStoreAvatar(
  file: File,
  storeId: string,
  onProgress?: UploadProgressCallback
): Promise<string> {
  const ext  = file.name.split(".").pop();
  const path = `stores/${storeId}/avatar.${ext}`;
  return uploadFile(file, path, onProgress);
}

// ---- Upload Store Banner ----
export async function uploadStoreBanner(
  file: File,
  storeId: string,
  onProgress?: UploadProgressCallback
): Promise<string> {
  const ext  = file.name.split(".").pop();
  const path = `stores/${storeId}/banner.${ext}`;
  return uploadFile(file, path, onProgress);
}

// ---- Delete File from Storage ----
export async function deleteFile(fileUrl: string): Promise<void> {
  if (!storage) throw new Error("Firebase Storage non initialisé");
  const fileRef = ref(storage, fileUrl);
  await deleteObject(fileRef);
}

// ---- Allowed MIME types by product type ----
export const ALLOWED_FILE_TYPES: Record<string, string[]> = {
  PDF:   ["application/pdf"],
  ZIP:   ["application/zip", "application/x-zip-compressed"],
  MP4:   ["video/mp4"],
  MP3:   ["audio/mpeg", "audio/mp3"],
  DOCX:  ["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
  IMAGE: ["image/jpeg", "image/png", "image/webp", "image/gif"],
};

export const MAX_FILE_SIZE_MB = 500; // 500 MB

export function validateFile(file: File, productType: string): string | null {
  const allowed = ALLOWED_FILE_TYPES[productType] || [];
  if (!allowed.includes(file.type)) {
    return `Type de fichier non autorisé pour ${productType}`;
  }
  if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
    return `Fichier trop volumineux (max ${MAX_FILE_SIZE_MB} MB)`;
  }
  return null;
}

export { storage };
