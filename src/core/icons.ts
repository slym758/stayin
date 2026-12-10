import {
  Image, FileText, Sparkles, Table, Code, Type, Palette, Film, Folder, Calculator,
  Briefcase, Share2, ShieldCheck, Home, Clock, Star, Link2, Settings, Lock,
  Minimize2, Scaling, Braces, LetterText, RefreshCw, RotateCw, EyeOff, Files, Scissors, FileImage, KeyRound, Hash, Binary, Globe, Fingerprint, Timer, KeySquare, CaseSensitive, ArrowDownAZ, ListX, QrCode, Sheet, Pipette, FileArchive, FolderOpen, FileSearch, AudioLines, Camera, ScreenShare, ReceiptText, Percent, AtSign, Crop, LayoutGrid, Images, ListOrdered, Stamp, FileDown, Aperture, WandSparkles, Contrast, Coffee, SunMoon, SwatchBook, Layers, Highlighter, Mountain, ScanLine, PencilLine, CircleDot, Grid3x3, Paintbrush, Focus, Sparkle, Droplets, Zap, SunMedium, Rainbow, Sun, Glasses, Gauge, Boxes, FlipHorizontal2, FileCode2, Ratio, SquareRoundCorner, Circle, Frame, Rows3, Columns3, Shapes, AppWindow, Smartphone, PanelsTopLeft, Smile, Captions, Presentation, PanelTop, AppWindowMac, Monitor, Laptop, Eraser, Grid2x2, Droplet, Ruler, GitCompare, TextQuote, FileSearch2, type LucideIcon,
} from "lucide-react";

/**
 * Tool and category metadata refers to icons by name so it stays plain data.
 * Add an entry here when a new tool needs a new icon.
 */
export const icons = {
  image: Image, pdf: FileText, sparkles: Sparkles, table: Table, code: Code,
  type: Type, palette: Palette, film: Film, folder: Folder, calculator: Calculator,
  briefcase: Briefcase, share: Share2, shield: ShieldCheck, home: Home, clock: Clock,
  star: Star, link: Link2, settings: Settings, lock: Lock, minimize: Minimize2,
  scaling: Scaling, braces: Braces, letters: LetterText,
  grid: LayoutGrid, pdfimages: Images, pagenum: ListOrdered, stamp: Stamp, pdfdown: FileDown,
  archive: FileArchive, unzip: FolderOpen, filesearch: FileSearch, audio: AudioLines, camera: Camera, screen: ScreenShare, receipt: ReceiptText, percent: Percent, at: AtSign, crop: Crop,
  convert: RefreshCw, rotate: RotateCw, eyeoff: EyeOff, files: Files, scissors: Scissors, fileimage: FileImage, key: KeyRound, hash: Hash, binary: Binary, globe: Globe, fingerprint: Fingerprint, timer: Timer, ticket: KeySquare, casesens: CaseSensitive, sort: ArrowDownAZ, listx: ListX, qr: QrCode, sheet: Sheet, pipette: Pipette,
  aperture: Aperture, wand: WandSparkles, contrast: Contrast, coffee: Coffee, sunmoon: SunMoon, swatch: SwatchBook, layers: Layers, highlighter: Highlighter, mountain: Mountain, scanline: ScanLine, pencil: PencilLine, dots: CircleDot, grid3: Grid3x3, brush: Paintbrush, focus: Focus, sparkle: Sparkle, droplets: Droplets, zap: Zap, sunmed: SunMedium, rainbow: Rainbow, sun: Sun, glasses: Glasses,
  optimize: Gauge, batch: Boxes, flip: FlipHorizontal2, svg: FileCode2,
  ratio: Ratio, corner: SquareRoundCorner, circle: Circle, frame: Frame, rows: Rows3, cols: Columns3, sprite: Shapes, ico: AppWindow, phone: Smartphone, sheet2: PanelsTopLeft,
  smile: Smile, captions: Captions, studio: Presentation, browserwin: PanelTop, macwin: AppWindowMac, winwin: Monitor, laptop: Laptop, eraser: Eraser, grid2: Grid2x2, droplet: Droplet,
  ruler: Ruler, compare: GitCompare, ascii: TextQuote, exif: FileSearch2,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;
