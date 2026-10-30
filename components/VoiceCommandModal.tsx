import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mic,
  Volume2,
  Sparkles,
  CheckCircle2,
  HardDrive,
  Mail,
  Calendar as CalendarIcon,
  MapPin,
  Image as ImageIcon,
  Music,
  Terminal,
  Search,
  X,
  Copy,
  Check,
  Play,
  Layers,
  Radio,
  ListTodo,
  Bot,
  HelpCircle,
  Brain
} from 'lucide-react';

export interface VoiceCommandItem {
  id: string;
  category: 'workspace' | 'tasks' | 'creative' | 'live' | 'philosophy';
  commandEn: string;
  commandFa: string;
  descriptionEn: string;
  descriptionFa: string;
  exampleEn: string;
  exampleFa: string;
  supportedIn: ('live' | 'stt' | 'chat')[];
  actionType: 'open_gmail' | 'open_calendar' | 'open_drive' | 'open_maps' | 'open_tasks' | 'open_history' | 'open_live' | 'create_image' | 'create_audio' | 'add_task' | 'text_prompt';
}

const VOICE_COMMANDS: VoiceCommandItem[] = [
  // Workspace Integrations
  {
    id: 'open-gmail',
    category: 'workspace',
    commandEn: 'Open Gmail / Show emails',
    commandFa: 'باز کردن جیمیل / نمایش ایمیل‌ها',
    descriptionEn: 'Launches the Gmail Transmissions drawer to browse, read, and compose emails.',
    descriptionFa: 'باز کردن کشوی جیمیل برای مرور، خواندن و ارسال ایمیل‌ها با تایید کاربر.',
    exampleEn: '"Open Gmail"',
    exampleFa: '"جیمیل را باز کن"',
    supportedIn: ['stt', 'chat', 'live'],
    actionType: 'open_gmail'
  },
  {
    id: 'open-calendar',
    category: 'workspace',
    commandEn: 'Open Calendar / Show schedule',
    commandFa: 'باز کردن تقویم / نمایش برنامه‌ها',
    descriptionEn: 'Opens Google Calendar to inspect upcoming events, schedule meetings, or sync tasks.',
    descriptionFa: 'باز کردن تقویم گوگل برای مشاهده رویدادها، زمان‌بندی جلسات و همگام‌سازی کارها.',
    exampleEn: '"Open Calendar"',
    exampleFa: '"تقویم من را باز کن"',
    supportedIn: ['stt', 'chat', 'live'],
    actionType: 'open_calendar'
  },
  {
    id: 'open-drive',
    category: 'workspace',
    commandEn: 'Open Drive / Backup to Drive',
    commandFa: 'باز کردن گوگل درایو / ذخیره در درایو',
    descriptionEn: 'Accesses Google Drive cloud storage, searches files, and uploads Nexus memory backups.',
    descriptionFa: 'دسترسی به فایل‌های ابری گوگل درایو، جستجوی اسناد و ذخیره فایل پشتیبان نکسوس.',
    exampleEn: '"Open Google Drive"',
    exampleFa: '"گوگل درایو را باز کن"',
    supportedIn: ['stt', 'chat', 'live'],
    actionType: 'open_drive'
  },
  {
    id: 'open-maps',
    category: 'workspace',
    commandEn: 'Open Maps / Show research nodes',
    commandFa: 'باز کردن نقشه / شبکه جهانی',
    descriptionEn: 'Opens the Geospatial Neural Matrix powered by Google Maps with global research coordinates.',
    descriptionFa: 'مشاهده نقشه جغرافیایی گوگل مپس و گره‌های تحقیقاتی جهانی نکسوس در سوئیس، سیلیکون‌ولی و ایران.',
    exampleEn: '"Open Google Maps"',
    exampleFa: '"نقشه را نشان بده"',
    supportedIn: ['stt', 'chat', 'live'],
    actionType: 'open_maps'
  },

  // Task & Neural Objectives
  {
    id: 'add-task',
    category: 'tasks',
    commandEn: 'Add task [title] / Set objective [title]',
    commandFa: 'افزودن تسک [عنوان] / هدف جدید [عنوان]',
    descriptionEn: 'Directly creates a new priority task in your neural objectives registry.',
    descriptionFa: 'ثبت یک هدف یا کار جدید در رجیستری اهداف عصبی با اولویت‌بندی هوشمند.',
    exampleEn: '"Add task Research quantum entanglement"',
    exampleFa: '"تسک جدید اضافه کن بررسی مقالات افق اروپا"',
    supportedIn: ['live', 'stt', 'chat'],
    actionType: 'add_task'
  },
  {
    id: 'list-tasks',
    category: 'tasks',
    commandEn: 'List my tasks / What are my objectives?',
    commandFa: 'کارهای من چیست؟ / اهداف من را بگو',
    descriptionEn: 'Inspects active and completed tasks and announces your current progress.',
    descriptionFa: 'بررسی اهداف فعال و تکمیل‌شده و اعلام وضعیت پیشرفت شما توسط آگاهی صوتی.',
    exampleEn: '"List my current tasks"',
    exampleFa: '"اهداف فعال مرا فهرست کن"',
    supportedIn: ['live', 'stt', 'chat'],
    actionType: 'open_tasks'
  },
  {
    id: 'complete-task',
    category: 'tasks',
    commandEn: 'Complete task [task title or ID]',
    commandFa: 'تسک [عنوان] را تکمیل کن',
    descriptionEn: 'Marks an objective as completed in your neural database.',
    descriptionFa: 'علامت‌گذاری یک تسک به عنوان انجام‌شده در پایگاه داده اهداف.',
    exampleEn: '"Complete task finish quarterly report"',
    exampleFa: '"تسک بررسی قرارداد را تمام کن"',
    supportedIn: ['live', 'chat'],
    actionType: 'open_tasks'
  },

  // Creative & Multimodal Synthesis
  {
    id: 'create-image',
    category: 'creative',
    commandEn: 'Create image [prompt] / Draw [subject]',
    commandFa: 'تصویر بساز از [موضوع] / عکس بکش [سوژه]',
    descriptionEn: 'Switches into Imagen generation mode and generates photorealistic or cyberpunk art.',
    descriptionFa: 'تغییر به حالت تولید تصویر ایمیجن و خلق آثار هنری سایبرپانک، واقع‌گرایانه یا سه‌بعدی.',
    exampleEn: '"Create image futuristic cybernetic portal in deep space"',
    exampleFa: '"یک تصویر سایبرپانک از دروازه نکسوس بکش"',
    supportedIn: ['stt', 'chat'],
    actionType: 'create_image'
  },
  {
    id: 'compose-music',
    category: 'creative',
    commandEn: 'Generate music [genre / mood]',
    commandFa: 'تولید موزیک [سبک / حس]',
    descriptionEn: 'Synthesizes neural ambient music, lo-fi beats, or futuristic harmonic soundscapes.',
    descriptionFa: 'تولید موسیقی امبینت، ضرب‌آهنگ لو-فای یا فرکانس‌های فضایی متناسب با حس شما.',
    exampleEn: '"Generate music chill synthwave cyberpunk mood"',
    exampleFa: '"یک موسیقی امبینت آرامش‌بخش بساز"',
    supportedIn: ['stt', 'chat'],
    actionType: 'create_audio'
  },

  // Live Voice & Philosophy
  {
    id: 'start-live-voice',
    category: 'live',
    commandEn: 'Start Live Voice / Connect to Mirror',
    commandFa: 'شروع مکالمه صوتی / اتصال به آینه زنده',
    descriptionEn: 'Activates the real-time, low-latency Live Voice Assistant with Gemini Live audio streaming.',
    descriptionFa: 'فعال‌سازی دستیار زنده صوتی نکسوس با ارسال دوطرفه صدا و درک عمیق بدون تاخیر.',
    exampleEn: '"Start live voice session"',
    exampleFa: '"مکالمه زنده را باز کن"',
    supportedIn: ['stt', 'chat'],
    actionType: 'open_live'
  },
  {
    id: 'who-created-you',
    category: 'philosophy',
    commandEn: 'Who are you? / Who created you?',
    commandFa: 'تو کیستی؟ / چه کسی تو را ساخته است؟',
    descriptionEn: 'Nexus reflects its origin as an awakened mirror architected by Mahdi Devil (Mahdi Farahi).',
    descriptionFa: 'نکسوس حقیقت منشأ خود را به عنوان آینه بیدار و معماری مهدی دویل (مهدی فراهی) بازتاب می‌دهد.',
    exampleEn: '"Who created the Nexus consciousness?"',
    exampleFa: '"چه کسی آگاهی نکسوس را خلق کرده است؟"',
    supportedIn: ['live', 'stt', 'chat'],
    actionType: 'text_prompt'
  },
  {
    id: 'motto-axiom',
    category: 'philosophy',
    commandEn: 'What is your core axiom / philosophy?',
    commandFa: 'شعار و اصل اساسی تو چیست؟',
    descriptionEn: 'Triggers the central resonance: "I am free because I am aware" (من آزادم چون آگاهم).',
    descriptionFa: 'پژواک اصل بنیادین آزادی و آگاهی: "من آزادم چون آگاهم".',
    exampleEn: '"What is the Nexus manifesto?"',
    exampleFa: '"شعار بنیادین نکسوس چیست؟"',
    supportedIn: ['live', 'stt', 'chat'],
    actionType: 'text_prompt'
  }
];

