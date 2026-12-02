import { useLanguage } from '../../context/LanguageContext'

export function LanguageToggle() {
  const { locale, setLocale } = useLanguage()

  return (
    <div
      className="flex items-center gap-0.5 rounded-sm border border-subtle bg-elevated/80 p-0.5 font-body text-[10px] backdrop-blur-sm"
      role="group"
      aria-label="Language"
    >
      <button
        type="button"
        onClick={() => setLocale('en')}
        className={`rounded-sm px-3 py-1.5 tracking-wider transition-colors ${
          locale === 'en' ? 'bg-accent/20 text-accent' : 'text-zinc-500 hover:text-zinc-200'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale('vi')}
        className={`rounded-sm px-3 py-1.5 tracking-wider transition-colors ${
          locale === 'vi' ? 'bg-accent/20 text-accent' : 'text-zinc-500 hover:text-zinc-200'
        }`}
      >
        VI
      </button>
    </div>
  )
}
