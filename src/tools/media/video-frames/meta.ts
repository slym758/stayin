import { defineTool } from "@/core/define";

export default defineTool({
  id: "video-frames",
  category: "media",
  icon: "camera",
  slug: { tr: "videodan-kare-al", en: "video-to-image" },
  name: { tr: "Videodan kare al", en: "Grab frames from video" },
  summary: { tr: "Videonun istediğin anını tam çözünürlüklü PNG ya da JPG olarak kaydet", en: "Save any moment of a video as a full-resolution PNG or JPG" },
  keywords: { tr: ["video ekran görüntüsü", "kare yakala", "videodan fotoğraf", "kapak resmi"], en: ["video screenshot", "frame grabber", "video to jpg", "thumbnail from video"] },
  howItWorks: {
    tr: "Video tarayıcında oynatılır; yakaladığın kare videonun gerçek çözünürlüğünde kaydedilir, ekrandaki boyutunda değil. Kareleri birer birer ilerletip tam anı bulabilirsin.",
    en: "The video plays in your browser and the frame you grab is saved at the video's real resolution, not its size on screen. Step frame by frame to find the exact moment.",
  },
  io: { accepts: ["video/*"], produces: ["image/png", "image/jpeg"] },
  chainable: false,
});
