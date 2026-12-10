// Stop every <video> on the page immediately. Called on navigation controls (back, ask a new
// question, the logo, a lesson link, log out) so the sound stops the instant you click, rather than
// waiting for the player to unmount (which can lag behind the route change). Safe to call anywhere.
export function pauseAllVideos(): void {
  if (typeof document === "undefined") return;
  for (const video of document.querySelectorAll("video")) {
    try {
      video.pause();
    } catch {
      // Ignore: the element may already be gone.
    }
  }
}
