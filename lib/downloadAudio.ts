/** Fetching into a Blob also supports saving cross-origin audio instead of opening it. */
export async function downloadAudioFile(audioUrl: string, audioName: string) {
  const response = await fetch(audioUrl);
  if (!response.ok) throw new Error(`音声の取得に失敗しました（${response.status}）`);
  const blob = await response.blob();
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = audioName.split(/[\\/]/).pop()?.trim() || 'audio';
  try {
    document.body.appendChild(link);
    link.click();
  } finally {
    link.remove();
    // Allow browsers time to start the download before releasing its backing Blob.
    setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
  }
}
