export const INVITATION_DETAILS = {
  bismillah: 'بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ',
  quranArabic: 'وَخَلَقْنَاكُمْ أَزْوَاجًا',
  quranTranslation: '“And We created you in pairs.” (Surah An-Naba, 78:8)',
  hadithArabic: 'قَالَ رَسُولُ اللَّهِ ﷺ: النِّكَاحُ مِنْ سُنَّتِي',
  hadithTranslation: '“Nikah is part of my Sunnah.” (Sunan Ibn Majah, 1846)',
  hostLine: 'Mrs. Nazia Javed Khan W/o Javed Khan (Late)',
  requestLine:
    'requests the honour of your gracious presence, with family, on the auspicious occasion of the',
  ceremonyLabel: 'Barat Ceremony',
  daughterLine: 'of her beloved daughter',
  brideName: 'Manahil Javed Khan',
  brideShort: 'Manahil',
  brideParent: 'D/o Javed Khan (Late)',
  groomName: 'Syed Moheet Ali',
  groomShort: 'Moheet',
  groomParent: 'S/o Syed Imran Ali',
  sealMonogram: 'M & S',
  eventDateDisplay: 'Tuesday, 12th January 2027',
  venueDisplay: 'Marhaba Palace Banquet Coast Guard, Karachi',
  targetIsoPkt: '2027-01-12T21:00:00+05:00',
  closingQuote:
    '“Your presence and prayers will be a source of joy and blessing for us.”',
  schedule: [
    { label: 'Arrival of Barat', time: '9:00 PM' },
    { label: 'Dinner', time: '10:00 PM' },
    { label: 'Rukhsati', time: '11:30 PM' },
  ],
  contacts: [
    {
      name: 'Rameez Khan',
      displayPhone: '0333-1294294',
      telHref: 'tel:03331294294',
    },
    {
      name: 'Faheem Khan',
      displayPhone: '0332-2415106',
      telHref: 'tel:03322415106',
    },
  ],
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Marhaba+Palace+Banquet+Coast+Guard+Karachi',
  googleCalendarUrl:
    'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Barat+Ceremony+-+Manahil+Javed+Khan+%26+Syed+Moheet+Ali&dates=20270112T160000Z/20270112T190000Z&location=Marhaba+Palace+Banquet+Coast+Guard%2C+Karachi&details=Arrival+of+Barat+9%3A00+PM+%7C+Dinner+10%3A00+PM+%7C+Rukhsati+11%3A30+PM',
} as const;

export const FLORAL_ASSETS = {
  topRight: '/src/assets/images/floral_top_right_1798240047601.jpg',
  bottomLeft: '/src/assets/images/floral_bottom_left_1798240049463.jpg',
} as const;

export function buildShareMessage(currentUrl: string): string {
  return `You are cordially invited to the Barat Ceremony of ${INVITATION_DETAILS.brideName} & ${INVITATION_DETAILS.groomName} on ${INVITATION_DETAILS.eventDateDisplay} at ${INVITATION_DETAILS.venueDisplay}. ${currentUrl}`;
}

export function downloadCalendarIcs(): void {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Barat Invitation//Manahil and Syed Moheet//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:barat-manahil-moheet-20270112@karachi',
    'DTSTAMP:20261225T150000Z',
    'DTSTART:20270112T160000Z',
    'DTEND:20270112T190000Z',
    'SUMMARY:Barat Ceremony — Manahil Javed Khan & Syed Moheet Ali',
    'DESCRIPTION:Arrival of Barat: 9:00 PM | Dinner: 10:00 PM | Rukhsati: 11:30 PM. RSVP: Rameez Khan (0333-1294294), Faheem Khan (0332-2415106).',
    'LOCATION:Marhaba Palace Banquet Coast Guard, Karachi',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'barat-manahil-syed-moheet.ics';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
