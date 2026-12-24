import { useState } from 'react';

export const HoroscopeApp = () => {
  const zodiacSigns = [
    { name: "Aries", value: "aries", icon: "fa-fire", dates: "Mar 21 - Apr 19" },
    { name: "Taurus", value: "taurus", icon: "fa-leaf", dates: "Apr 20 - May 20" },
    { name: "Gemini", value: "gemini", icon: "fa-gem", dates: "May 21 - Jun 20" },
    { name: "Cancer", value: "cancer", icon: "fa-water", dates: "Jun 21 - Jul 22" },
    { name: "Leo", value: "leo", icon: "fa-sun", dates: "Jul 23 - Aug 22" },
    { name: "Virgo", value: "virgo", icon: "fa-star", dates: "Aug 23 - Sep 22" },
    { name: "Libra", value: "libra", icon: "fa-balance-scale", dates: "Sep 23 - Oct 22" },
    { name: "Scorpio", value: "scorpio", icon: "fa-moon", dates: "Oct 23 - Nov 21" },
    { name: "Sagittarius", value: "sagittarius", icon: "fa-arrow-up", dates: "Nov 22 - Dec 21" },
    { name: "Capricorn", value: "capricorn", icon: "fa-mountain", dates: "Dec 22 - Jan 19" },
    { name: "Aquarius", value: "aquarius", icon: "fa-wind", dates: "Jan 20 - Feb 18" },
    { name: "Pisces", value: "pisces", icon: "fa-fish", dates: "Feb 19 - Mar 20" }
  ];

  const [selectedZodiac, setSelectedZodiac] = useState<typeof zodiacSigns[0] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [showRequired, setShowRequired] = useState(false);
  const [result, setResult] = useState<{name: string, date: string, text: string} | null>(null);

  const fetchHoroscope = async () => {
    if (!selectedZodiac) {
      setShowRequired(true);
      return;
    }

    setLoading(true);
    setResult(null);
    setError(false);

    try {
      const response = await fetch(`/api/horoscope?sign=${selectedZodiac.value}`);
      if (!response.ok) throw new Error(`API returned ${response.status}: ${response.statusText}`);

      const data = await response.json();
      
      const today = new Date();
      const formattedDate = today.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
      });

      if (data?.data?.horoscope) {
        setResult({
          name: selectedZodiac.name,
          date: formattedDate,
          text: data.data.horoscope
        });
      } else {
        showSampleHoroscope();
      }
    } catch (error) {
      console.error("Error fetching horoscope:", error);
      showSampleHoroscope();
    } finally {
      setLoading(false);
    }
  };

  const showSampleHoroscope = () => {
    const today = new Date();
    const formattedDate = today.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    });

    const sampleHoroscopes: Record<string, string> = {
      aries: "Today, the cosmic energy aligns with your ambitious nature. You'll find yourself with extra motivation to tackle challenging projects. An unexpected opportunity may arise in your professional life—be ready to seize it. Your natural leadership abilities will shine in group settings.",
      taurus: "The stars suggest a focus on personal relationships today. You may find deeper connections with loved ones or form new bonds with like-minded individuals. Financial matters require careful attention—avoid impulsive decisions. Your practical nature will guide you well.",
      gemini: "Communication flows effortlessly today. Your ideas will be well-received in meetings or conversations. A chance encounter could lead to valuable networking opportunities. Balance your social energy with moments of reflection to process new information.",
      cancer: "Emotional clarity emerges today. You'll have insights into personal matters that have been puzzling you. Home and family deserve your attention—small gestures can strengthen bonds. Trust your intuition when making decisions.",
      leo: "Creative energy peaks today. Your unique perspective will be appreciated by others. Social invitations may come your way—embrace opportunities to connect. Remember to balance generosity with self-care.",
      virgo: "Attention to detail serves you well today. Your analytical skills will help solve complex problems. Health and wellness routines yield positive results. An organized approach to tasks will maximize your productivity.",
      libra: "Harmony in relationships takes center stage. Your diplomatic skills will resolve minor conflicts. Aesthetic pursuits bring satisfaction—consider creative expression. Balance your needs with those of others.",
      scorpio: "Transformative energy surrounds you today. Let go of what no longer serves your growth. Your intensity can be channeled into productive projects. Deep conversations may reveal valuable insights.",
      sagittarius: "Adventure calls—even in small ways. New perspectives emerge through learning or travel. Optimism will attract positive opportunities. Share your philosophical insights with others.",
      capricorn: "Discipline and structure lead to success today. Long-term planning yields results. Your reputation for reliability opens doors professionally. Balance ambition with moments of relaxation.",
      aquarius: "Innovative ideas flow freely today. Your unique perspective can solve problems others overlook. Community connections bring unexpected benefits. Embrace your individuality while collaborating.",
      pisces: "Intuition guides you effectively today. Creative or spiritual pursuits bring fulfillment. Compassionate actions strengthen relationships. Dreams may contain meaningful messages—pay attention."
    };

    setResult({
      name: selectedZodiac?.name || "Unknown",
      date: formattedDate,
      text: selectedZodiac ? sampleHoroscopes[selectedZodiac.value] : "The cosmic alignment today brings clarity and opportunity..."
    });
  };

  return (
    <div className="w-full mt-0 animate-fade-in text-left">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      
      <header className="mb-6">
        <p className="text-secondary dark:text-secondary-fixed text-base leading-relaxed max-w-3xl mb-6">
          Select your zodiac sign to discover what the stars have in store for you today. Your personalized reading will provide insights into opportunities, challenges, and cosmic influences affecting your day.
        </p>
      </header>

      <div className="mb-10">
        <h3 className="text-sm font-medium uppercase tracking-widest text-secondary dark:text-secondary-fixed mb-6">Select Your Sign</h3>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {zodiacSigns.map((sign) => (
            <div 
              key={sign.value}
              onClick={() => {
                setSelectedZodiac(sign);
                setShowRequired(false);
              }}
              className={`relative overflow-hidden p-5 flex flex-col rounded-xl border cursor-pointer transition-all duration-300
                ${selectedZodiac?.value === sign.value 
                  ? 'bg-primary/5 dark:bg-on-primary/10 border-primary/30 dark:border-on-primary/40 shadow-lg -translate-y-1' 
                  : 'bg-surface-container-low dark:bg-neutral-900 border-primary/10 dark:border-on-primary/10 hover:bg-primary/5 dark:hover:bg-on-primary/5 hover:border-primary/20 dark:hover:border-on-primary/20 hover:-translate-y-1 shadow-sm hover:shadow-md'
                }`}
            >
              <div className="text-2xl text-primary dark:text-on-primary mb-3">
                <i className={`fas ${sign.icon}`}></i>
              </div>
              <div className="text-primary dark:text-on-primary font-medium text-sm mb-1">{sign.name}</div>
              <div className="text-secondary dark:text-secondary-fixed text-xs">{sign.dates}</div>
            </div>
          ))}
        </div>

        {showRequired && (
          <div className="mt-6 flex items-center gap-3 p-4 rounded-xl bg-surface-container-low dark:bg-neutral-900 border border-primary/10 dark:border-on-primary/10 text-secondary dark:text-secondary-fixed font-medium animate-fade-in">
            <i className="fas fa-exclamation-circle opacity-70"></i> 
            Please select a zodiac sign to continue
          </div>
        )}
      </div>

      <div className="bg-surface-container-low dark:bg-neutral-900 border border-primary/10 dark:border-on-primary/10 rounded-xl p-5 mb-8 max-w-sm">
        <div className="text-xs uppercase tracking-widest text-secondary dark:text-secondary-fixed mb-1">Today's Date</div>
        <div className="text-lg font-medium text-primary dark:text-on-primary">
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
        </div>
      </div>

      <div className="mb-12">
        <button 
          onClick={fetchHoroscope}
          disabled={loading}
          className="group relative overflow-hidden bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-10 py-4 rounded-xl font-medium tracking-wide transition-all duration-300 hover:shadow-xl hover:-translate-y-1 disabled:opacity-50 disabled:hover:shadow-none disabled:hover:translate-y-0"
        >
          <span className="relative z-10">Get Today's Horoscope</span>
          <div className="absolute inset-0 bg-white/20 dark:bg-black/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out"></div>
        </button>
      </div>

      {loading && (
        <div className="flex items-center gap-4 py-8 text-secondary dark:text-secondary-fixed">
          <div className="w-8 h-8 border-2 border-primary/20 dark:border-on-primary/20 border-t-primary dark:border-t-on-primary rounded-full animate-spin"></div>
          <p>Consulting the stars...</p>
        </div>
      )}

      {error && (
        <div className="bg-surface-container-low dark:bg-neutral-900 border border-primary/10 dark:border-on-primary/10 rounded-xl p-8 mb-8 animate-fade-in">
          <i className="fas fa-exclamation-triangle text-2xl text-secondary dark:text-secondary-fixed mb-4"></i>
          <h3 className="text-xl font-medium text-primary dark:text-on-primary mb-2">Something went wrong</h3>
          <p className="text-secondary dark:text-secondary-fixed">We couldn't retrieve your horoscope. Please try again later.</p>
        </div>
      )}

      {result && !loading && (
        <div className="relative overflow-hidden bg-surface-container-low dark:bg-neutral-900 border border-primary/10 dark:border-on-primary/10 rounded-2xl p-10 mb-12 shadow-sm animate-fade-in">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 dark:via-on-primary/20 to-transparent"></div>
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <h2 className="text-3xl font-medium text-primary dark:text-on-primary tracking-tight">{result.name}</h2>
            <div className="text-secondary dark:text-secondary-fixed">{result.date}</div>
          </div>
          
          <div className="text-lg leading-relaxed text-primary/80 dark:text-on-primary/80 font-body">
            <span className="float-left text-5xl font-medium leading-none mr-3 mt-1 text-primary dark:text-on-primary">
              {result.text.charAt(0)}
            </span>
            {result.text.slice(1)}
          </div>
        </div>
      )}
    </div>
  );
};
