import type { SVGProps } from "react";
import {
  AlignCenter, AlignLeft, AlignRight, Archive, ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, AtSign, Ban,
  Bell, Bold, BookOpen, Bot, Bookmark, Braces, Briefcase, Calendar, ChartColumn, Check, ChevronDown, ChevronLeft,
  ChevronRight, ChevronUp, ChevronsRight, ChevronsUpDown, Circle, CircleAlert, CircleCheck, CircleDot, CircleX, Clock,
  Code, Command, Component, Copy, CornerDownLeft, CreditCard, Database, Download, Ellipsis, ExternalLink, Eye, EyeOff,
  FileCheck2, FilePlus, FileText, Filter, Focus, Folder, FolderOpen, FolderSync, Gauge, Globe, Grid, GripVertical, Hash,
  Heart, Image, Inbox, Info, Italic, Keyboard, Layers, LayoutGrid, Link, List, Loader, Lock, Mail, Maximize, Minus,
  Monitor, Moon, Move, MousePointer, Package, Palette, PanelBottom, PanelLeft, PanelRight, Paperclip, Pause, Pencil,
  Play, Plus, Pointer, Printer, Redo2, RefreshCw, Rocket, Search, Send, Settings, Share, Share2, Shield,
  SlidersHorizontal, Sparkles, SquareDashed, SquarePen, Star, StretchHorizontal, Sun, Table, Tag, Terminal, Trash2,
  TriangleAlert, Type, Underline, Undo2, Upload, User, UserPlus, UserRound, Users, X, Zap, ZoomIn, ZoomOut,
} from "lucide-react";
import { cn } from "../../lib/cn";

/**
 * The icon set the interface uses. Every entry is a real lucide-react component,
 * so tree-shaking keeps only these glyphs in the bundle. The name is kebab-case
 * to match the sprite ids the behaviour layer still hydrates.
 */
const REGISTRY = {
  "arrow-down": ArrowDown, "arrow-left": ArrowLeft, "arrow-right": ArrowRight, "arrow-up": ArrowUp,
  "at-sign": AtSign, bell: Bell, "book-open": BookOpen, bookmark: Bookmark, bot: Bot, braces: Braces,
  briefcase: Briefcase, calendar: Calendar, "chart-column": ChartColumn, check: Check,
  "chevron-down": ChevronDown, "chevron-left": ChevronLeft, "chevron-right": ChevronRight, "chevron-up": ChevronUp,
  "chevrons-right": ChevronsRight, "chevrons-up-down": ChevronsUpDown, "circle-alert": CircleAlert,
  "circle-check": CircleCheck, "circle-dot": CircleDot, "circle-x": CircleX, clock: Clock, code: Code,
  command: Command, component: Component, copy: Copy, "corner-down-left": CornerDownLeft, "credit-card": CreditCard,
  database: Database, download: Download, ellipsis: Ellipsis, "external-link": ExternalLink, eye: Eye,
  "eye-off": EyeOff, "file-text": FileText, filter: Filter, focus: Focus, folder: Folder, gauge: Gauge, globe: Globe,
  grid: Grid, "grip-vertical": GripVertical, hash: Hash, heart: Heart, image: Image, inbox: Inbox, info: Info,
  keyboard: Keyboard, layers: Layers, "layout-grid": LayoutGrid, link: Link, list: List, loader: Loader, lock: Lock,
  mail: Mail, maximize: Maximize, minus: Minus, monitor: Monitor, moon: Moon, move: Move, "mouse-pointer": MousePointer,
  package: Package, palette: Palette, "panel-left": PanelLeft, paperclip: Paperclip, pause: Pause, pencil: Pencil,
  play: Play, plus: Plus, "refresh-cw": RefreshCw, rocket: Rocket, search: Search, send: Send, settings: Settings,
  share: Share, "sliders-horizontal": SlidersHorizontal, sparkles: Sparkles, "square-pen": SquarePen, star: Star,
  sun: Sun, table: Table, tag: Tag, terminal: Terminal, "trash-2": Trash2, "triangle-alert": TriangleAlert, type: Type,
  "undo-2": Undo2, upload: Upload, user: User, "user-plus": UserPlus, users: Users, x: X, zap: Zap,
  "align-center": AlignCenter, "align-left": AlignLeft, "align-right": AlignRight, archive: Archive,
  "arrow-up-right": ArrowUpRight, ban: Ban, bold: Bold, circle: Circle, "file-check-2": FileCheck2,
  "file-plus": FilePlus, "folder-open": FolderOpen, "folder-sync": FolderSync, italic: Italic, "panel-bottom": PanelBottom,
  "panel-right": PanelRight, pointer: Pointer, printer: Printer, "redo-2": Redo2, "share-2": Share2, shield: Shield,
  "square-dashed": SquareDashed, "stretch-horizontal": StretchHorizontal, underline: Underline, "user-round": UserRound,
  "zoom-in": ZoomIn, "zoom-out": ZoomOut,
} as const;

export type IconName = keyof typeof REGISTRY;

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: IconName | string;
  size?: number;
}

/** One glyph, sized by the `.icon` contract so it inherits colour and alignment. */
export function Icon({ name, size = 16, className, strokeWidth = 1.5, ...rest }: IconProps) {
  const Cmp = (REGISTRY as Record<string, typeof Circle>)[name] || Circle;
  return (
    <Cmp
      size={size}
      strokeWidth={strokeWidth}
      className={cn("icon", className)}
      aria-hidden="true"
      focusable="false"
      {...rest}
    />
  );
}

export { REGISTRY as ICON_REGISTRY };
