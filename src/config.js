// ───────────────────────────────────────────────────────────────
//  Wedding configuration — edit everything from this one file.
// ───────────────────────────────────────────────────────────────

export const WEDDING = {
  groomAr: 'إبراهيم',
  brideAr: 'إنجي',
  groomEn: 'Ebrahim',
  brideEn: 'Engy',

  // Wedding date & time in Egypt local time.
  // Egypt is UTC+02:00 in March (summer time only starts at the end of April),
  // so keep the "+02:00" offset. Change only the time part if needed.
  dateTimeISO: '2027-03-10T19:00:00+02:00',

  dayAr: 'يوم الأربعاء',
  dateDisplay: '10 / 3 / 2027',

  // Venue name shown everywhere on the invitation.
  venueAr: 'قرية القصر – ميت غمر',

  // What Google Maps searches for when the location button is clicked.
  mapsQuery: 'قرية القصر ميت غمر',

}

export const mapsUrl = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(WEDDING.mapsQuery)}`
