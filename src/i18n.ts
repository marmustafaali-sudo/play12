import type { AppCategory, Language } from './types';

export interface Translations {
  brandTagline: string;
  nav: {
    apps: string;
    dashboard: string;
    guide: string;
    submitApp: string;
    karmaLabel: string;
    signIn: string;
    signOut: string;
  };
  auth: {
    loginTitle: string;
    loginSubtitle: string;
    registerTitle: string;
    registerSubtitle: string;
    loginTab: string;
    registerTab: string;
    welcomeBonus: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    passwordLabel: string;
    loginButton: string;
    registerButton: string;
    submitting: string;
    signInRequired: string;
    signedInAs: (name: string) => string;
    signedOut: string;
    errors: {
      emailExists: string;
      invalidCredentials: string;
      passwordShort: string;
      invalidEmail: string;
      invalidName: string;
      generic: string;
    };
  };
  hero: {
    badge: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trustItems: string[];
  };
  stats: {
    activeApps: string;
    activeTesters: string;
    streaksCompleted: string;
    avgDaysTo12: string;
  };
  howItWorks: {
    title: string;
    subtitle: string;
    steps: Array<{
      step: string;
      title: string;
      desc: string;
    }>;
  };
  marketplace: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    filterAll: string;
    filterNeedsTesters: string;
    filterReached: string;
    testersProgress: string;
    dayProgress: string;
    joinTest: string;
    joined: string;
    checkinToday: string;
    checkedInToday: string;
    openGroup: string;
    openPlayWeb: string;
    feedbacks: string;
    addFeedback: string;
    feedbackPlaceholder: string;
    devicePlaceholder: string;
    sendFeedback: string;
    noFeedbackYet: string;
    emptyState: string;
    yourAppBadge: string;
    targetReachedBadge: string;
    needsCount: (n: number) => string;
  };
  categories: Record<AppCategory, string>;
  dashboard: {
    title: string;
    subtitle: string;
    karmaCardTitle: string;
    karmaCardDesc: string;
    testingQueueTitle: string;
    testingQueueEmpty: string;
    myAppsTitle: string;
    myAppsEmpty: string;
    streakLabel: string;
    browseAppsBtn: string;
    submitNewBtn: string;
    editProfileName: string;
    saveName: string;
    nameSaved: string;
    liveBanner: string;
    signedOutTitle: string;
    signedOutDesc: string;
    loading: string;
  };
  submitModal: {
    title: string;
    subtitle: string;
    appName: string;
    appNamePlaceholder: string;
    packageId: string;
    packageIdPlaceholder: string;
    developerName: string;
    developerNamePlaceholder: string;
    category: string;
    descriptionTr: string;
    descriptionTrPlaceholder: string;
    descriptionEn: string;
    descriptionEnPlaceholder: string;
    googleGroupUrl: string;
    googleGroupPlaceholder: string;
    playWebUrl: string;
    playWebPlaceholder: string;
    playAndroidUrl: string;
    playAndroidPlaceholder: string;
    accentColor: string;
    checklistTitle: string;
    checklistItems: string[];
    cancel: string;
    submit: string;
    validationError: string;
  };
  guide: {
    title: string;
    subtitle: string;
    ruleCards: Array<{
      title: string;
      desc: string;
    }>;
    setupTitle: string;
    setupSteps: Array<{
      title: string;
      desc: string;
    }>;
    faqTitle: string;
    faqs: Array<{
      q: string;
      a: string;
    }>;
  };
  toast: {
    joinedApp: (name: string) => string;
    checkedIn: (name: string) => string;
    appSubmitted: (name: string) => string;
    feedbackAdded: string;
  };
  footer: {
    desc: string;
    disclaimer: string;
    builtFor: string;
  };
}

