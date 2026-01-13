import React, { createContext, useState, useContext, ReactNode } from 'react';

export type Language = 'en' | 'az' | 'tr' | 'ru' | 'de';

export const translations = {
  en: {
    appTitle: "Claude Skill Architect",
    docs: "Documentation",
    aiBuilderTitle: "AI Architect & Library",
    browseLibrary: "Browse aitmpl.com",
    searchPlaceholder: "Search library (e.g., 'Python', 'React') or describe a new skill...",
    generate: "Generate",
    foundInLibrary: "Found in Library",
    notFoundTip: "Not what you're looking for? Press Enter to generate with AI.",
    poweredBy: "Powered by Gemini 3.0 Flash & Library. Search to find verified templates, or describe a unique need.",
    metadata: "Metadata",
    skillName: "Skill Name",
    description: "Description",
    descriptionPlaceholder: "What does this skill do and when should Claude use it?",
    descriptionHint: "Crucial for auto-discovery. Include keywords users might say.",
    configuration: "Configuration",
    targetPlatform: "Target Platform / IDE",
    allowedTools: "Allowed Tools",
    toolCatFiles: "File System",
    toolCatWeb: "Web & Intelligence",
    toolCatSystem: "System & Capabilities",
    userInvocable: "User Invocable (Slash Command)",
    context: "Context",
    agentType: "Agent Type",
    instructions: "Instructions (Markdown)",
    instructionsPlaceholder: "# Skill Instructions...",
    outputPreview: "Output Preview",
    copy: "Copy",
    copied: "Copied",
    download: "Download",
    directoryStructure: "File Structure",
    tip: "Tip: Place this file in",
    standard: "Standard",
    fork: "Fork (Sub-agent)",
    generalPurpose: "General Purpose",
    custom: "Custom...",
    loading: "Generating...",
    error: "Failed to generate skill. Please try again."
  },
  az: {
    appTitle: "Claude Bacarıq Memarı",
    docs: "Sənədləşdirmə",
    aiBuilderTitle: "AI Memar və Kitabxana",
    browseLibrary: "aitmpl.com-a bax",
    searchPlaceholder: "Kitabxana axtar (məs. 'Python') və ya yeni bacarığı təsvir et...",
    generate: "Yarat",
    foundInLibrary: "Kitabxanada tapıldı",
    notFoundTip: "Axtardığınız deyil? AI ilə yaratmaq üçün Enter düyməsini sıxın.",
    poweredBy: "Gemini 3.0 Flash və Kitabxana tərəfindən dəstəklənir.",
    metadata: "Metadata",
    skillName: "Bacarıq Adı",
    description: "Təsvir",
    descriptionPlaceholder: "Bu bacarıq nə edir və Claude onu nə vaxt istifadə etməlidir?",
    descriptionHint: "Avtomatik aşkarlama üçün vacibdir. Açar sözləri daxil edin.",
    configuration: "Konfiqurasiya",
    targetPlatform: "Hədəf Platforma / IDE",
    allowedTools: "İcazə Verilən Alətlər",
    toolCatFiles: "Fayl Sistemi",
    toolCatWeb: "Veb və Zəka",
    toolCatSystem: "Sistem və İmkanlar",
    userInvocable: "İstifadəçi Çağırışı (Slash Əmri)",
    context: "Kontekst",
    agentType: "Agent Növü",
    instructions: "Təlimatlar (Markdown)",
    instructionsPlaceholder: "# Bacarıq Təlimatları...",
    outputPreview: "Nəticəyə Baxış",
    copy: "Kopyala",
    copied: "Kopyalandı",
    download: "Yüklə",
    directoryStructure: "Fayl Strukturu",
    tip: "Məsləhət: Bu faylı bura yerləşdirin:",
    standard: "Standart",
    fork: "Fork (Alt-agent)",
    generalPurpose: "Ümumi Məqsədli",
    custom: "Xüsusi...",
    loading: "Yaradılır...",
    error: "Bacarıq yaradılmadı. Yenidən cəhd edin."
  },
  tr: {
    appTitle: "Claude Yetenek Mimarı",
    docs: "Dokümantasyon",
    aiBuilderTitle: "AI Mimar ve Kütüphane",
    browseLibrary: "aitmpl.com'a göz at",
    searchPlaceholder: "Kütüphanede ara (ör. 'Python') veya yeni bir yetenek tanımla...",
    generate: "Oluştur",
    foundInLibrary: "Kütüphanede Bulundu",
    notFoundTip: "Aradığınız bu değil mi? AI ile oluşturmak için Enter'a basın.",
    poweredBy: "Gemini 3.0 Flash ve Kütüphane tarafından desteklenmektedir.",
    metadata: "Meta Veri",
    skillName: "Yetenek Adı",
    description: "Açıklama",
    descriptionPlaceholder: "Bu yetenek ne yapar ve Claude bunu ne zaman kullanmalıdır?",
    descriptionHint: "Otomatik keşif için önemlidir. Anahtar kelimeleri ekleyin.",
    configuration: "Yapılandırma",
    targetPlatform: "Hedef Platform / IDE",
    allowedTools: "İzin Verilen Araçlar",
    toolCatFiles: "Dosya Sistemi",
    toolCatWeb: "Web ve Zeka",
    toolCatSystem: "Sistem ve Yetenekler",
    userInvocable: "Kullanıcı Çağrısı (Slash Komutu)",
    context: "Bağlam",
    agentType: "Ajan Türü",
    instructions: "Talimatlar (Markdown)",
    instructionsPlaceholder: "# Yetenek Talimatları...",
    outputPreview: "Çıktı Önizleme",
    copy: "Kopyala",
    copied: "Kopyalandı",
    download: "İndir",
    directoryStructure: "Dosya Yapısı",
    tip: "İpucu: Bu dosyayı şuraya yerleştirin:",
    standard: "Standart",
    fork: "Çatal (Alt ajan)",
    generalPurpose: "Genel Amaçlı",
    custom: "Özel...",
    loading: "Oluşturuluyor...",
    error: "Yetenek oluşturulamadı. Lütfen tekrar deneyin."
  },
  ru: {
    appTitle: "Архитектор Навыков Claude",
    docs: "Документация",
    aiBuilderTitle: "AI Архитектор и Библиотека",
    browseLibrary: "Просмотр aitmpl.com",
    searchPlaceholder: "Поиск в библиотеке (напр. 'Python') или опишите новый навык...",
    generate: "Создать",
    foundInLibrary: "Найдено в библиотеке",
    notFoundTip: "Не то, что искали? Нажмите Enter для создания с помощью AI.",
    poweredBy: "Работает на базе Gemini 3.0 Flash и библиотеки.",
    metadata: "Метаданные",
    skillName: "Название навыка",
    description: "Описание",
    descriptionPlaceholder: "Что делает этот навык и когда Claude должен его использовать?",
    descriptionHint: "Важно для автообнаружения. Включите ключевые слова.",
    configuration: "Конфигурация",
    targetPlatform: "Целевая платформа / IDE",
    allowedTools: "Разрешенные инструменты",
    toolCatFiles: "Файловая система",
    toolCatWeb: "Веб и Интеллект",
    toolCatSystem: "Система и Возможности",
    userInvocable: "Вызов пользователем (Slash команда)",
    context: "Контекст",
    agentType: "Тип агента",
    instructions: "Инструкции (Markdown)",
    instructionsPlaceholder: "# Инструкции навыка...",
    outputPreview: "Предпросмотр",
    copy: "Копировать",
    copied: "Скопировано",
    download: "Скачать",
    directoryStructure: "Структура файлов",
    tip: "Совет: Разместите этот файл в",
    standard: "Стандартный",
    fork: "Форк (Суб-агент)",
    generalPurpose: "Общего назначения",
    custom: "Пользовательский...",
    loading: "Генерация...",
    error: "Не удалось создать навык. Попробуйте еще раз."
  },
  de: {
    appTitle: "Claude Skill Architekt",
    docs: "Dokumentation",
    aiBuilderTitle: "AI Architekt & Bibliothek",
    browseLibrary: "aitmpl.com durchsuchen",
    searchPlaceholder: "Bibliothek durchsuchen oder neuen Skill beschreiben...",
    generate: "Generieren",
    foundInLibrary: "In Bibliothek gefunden",
    notFoundTip: "Nicht das Richtige? Drücken Sie Enter für AI-Generierung.",
    poweredBy: "Unterstützt von Gemini 3.0 Flash & Bibliothek.",
    metadata: "Metadaten",
    skillName: "Skill Name",
    description: "Beschreibung",
    descriptionPlaceholder: "Was macht dieser Skill und wann soll Claude ihn nutzen?",
    descriptionHint: "Wichtig für die automatische Erkennung.",
    configuration: "Konfiguration",
    targetPlatform: "Zielplattform / IDE",
    allowedTools: "Erlaubte Werkzeuge",
    toolCatFiles: "Dateisystem",
    toolCatWeb: "Web & Intelligenz",
    toolCatSystem: "System & Fähigkeiten",
    userInvocable: "Benutzeraufruf (Slash-Befehl)",
    context: "Kontext",
    agentType: "Agententyp",
    instructions: "Anweisungen (Markdown)",
    instructionsPlaceholder: "# Skill Anweisungen...",
    outputPreview: "Vorschau",
    copy: "Kopieren",
    copied: "Kopiert",
    download: "Herunterladen",
    directoryStructure: "Dateistruktur",
    tip: "Tipp: Platzieren Sie diese Datei in",
    standard: "Standard",
    fork: "Fork (Sub-Agent)",
    generalPurpose: "Allgemeinzweck",
    custom: "Benutzerdefiniert...",
    loading: "Generiere...",
    error: "Fehler beim Generieren. Bitte versuchen Sie es erneut."
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations['en'];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const value = {
    language,
    setLanguage,
    t: translations[language]
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};