export type Lang = 'en' | 'hi';

export interface WeddingEvent {
  id: string;
  title: string;
  startIso: string; // YYYYMMDDTHHMMSS in IST (+05:30 -> UTC converted in ICS)
  endIso: string;
  location: string;
  description: string;
}

export const WEDDING_EVENTS: Record<string, WeddingEvent> = {
  preetibhoj: {
    id: 'preetibhoj',
    title: 'Preeti Bhoj (Dham) — Shweta & Manik Wedding',
    startIso: '20270116T083000Z', // 2:00 PM IST
    endIso: '20270116T113000Z',
    location: 'V.P.O. Bhojpur, Teh. Indora, Distt. Kangra (H.P.)',
    description: 'Preeti Bhoj (Dham) at the residence of Smt. Raj Kumari & Sh. Krishan Chand.'
  },
  sangeet: {
    id: 'sangeet',
    title: 'Ladies Sangeet — Shweta & Manik Wedding',
    startIso: '20270117T063000Z', // 12:00 Noon IST
    endIso: '20270117T093000Z',
    location: 'V.P.O. Bhojpur, Teh. Indora, Distt. Kangra (H.P.)',
    description: 'Ladies Sangeet celebration for the wedding of Shweta & Manik.'
  },
  barat: {
    id: 'barat',
    title: 'Reception of Barat — Shweta & Manik Wedding',
    startIso: '20270118T143000Z', // 8:00 PM IST
    endIso: '20270118T150000Z',
    location: "Mamta's Palace, Surajpur",
    description: "Reception of Barat at Mamta's Palace, Surajpur."
  },
  milni: {
    id: 'milni',
    title: 'Milni — Shweta & Manik Wedding',
    startIso: '20270118T150000Z', // 8:30 PM IST
    endIso: '20270118T190000Z',
    location: "Mamta's Palace, Surajpur",
    description: "Milni and Wedding Ceremony of Shweta & Manik at Mamta's Palace, Surajpur."
  },
  doli: {
    id: 'doli',
    title: 'Doli — Shweta & Manik Wedding',
    startIso: '20270118T233000Z', // 19 Jan 2027, 5:00 AM IST
    endIso: '20270119T013000Z',
    location: "Mamta's Palace, Surajpur",
    description: "Doli ceremony of Shweta & Manik."
  }
};