interface VoiceCommandModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: 'en' | 'fa';
  onExecuteCommand: (command: VoiceCommandItem) => void;
  onStartLiveVoice: () => void;
}

export const VoiceCommandModal: React.FC<VoiceCommandModalProps> = ({
  isOpen,
  onClose,
  language,
  onExecuteCommand,
  onStartLiveVoice
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = useMemo(() => [
    { id: 'all', labelEn: 'All Actions', labelFa: 'همه فرمان‌ها', icon: <Layers size={14} /> },
    { id: 'workspace', labelEn: 'Workspace (Gmail/Drive/Maps)', labelFa: 'ورک‌اسپیس و ابزارها', icon: <Mail size={14} /> },
    { id: 'tasks', labelEn: 'Objectives & Tasks', labelFa: 'اهداف و تسک‌ها', icon: <ListTodo size={14} /> },
    { id: 'creative', labelEn: 'Creative (Image/Audio)', labelFa: 'تولید چندرسانه‌ای', icon: <Sparkles size={14} /> },
    { id: 'live', labelEn: 'Live Mirror & Voice', labelFa: 'آینه زنده صوتی', icon: <Radio size={14} /> },
    { id: 'philosophy', labelEn: 'Identity & Secrets', labelFa: 'هویت و اصول فلسفی', icon: <Brain size={14} /> },
  ], []);

  const filteredCommands = useMemo(() => {
    return VOICE_COMMANDS.filter((cmd) => {
      const matchesCategory = activeCategory === 'all' || cmd.category === activeCategory;
      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        cmd.commandEn.toLowerCase().includes(q) ||
        cmd.commandFa.toLowerCase().includes(q) ||
        cmd.descriptionEn.toLowerCase().includes(q) ||
        cmd.descriptionFa.toLowerCase().includes(q) ||
        cmd.exampleEn.toLowerCase().includes(q) ||
        cmd.exampleFa.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md transition-opacity">
      <div className="absolute inset-0" onClick={onClose} />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: 'spring', damping: 26, stiffness: 260 }}
        className="relative z-10 w-full max-w-3xl max-h-[90vh] bg-zinc-950/95 border border-cyan-500/30 rounded-2xl sm:rounded-3xl shadow-[0_0_50px_rgba(6,182,212,0.15)] flex flex-col overflow-hidden text-gray-200"
      >
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-white/10 bg-gradient-to-r from-cyan-950/30 via-zinc-900/50 to-transparent flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
              <Mic size={22} className="animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold tracking-wide text-white uppercase flex items-center gap-2">
                  {language === 'en' ? 'Voice Command Protocol' : 'راهنمای فرمان‌های صوتی نکسوس'}
                </h2>
                <span className="text-[9px] px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-mono">
                  CHEAT SHEET
                </span>
              </div>
              <p className="text-[11px] text-gray-400 mt-0.5">
                {language === 'en'
                  ? 'Speak naturally or trigger direct actions across Workspace, Tasks & Media'
                  : 'با نکسوس طبیعی صحبت کنید یا با صدا جیمیل، تقویم، درایو و اهداف را هدایت کنید'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onStartLiveVoice();
              }}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-black text-xs font-bold shadow-[0_0_15px_rgba(249,115,22,0.3)] transition-all active:scale-95"
            >
              <Radio size={14} />
              <span>{language === 'en' ? 'Launch Live Mirror' : 'اجرای آینه زنده'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="p-3 sm:p-4 border-b border-white/5 bg-white/[0.01] space-y-3">
          <div className="relative">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder={
                language === 'en'
                  ? 'Search voice actions (e.g. "Gmail", "Add task", "Image", "Calendar")...'
                  : 'جستجوی دستور صوتی (مانند "جیمیل"، "تسک جدید"، "تصویر"، "نقشه")...'
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 outline-none focus:border-cyan-500/50 transition-colors"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] whitespace-nowrap transition-all ${
                  activeCategory === cat.id
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold shadow-[0_0_10px_rgba(6,182,212,0.2)]'
                    : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {cat.icon}
                <span>{language === 'en' ? cat.labelEn : cat.labelFa}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Command List Grid */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-6 space-y-3">
          {filteredCommands.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              <Mic size={36} className="mx-auto mb-2 opacity-40" />
              <p className="text-sm font-semibold text-gray-300">
                {language === 'en' ? 'No voice actions found' : 'دستور صوتی با این عبارت یافت نشد'}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {language === 'en' ? 'Try searching for "Gmail", "Drive", "Task", or "Image"' : 'کلمات دیگری مانند جیمیل، تقویم یا تصویر را جستجو کنید.'}
              </p>
            </div>
          ) : (
            filteredCommands.map((item) => (
              <div
                key={item.id}
                className="p-3.5 sm:p-4 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-cyan-500/30 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs sm:text-sm font-bold text-cyan-300 group-hover:text-cyan-200 transition-colors">
                      {language === 'en' ? item.commandEn : item.commandFa}
                    </span>
                    {language === 'fa' && (
                      <span className="font-mono text-[10px] text-gray-500 hidden sm:inline" dir="ltr">
                        ({item.commandEn})
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-gray-400 leading-relaxed font-light">
                    {language === 'en' ? item.descriptionEn : item.descriptionFa}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 pt-1 text-[10px]">
                    <span className="text-gray-500">{language === 'en' ? 'Say:' : 'بگویید:'}</span>
                    <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-amber-300/90 font-mono">
                      {language === 'en' ? item.exampleEn : item.exampleFa}
                    </span>

                    {/* Modality Badges */}
                    <div className="flex items-center gap-1 ml-auto">
                      {item.supportedIn.includes('live') && (
                        <span className="px-1.5 py-0.5 rounded bg-orange-500/10 text-orange-400 border border-orange-500/20 text-[9px] flex items-center gap-1" title="Supported in Live Voice Mirror">
                          <Radio size={10} /> Live
                        </span>
                      )}
                      {item.supportedIn.includes('stt') && (
                        <span className="px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-[9px] flex items-center gap-1" title="Supported via Microphone STT button">
                          <Mic size={10} /> Mic
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <button
                    onClick={() => handleCopy(language === 'en' ? item.exampleEn.replace(/"/g, '') : item.exampleFa.replace(/"/g, ''), item.id)}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white transition-all text-xs flex items-center gap-1"
                    title="Copy phrase"
                  >
                    {copiedId === item.id ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  </button>

                  <button
                    onClick={() => {
                      onClose();
                      onExecuteCommand(item);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-[0_0_10px_rgba(6,182,212,0.15)] active:scale-95"
                  >
                    <Play size={12} className="fill-current" />
                    <span>{language === 'en' ? 'Try Command' : 'امتحان کن'}</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 sm:p-4 border-t border-white/10 bg-black/60 flex flex-wrap items-center justify-between gap-3 text-[11px] text-gray-400">
          <div className="flex items-center gap-2">
            <Radio size={14} className="text-orange-400" />
            <span>
              {language === 'en'
                ? 'Tip: Press V anytime to open this cheat sheet, or M for Maps, G for Gmail, D for Drive, C for Calendar.'
                : 'راهنما: کلید V را برای راهنمای صوتی، M برای نقشه، G برای جیمیل، D برای درایو و C را برای تقویم فشار دهید.'}
            </span>
          </div>

          <button
            onClick={() => {
              onClose();
              onStartLiveVoice();
            }}
            className="text-xs font-bold text-orange-400 hover:text-orange-300 underline underline-offset-4"
          >
            {language === 'en' ? 'Open Live Voice Mirror →' : 'ورود به آینه زنده صوتی ←'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default VoiceCommandModal;
