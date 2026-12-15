const DATABASE = 'vidyasetu-offline'
const STORE = 'teacher-uploads'

export function saveUploadFile(id: string, file: File): Promise<void> {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('Offline file storage is not available in this browser.'))
      return
    }
    const request = indexedDB.open(DATABASE, 1)
    request.onupgradeneeded = () => request.result.createObjectStore(STORE)
    request.onerror = () => reject(request.error)
    request.onsuccess = () => {
      const database = request.result
      const transaction = database.transaction(STORE, 'readwrite')
      transaction.objectStore(STORE).put(file, id)
      transaction.oncomplete = () => {
        database.close()
        resolve()
      }
      transaction.onerror = () => {
        database.close()
        reject(transaction.error)
      }
    }
  })
}

export function getUploadFile(id: string): Promise<Blob | null> {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('Offline file storage is not available in this browser.'))
      return
    }
    const request = indexedDB.open(DATABASE, 1)
    request.onerror = () => reject(request.error)
    request.onsuccess = () => {
      const database = request.result
      const transaction = database.transaction(STORE, 'readonly')
      const fileRequest = transaction.objectStore(STORE).get(id)
      fileRequest.onsuccess = () => {
        database.close()
        resolve((fileRequest.result as Blob | undefined) ?? null)
      }
      fileRequest.onerror = () => {
        database.close()
        reject(fileRequest.error)
      }
    }
  })
}