export function downloadEventIcs(eventKey: string): void {
  const ev = WEDDING_EVENTS[eventKey];
  if (!ev) return;

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Shweta & Manik//Royal Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${ev.id}-shweta-manik-2027@wedding`,
    `DTSTAMP:20261201T000000Z`,
    `DTSTART:${ev.startIso}`,
    `DTEND:${ev.endIso}`,
    `SUMMARY:${ev.title}`,
    `LOCATION:${ev.location}`,
    `DESCRIPTION:${ev.description}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `shweta-manik-${ev.id}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function getGuestName(): string | null {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('guest');
  if (!raw) return null;
  const cleaned = raw.trim().slice(0, 64);
  return cleaned.length > 0 ? cleaned : null;
}

export function isGenerateRoute(): boolean {
  const path = window.location.pathname.replace(/\/+$/, '');
  return path.endsWith('/generate') || window.location.hash === '#/generate';
}

export const TRANSLATIONS: Record<Lang, Record<string, string>> = {
  en: {
    loaderCaption: 'Please wait, something royal is arriving',
    soundOff: 'Sound',
    soundOn: 'Playing',
    shareBtn: 'Share',
    familyInvites: "SHWETA'S FAMILY INVITES YOU",
    tapDoors: 'Tap the Doors to Open',
    tapFireworks: 'Tap seal for fireworks',
    skipIntro: 'Skip Intro →',
    scrollCue: 'Scroll to Journey',
    sec01: 'Divine Blessings',
    sec02: 'The Royal Invitation',
    sec03: 'The Union',
    sec04: 'Programme',
    sec05: 'Engagement Memories',
    sec06: 'The Auspicious Hour',
    sec07: 'Wishes & Finale',
    hostsLine: 'Smt. Raj Kumari &amp; Sh. Krishan Chand',
    invitationCopy:
      'solicit your gracious presence &amp; blessings on the auspicious occasion of the marriage ceremony of their loving daughter',
    groomFamily:
      'S/o. Smt. Meenu Mahajan &amp; Sh. Rakesh Gupta of Near Old Bus Stand, Kathua (J&amp;K)',
    brideResidence:
      'at their residence, V.P.O. Bhojpur, Teh. Indora, Distt. Kangra (H.P.)',
    ev1Date: 'JAN 2027 · SATURDAY',
    ev1Title: 'Preeti Bhoj (Dham)',
    ev1Time: '2:00 PM IST',
    ev1Venue: 'Residence, V.P.O. Bhojpur, Teh. Indora, Distt. Kangra (H.P.)',
    ev2Date: 'JAN 2027 · SUNDAY',
    ev2Title: 'Ladies Sangeet',
    ev2Time: '12:00 Noon IST',
    ev2Venue: 'Residence, V.P.O. Bhojpur, Teh. Indora, Distt. Kangra (H.P.)',
    ev3Date: 'JAN 2027 · MONDAY',
    ev3Title: 'Reception of Barat',
    ev3Time: '8:00 PM IST',
    ev3Venue: "Venue: Mamta's Palace, Surajpur",
    ev4Date: 'JAN 2027 · MONDAY',
    ev4Title: 'Milni',
    ev4Time: '8:30 PM IST',
    ev4Venue: "Venue: Mamta's Palace, Surajpur",
    ev5Date: 'JAN 2027 · TUESDAY',
    ev5Title: 'Doli',
    ev5Time: '5:00 AM IST',
    ev5Venue: "Venue: Mamta's Palace, Surajpur",
    addCal: 'Add to Calendar',
    openMaps: 'Open in Maps',
    galleryTitle: 'Captured in Gold',
    gallerySub:
      'Our favourite moments from the engagement ceremony — tap any portrait to view full screen.',
    countdownTitle: 'Counting Down to Forever',
    days: 'DAYS',
    hrs: 'HRS',
    min: 'MIN',
    sec: 'SEC',
    countdownDone: 'The celebration has begun.',
    finaleDates: '16 – 19 January 2027 · Bhojpur · Surajpur',
    complimentsLabel: 'With best compliments from',
    complimentsNames: 'All Relatives &amp; Friends',
    closingLine: "We can't wait to celebrate with you.",
    dockEvents: 'Events',
    dockTime: 'Timer',
    dockRsvp: 'Wishes'
  },
  hi: {
    loaderCaption: 'कृपया प्रतीक्षा करें, एक शाही निमन्त्रण खुल रहा है',
    soundOff: 'ध्वनि',
    soundOn: 'सक्रिय',
    shareBtn: 'साझा करें',
    familyInvites: 'श्वेता का परिवार आपका हार्दिक स्वागत करता है',
    tapDoors: 'प्रवेश के लिए द्वार पर स्पर्श करें',
    tapFireworks: 'आतिशबाज़ी के लिए मुहर छुएँ',
    skipIntro: 'आगे बढ़ें →',
    scrollCue: 'यात्रा के लिए स्क्रॉल करें',
    sec01: 'दिव्य आशीर्वाद',
    sec02: 'शाही निमन्त्रण',
    sec03: 'शुभ परिणय',
    sec04: 'मांगलिक कार्यक्रम',
    sec05: 'सगाई की झलकियाँ',
    sec06: 'शुभ मुहूर्त',
    sec07: 'शुभकामनाएँ एवं समापन',
    hostsLine: 'श्रीमती राज कुमारी एवं श्री कृष्ण चंद',
    invitationCopy:
      'अपनी सुपुत्री के शुभ विवाह के पावन अवसर पर आपकी गरिमामयी उपस्थिति एवं स्नेहपूर्ण आशीर्वाद की सादर कामना करते हैं',
    groomFamily:
      'सुपुत्र श्रीमती मीनू महाजन एवं श्री राकेश गुप्ता, नियर ओल्ड बस स्टैंड, कठुआ (जम्मू एवं कश्मीर)',
    brideResidence:
      'निवास स्थान: ग्रा. डा. भोजपुर, तह. इंदौरा, जिला कांगड़ा (हि.प्र.)',
    ev1Date: 'जनवरी 2027 · शनिवार',
    ev1Title: 'प्रीति भोज (धाम)',
    ev1Time: 'दोपहर 2:00 बजे',
    ev1Venue: 'निवास स्थान, ग्रा. डा. भोजपुर, तह. इंदौरा, जिला कांगड़ा (हि.प्र.)',
    ev2Date: 'जनवरी 2027 · रविवार',
    ev2Title: 'लेडीज़ संगीत',
    ev2Time: 'दोपहर 12:00 बजे',
    ev2Venue: 'निवास स्थान, ग्रा. डा. भोजपुर, तह. इंदौरा, जिला कांगड़ा (हि.प्र.)',
    ev3Date: 'जनवरी 2027 · सोमवार',
    ev3Title: 'बारात स्वागत',
    ev3Time: 'रात्रि 8:00 बजे',
    ev3Venue: 'स्थान: ममता पैलेस, सूरजपुर',
    ev4Date: 'जनवरी 2027 · सोमवार',
    ev4Title: 'मिलनी',
    ev4Time: 'रात्रि 8:30 बजे',
    ev4Venue: 'स्थान: ममता पैलेस, सूरजपुर',
    ev5Date: 'जनवरी 2027 · मंगलवार',
    ev5Title: 'डोली',
    ev5Time: 'प्रातः 5:00 बजे',
    ev5Venue: 'स्थान: ममता पैलेस, सूरजपुर',
    addCal: 'कैलेंडर में जोड़ें',
    openMaps: 'मैप में देखें',
    galleryTitle: 'स्वर्णिम स्मृतियाँ',
    gallerySub: 'हमारी सगाई के सुनहरे पल — बड़ा देखने के लिए किसी भी चित्र पर टैप करें।',
    countdownTitle: 'शुभ घड़ी की प्रतीक्षा',
    days: 'दिन',
    hrs: 'घंटे',
    min: 'मिनट',
    sec: 'सेकंड',
    countdownDone: 'उत्सव प्रारंभ हो चुका है।',
    finaleDates: '16 – 19 जनवरी 2027 · भोजपुर · सूरजपुर',
    complimentsLabel: 'विनीत',
    complimentsNames: 'समस्त रिश्तेदार एवं मित्रगण',
    closingLine: 'हम आपके स्वागत की प्रतीक्षा कर रहे हैं।',
    dockEvents: 'कार्यक्रम',
    dockTime: 'मुहूर्त',
    dockRsvp: 'शुभकामनाएँ'
  }
};