export const translations: Record<Language, Translations> = {
  tr: {
    brandTagline: 'Google Play 12 Deneyici Topluluğu',
    nav: {
      apps: 'Uygulamalar',
      dashboard: 'Panelim',
      guide: '14 Gün Rehberi',
      submitApp: 'Uygulama Ekle',
      karmaLabel: 'Karma',
      signIn: 'Giriş Yap',
      signOut: 'Çıkış',
    },
    auth: {
      loginTitle: 'Play12 Hesabına Giriş Yap',
      loginSubtitle: '14 günlük test serilerin ve karma puanın Cloudflare D1 üzerinde güvenle saklanır.',
      registerTitle: 'Ücretsiz Geliştirici Hesabı Aç',
      registerSubtitle: 'Topluluğa katıl, uygulamalarını yayınla ve 12 deneyici hedefini hızla tamamla.',
      loginTab: 'Giriş Yap',
      registerTab: 'Kayıt Ol',
      welcomeBonus: 'Yeni hesap açtığında +30 başlangıç karması anında tanımlanır!',
      nameLabel: 'Geliştirici / Stüdyo Adı',
      namePlaceholder: 'Örn: Ali Studio',
      emailLabel: 'E-posta Adresi',
      passwordLabel: 'Şifre (en az 6 karakter)',
      loginButton: 'Giriş Yap',
      registerButton: 'Hesap Oluştur (+30 Karma)',
      submitting: 'İşleniyor...',
      signInRequired: 'Devam etmek için önce giriş yap veya ücretsiz hesap oluştur.',
      signedInAs: (name: string) => `Hoş geldin, ${name}!`,
      signedOut: 'Oturumun kapatıldı.',
      errors: {
        emailExists: 'Bu e-posta adresiyle zaten bir hesap var. Giriş yapmayı dene.',
        invalidCredentials: 'E-posta veya şifre hatalı.',
        passwordShort: 'Şifre en az 6 karakter olmalı.',
        invalidEmail: 'Lütfen geçerli bir e-posta adresi gir.',
        invalidName: 'Geliştirici adı en az 2 karakter olmalı.',
        generic: 'Bir hata oluştu, lütfen tekrar dene.',
      },
    },
    hero: {
      badge: 'Google Play Kapalı Test Kuralı: 12 Deneyici × 14 Gün',
      titleStart: 'Uygulamanı yayına hazırla: ',
      titleAccent: '12 gerçek deneyici',
      titleEnd: ', 14 gün kesintisiz test.',
      subtitle:
        'Bağımsız Android geliştiricilerinin karşılıklı test topluluğu. Diğer geliştiricilerin uygulamalarını test ederek karma kazan, kendi uygulaman için 12+ aktif deneyiciyi hızla topla.',
      ctaPrimary: 'Uygulamanı Yayınla',
      ctaSecondary: 'Uygulamaları İncele',
      trustItems: [
        '%100 ücretsiz karşılıklı dayanışma',
        'Günlük check-in ile 14 gün takibi',
        'Google Groups & Opt-in link doğrulama',
      ],
    },
    stats: {
      activeApps: 'Aktif Kapalı Test',
      activeTesters: 'Topluluk Deneyicisi',
      streaksCompleted: 'Tamamlanan 14 Gün',
      avgDaysTo12: 'Ort. 12 Deneyiciye Ulaşma',
    },
    howItWorks: {
      title: 'Test et, test edil — 3 adımda yayın onayı',
      subtitle:
        'Google Play sadece yükleme sayısına değil, 14 gün boyunca düzenli açılan uygulamalara ve anlamlı geri bildirimlere bakar.',
      steps: [
        {
          step: '01',
          title: 'Başka uygulamaları test et',
          desc: 'Listedeki uygulamanın Google Grubuna katıl, Play Store test linkinden indir ve her gün 1 kez açıp check-in yaparak karma kazan.',
        },
        {
          step: '02',
          title: 'Kendi uygulamanı ekle',
          desc: 'Google Group bağlantını, Web opt-in URL’ni ve paket adını ekleyerek uygulamanı topluluğa aç. İdeal olarak 15–16 deneyici hedefle.',
        },
        {
          step: '03',
          title: '14 günü güvenle tamamla',
          desc: 'Günlük check-in serisi ve deneyici geri bildirim notları sayesinde Google Play üretim (production) başvurusunu red yemeden geç.',
        },
      ],
    },
    marketplace: {
      title: 'Deneyici Bekleyen Uygulamalar',
      subtitle: 'Bir uygulamaya katıldığın anda +15 karma, her günlük check-in ile +5 karma kazanırsın.',
      searchPlaceholder: 'Uygulama adı, paket kimliği veya geliştirici ara...',
      allCategories: 'Tüm Kategoriler',
      filterAll: 'Tümü',
      filterNeedsTesters: '12’den Az Deneyici',
      filterReached: '12+ Tamamlandı',
      testersProgress: 'Deneyici',
      dayProgress: 'Gün',
      joinTest: 'Teste Katıl (+15 Karma)',
      joined: 'Test Ediyorsun',
      checkinToday: 'Bugün Test Ettim (+5)',
      checkedInToday: 'Bugün Check-in Yapıldı',
      openGroup: '1. Google Grubu',
      openPlayWeb: '2. Play Opt-in',
      feedbacks: 'Geri Bildirimler',
      addFeedback: 'Geri bildirim bırak',
      feedbackPlaceholder: 'Örn: Ana ekran akıcı çalışıyor, koyu modda buton kontrastı artırılabilir.',
      devicePlaceholder: 'Cihaz (örn: Samsung S23, Android 14)',
      sendFeedback: 'Gönder',
      noFeedbackYet: 'Henüz geri bildirim yok. İlk yapıcı notu sen bırak!',
      emptyState: 'Filtrelerine uyan uygulama bulunamadı.',
      yourAppBadge: 'Senin Uygulaman',
      targetReachedBadge: '12+ Hedefi Tamam',
      needsCount: (n: number) => `${n} deneyici daha gerekiyor`,
    },
    categories: {
      games: 'Oyun',
      tools: 'Araçlar',
      productivity: 'Üretkenlik',
      education: 'Eğitim',
      lifestyle: 'Yaşam',
      finance: 'Finans',
    },
    dashboard: {
      title: 'Geliştirici Panelim',
      subtitle: 'Test ettiğin uygulamaların 14 günlük serisini ve kendi uygulamalarının ilerlemesini tek yerden takip et.',
      karmaCardTitle: 'Topluluk Karman',
      karmaCardDesc: 'Yüksek karma, uygulamanın listede öncelikli görünmesini ve daha hızlı 12 deneyiciye ulaşmasını sağlar.',
      testingQueueTitle: 'Test Ettiğim Uygulamalar (14 Günlük Seri)',
      testingQueueEmpty: 'Henüz hiçbir uygulamaya deneyici olarak katılmadın. Bir uygulamayı seçip teste başlayarak +15 karma kazan!',
      myAppsTitle: 'Yayınladığım Uygulamalar',
      myAppsEmpty: 'Henüz kendi uygulamanı eklemedin. Sağ üstten ilk kapalı testini başlatabilirsin.',
      streakLabel: 'gün tamamlandı',
      browseAppsBtn: 'Uygulamaları Keşfet',
      submitNewBtn: 'Yeni Uygulama Ekle',
      editProfileName: 'Geliştirici Adı',
      saveName: 'Kaydet',
      nameSaved: 'Geliştirici adın güncellendi.',
      liveBanner:
        'Cloudflare D1 Canlı Bağlantı Aktif: Uygulamaların, 14 günlük check-in kayıtların ve karman tüm cihazlardan senkronize saklanır.',
      signedOutTitle: 'Geliştirici panelini açmak için giriş yap',
      signedOutDesc:
        '14 günlük test serilerini takip etmek, karma biriktirmek ve kendi uygulamalarını yönetmek için ücretsiz hesabını oluştur.',
      loading: 'Yükleniyor...',
    },
    submitModal: {
      title: 'Kapalı Test Uygulamanı Ekle',
      subtitle: 'Google Play Console’da Google Groups tabanlı kapalı test açtıktan sonra bilgilerini aşağıya gir.',
      appName: 'Uygulama Adı',
      appNamePlaceholder: 'Örn: Kelime Ustası',
      packageId: 'Paket Adı (Application ID)',
      packageIdPlaceholder: 'com.gelistirici.uygulama',
      developerName: 'Geliştirici / Stüdyo Adı',
      developerNamePlaceholder: 'Örn: Ali Studio',
      category: 'Kategori',
      descriptionTr: 'Kısa Açıklama (Türkçe)',
      descriptionTrPlaceholder: 'Uygulaman ne yapıyor? Deneyicilerden özellikle neyi kontrol etmelerini istersin?',
      descriptionEn: 'Short Description (English)',
      descriptionEnPlaceholder: 'What does your app do? What should testers focus on?',
      googleGroupUrl: 'Google Group Linki',
      googleGroupPlaceholder: 'https://groups.google.com/g/uygulaman-test',
      playWebUrl: 'Google Play Web Opt-in Linki',
      playWebPlaceholder: 'https://play.google.com/apps/testing/com.gelistirici.uygulama',
      playAndroidUrl: 'Google Play Android Linki (Opsiyonel)',
      playAndroidPlaceholder: 'https://play.google.com/store/apps/details?id=com.gelistirici.uygulama',
      accentColor: 'Kart Rengi',
      checklistTitle: 'Yayınlamadan Önce Play Console Kontrol Listesi',
      checklistItems: [
        'Google Group ayarında "Gruba kimler katılabilir" seçeneği "Web’deki herkes" olarak ayarlandı.',
        'Play Console → Kapalı Test → Deneyiciler kısmında Google Group e-posta adresi eklendi.',
        'Değişiklikler "Yayınlamaya Genel Bakış" üzerinden incelemeye gönderildi ve onaylandı.',
      ],
      cancel: 'Vazgeç',
      submit: 'Toplulukta Yayınla',
      validationError: 'Lütfen uygulama adı, geçerli paket adı, Google Group ve Play Opt-in linklerini eksiksiz doldur.',
    },
    guide: {
      title: 'Google Play 12 Deneyici & 14 Gün Rehberi',
      subtitle: 'Üretim (Production) erişimi başvurunda red yememek için bilmen gereken tüm pratik kurallar.',
      ruleCards: [
        {
          title: 'En az 12 deneyici (16+ önerilir)',
          desc: 'Google Play kuralı minimum 12 deneyici ister. 14 gün içinde biri uygulamayı silerse sayaç sıfırlanabilir; bu yüzden her zaman 15–16 deneyici ile güvenlik payı bırak.',
        },
        {
          title: '14 gün kesintisiz opt-in',
          desc: 'Deneyicilerin 14 gün boyunca testten çıkmaması ve uygulamayı cihazdan kaldırmaması gerekir. Arada birkaç kez açıp kullanmaları onay şansını ciddi şekilde artırır.',
        },
        {
          title: 'Gerçek geri bildirim ve güncelleme',
          desc: 'Google Play, 14 gün sonunda "Deneyicilerden hangi geri bildirimleri aldınız ve neyi değiştirdiniz?" diye sorar. En az 1 küçük sürüm güncellemesi yayınla.',
        },
      ],
      setupTitle: 'Play Console Google Group Kurulumu (3 Dakika)',
      setupSteps: [
        {
          title: '1. Yeni bir Google Grubu oluştur',
          desc: 'groups.google.com adresinden uygulaman için bir grup aç (örn: play12-uygulaman@googlegroups.com) ve "Web’deki herkes katılabilir" iznini ver.',
        },
        {
          title: '2. Grubu Play Console Kapalı Test’e bağla',
          desc: 'Play Console → Test → Kapalı test → Deneyiciler sekmesinde "Google Grupları" seçeneğini seçip grup e-postasını yapıştır ve kaydet.',
        },
        {
          title: '3. Opt-in linkini kopyalayıp Play12’ye ekle',
          desc: 'Aynı sayfanın altındaki "Deneyiciler teste nasıl katılır?" bölümünden Web bağlantısını kopyala ve Play12’de paylaş.',
        },
      ],
      faqTitle: 'Sıkça Sorulan Sorular',
      faqs: [
        {
          q: 'Neden e-posta listesi yerine Google Group kullanmalıyım?',
          a: 'E-posta listesinde her deneyiciyi tek tek Play Console’a eklemen gerekir. Google Group ile deneyici gruba katıldığı anda Play Store opt-in linki otomatik açılır.',
        },
        {
          q: '14 gün bittiğinde hemen üretime geçebilir miyim?',
          a: '14. gün tamamlandığında Play Console’da "Üretime erişim için başvur" butonu aktifleşir. Kısa anketi doldurduktan sonra inceleme genellikle 1–4 gün sürer.',
        },
        {
          q: 'Bu platform tamamen ücretsiz mi?',
          a: 'Evet! Play12 tamamen karşılıklı dayanışma ("test et, test edil") mantığıyla çalışır. Başka geliştiricilere yardım ettikçe kendi uygulaman daha hızlı öne çıkar.',
        },
      ],
    },
    toast: {
      joinedApp: (name: string) => `${name} testine katıldın! +15 Karma kazandın.`,
      checkedIn: (name: string) => `${name} için bugünkü check-in kaydedildi! +5 Karma.`,
      appSubmitted: (name: string) => `${name} başarıyla topluluğa eklendi!`,
      feedbackAdded: 'Geri bildirimin geliştiriciyle paylaşıldı!',
    },
    footer: {
      desc: 'Bağımsız Android geliştiricileri için karşılıklı Google Play 12 deneyici & 14 gün kapalı test platformu.',
      disclaimer: 'Google Play ve Android, Google LLC’nin tescilli markalarıdır. Play12 bağımsız bir geliştirici topluluğudur.',
      builtFor: 'Cloudflare Pages & D1 için geliştirildi.',
    },
  },
  en: {
    brandTagline: 'Google Play 12-Tester Community',
    nav: {
      apps: 'Apps',
      dashboard: 'My Dashboard',
      guide: '14-Day Guide',
      submitApp: 'Submit App',
      karmaLabel: 'Karma',
      signIn: 'Sign In',
      signOut: 'Sign Out',
    },
    auth: {
      loginTitle: 'Sign In to Play12',
      loginSubtitle: 'Your 14-day testing streaks and karma sync live on Cloudflare D1.',
      registerTitle: 'Create Free Developer Account',
      registerSubtitle: 'Join the community, list your apps, and reach 12+ opted-in testers fast.',
      loginTab: 'Sign In',
      registerTab: 'Create Account',
      welcomeBonus: 'New accounts start with +30 community karma right away!',
      nameLabel: 'Developer / Studio Name',
      namePlaceholder: 'e.g. Ali Studio',
      emailLabel: 'Email Address',
      passwordLabel: 'Password (min 6 characters)',
      loginButton: 'Sign In',
      registerButton: 'Create Account (+30 Karma)',
      submitting: 'Please wait...',
      signInRequired: 'Sign in or create a free account to continue.',
      signedInAs: (name: string) => `Welcome back, ${name}!`,
      signedOut: 'You have been signed out.',
      errors: {
        emailExists: 'An account with this email already exists. Try signing in.',
        invalidCredentials: 'Invalid email or password.',
        passwordShort: 'Password must be at least 6 characters.',
        invalidEmail: 'Please enter a valid email address.',
        invalidName: 'Developer name must be at least 2 characters.',
        generic: 'Something went wrong, please try again.',
      },
    },
    hero: {
      badge: 'Google Play Closed Testing Rule: 12 Testers × 14 Days',
      titleStart: 'Ship to production with ',
      titleAccent: '12 real testers',
      titleEnd: ', tracked for 14 days.',
      subtitle:
        'A mutual closed-testing exchange for indie Android developers. Test other devs’ apps to earn karma, and reach 12+ active opted-in testers for your own app fast.',
      ctaPrimary: 'Submit Your App',
      ctaSecondary: 'Browse Apps',
      trustItems: [
        '100% free mutual dev exchange',
        '14-day daily check-in streak tracker',
        'Google Groups & Opt-in link validation',
      ],
    },
    stats: {
      activeApps: 'Active Closed Tests',
      activeTesters: 'Community Testers',
      streaksCompleted: '14-Day Streaks Passed',
      avgDaysTo12: 'Avg. Time to 12 Testers',
    },
    howItWorks: {
      title: 'Test & get tested — production approval in 3 steps',
      subtitle:
        'Google Play checks more than installs: consistent 14-day opt-in engagement and real tester feedback make the difference.',
      steps: [
        {
          step: '01',
          title: 'Test fellow indie apps',
          desc: 'Join a listed app’s Google Group, opt in via Google Play, keep it installed, and log a daily check-in to earn community karma.',
        },
        {
          step: '02',
          title: 'List your closed test',
          desc: 'Add your Google Group URL, Play Web opt-in URL, and package ID. Aim for 15–16 testers so you have a safe buffer.',
        },
        {
          step: '03',
          title: 'Complete all 14 days',
          desc: 'Track daily streaks and collect real feedback notes so your Google Play production access review passes on the first try.',
        },
      ],
    },
    marketplace: {
      title: 'Apps Seeking Testers',
      subtitle: 'Earn +15 karma when you join a closed test and +5 karma for every daily check-in.',
      searchPlaceholder: 'Search by app name, package ID, or developer...',
      allCategories: 'All Categories',
      filterAll: 'All',
      filterNeedsTesters: 'Needs Testers (<12)',
      filterReached: '12+ Reached',
      testersProgress: 'Testers',
      dayProgress: 'Day',
      joinTest: 'Join Test (+15 Karma)',
      joined: 'Testing',
      checkinToday: 'Check-in Today (+5)',
      checkedInToday: 'Checked in Today',
      openGroup: '1. Google Group',
      openPlayWeb: '2. Play Opt-in',
      feedbacks: 'Feedback',
      addFeedback: 'Leave feedback',
      feedbackPlaceholder: 'e.g. Onboarding is smooth, dark mode button contrast could be stronger.',
      devicePlaceholder: 'Device (e.g. Pixel 8, Android 15)',
      sendFeedback: 'Post',
      noFeedbackYet: 'No feedback notes yet. Be the first to share helpful feedback!',
      emptyState: 'No apps match your current filters.',
      yourAppBadge: 'Your App',
      targetReachedBadge: '12+ Goal Met',
      needsCount: (n: number) => `${n} more testers needed`,
    },
    categories: {
      games: 'Games',
      tools: 'Tools',
      productivity: 'Productivity',
      education: 'Education',
      lifestyle: 'Lifestyle',
      finance: 'Finance',
    },
    dashboard: {
      title: 'My Developer Dashboard',
      subtitle: 'Track your 14-day daily testing streaks and monitor tester progress for your own apps.',
      karmaCardTitle: 'Your Community Karma',
      karmaCardDesc: 'Higher karma boosts your app visibility so fellow developers spot and test your app faster.',
      testingQueueTitle: 'Apps I’m Testing (14-Day Streaks)',
      testingQueueEmpty: 'You haven’t joined any closed tests yet. Pick an app from the board to earn +15 karma!',
      myAppsTitle: 'My Submitted Apps',
      myAppsEmpty: 'You haven’t listed an app yet. Click "Submit App" above to start your 12-tester run.',
      streakLabel: 'days completed',
      browseAppsBtn: 'Browse Apps',
      submitNewBtn: 'Submit New App',
      editProfileName: 'Developer Name',
      saveName: 'Save',
      nameSaved: 'Developer name updated.',
      liveBanner:
        'Live Cloudflare D1 Connected: Your apps, 14-day check-in streaks, and karma are persisted globally across devices.',
      signedOutTitle: 'Sign in to access your developer dashboard',
      signedOutDesc:
        'Create a free account to track your 14-day streaks, earn karma, and manage your submitted Android apps.',
      loading: 'Loading...',
    },
    submitModal: {
      title: 'Submit Your Closed Test App',
      subtitle: 'Set up Google Groups closed testing in Play Console, then paste your opt-in links below.',
      appName: 'App Name',
      appNamePlaceholder: 'e.g. Word Forge',
      packageId: 'Package Name (Application ID)',
      packageIdPlaceholder: 'com.developer.myapp',
      developerName: 'Developer / Studio Name',
      developerNamePlaceholder: 'e.g. Ali Studio',
      category: 'Category',
      descriptionTr: 'Short Description (Turkish — optional)',
      descriptionTrPlaceholder: 'Uygulamanızın Türkçe kısa açıklaması (opsiyonel)',
      descriptionEn: 'Short Description (English)',
      descriptionEnPlaceholder: 'What does your app do? What should testers check?',
      googleGroupUrl: 'Google Group URL',
      googleGroupPlaceholder: 'https://groups.google.com/g/your-app-testers',
      playWebUrl: 'Google Play Web Opt-in URL',
      playWebPlaceholder: 'https://play.google.com/apps/testing/com.developer.myapp',
      playAndroidUrl: 'Google Play Android URL (Optional)',
      playAndroidPlaceholder: 'https://play.google.com/store/apps/details?id=com.developer.myapp',
      accentColor: 'Card Accent Color',
      checklistTitle: 'Pre-Submission Play Console Checklist',
      checklistItems: [
        'In Google Groups settings, "Who can join group" is set to "Anyone on the web".',
        'In Play Console → Closed Testing → Testers, your Google Group email is added and saved.',
        'Changes were sent for review under "Publishing overview" and approved.',
      ],
      cancel: 'Cancel',
      submit: 'Publish to Community',
      validationError: 'Please fill in app name, valid package ID, Google Group URL, and Play Opt-in URL.',
    },
    guide: {
      title: 'Google Play 12 Testers & 14-Day Guide',
      subtitle: 'Everything indie Android developers need to pass Google Play production review without rejection.',
      ruleCards: [
        {
          title: 'At least 12 testers (aim for 16+)',
          desc: 'Google requires 12 opted-in testers continuously. If even one uninstalls mid-way, your count can dip—always recruit 15–16 testers as a buffer.',
        },
        {
          title: '14 continuous days opted in',
          desc: 'Testers must stay opted in and keep the app installed for 14 straight days. Opening the app periodically signals genuine testing activity.',
        },
        {
          title: 'Real feedback + 1 update',
          desc: 'At day 14, Google Play asks what feedback you received and what you improved. Ship at least one small release based on tester notes.',
        },
      ],
      setupTitle: 'Play Console Google Group Setup (3 Minutes)',
      setupSteps: [
        {
          title: '1. Create a Google Group',
          desc: 'Go to groups.google.com, create a group for your app (e.g. play12-yourapp@googlegroups.com), and set "Who can join" to "Anyone on the web".',
        },
        {
          title: '2. Connect it to Play Console Closed Testing',
          desc: 'In Play Console → Testing → Closed testing → Testers, choose "Google Groups", paste your group email address, and save changes.',
        },
        {
          title: '3. Copy your Opt-in URL into Play12',
          desc: 'Scroll to "How testers join your test", copy the Web opt-in link, and submit both links on Play12.',
        },
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          q: 'Why use Google Groups instead of an email list?',
          a: 'With an email list you have to manually add every tester’s Gmail inside Play Console. With Google Groups, anyone who joins the group gets instant opt-in access.',
        },
        {
          q: 'Can I apply for production right after day 14?',
          a: 'Yes! Once day 14 completes, the "Apply for production" button unlocks in Play Console. After filling out the short form, review usually takes 1–4 days.',
        },
        {
          q: 'Is Play12 completely free?',
          a: 'Yes! Play12 is built on a mutual dev-to-dev karma exchange. Help other developers pass their 14 days and your app rises to the top.',
        },
      ],
    },
    toast: {
      joinedApp: (name: string) => `Joined ${name} closed test! +15 Karma earned.`,
      checkedIn: (name: string) => `Daily check-in logged for ${name}! +5 Karma.`,
      appSubmitted: (name: string) => `${name} is now live on Play12!`,
      feedbackAdded: 'Your feedback note has been shared with the developer!',
    },
    footer: {
      desc: 'Mutual Google Play 12-tester & 14-day closed testing community for indie Android developers.',
      disclaimer: 'Google Play and Android are trademarks of Google LLC. Play12 is an independent developer community.',
      builtFor: 'Built for Cloudflare Pages & D1.',
    },
  },
};
