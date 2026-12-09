import {
  Image, FileText, Sparkles, Table, Code, Type, Palette, Film, Folder, Calculator,
  Briefcase, Share2, ShieldCheck, Home, Clock, Star, Link2, Settings, Lock,
  Minimize2, Scaling, Braces, LetterText, RefreshCw, RotateCw, EyeOff, Files, Scissors, FileImage, KeyRound, Hash, Binary, Globe, Fingerprint, Timer, KeySquare, CaseSensitive, ArrowDownAZ, ListX, QrCode, Sheet, Pipette, FileArchive, FolderOpen, FileSearch, AudioLines, Camera, ScreenShare, ReceiptText, Percent, AtSign, Crop, LayoutGrid, Images, ListOrdered, Stamp, FileDown, type LucideIcon,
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
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;
