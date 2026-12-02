/* Cities — real time zones, one line each */

export const CITIES = [
  {
    id: "seoul",
    name: { en: "Seoul", ko: "서울" },
    code: "KST · UTC+9",
    tz: "Asia/Seoul",
    lat: 37.5665,
    lon: 126.978,
    line: {
      en: "Neon and late-night noodles. Home.",
      ko: "네온, 심야 국수. 그리고 집."
    }
  },
  {
    id: "tokyo",
    name: { en: "Tokyo", ko: "도쿄" },
    code: "JST · UTC+9",
    tz: "Asia/Tokyo",
    lat: 35.6762,
    lon: 139.6503,
    line: {
      en: "The last train, and nobody in a hurry.",
      ko: "막차, 그리고 서두르지 않는 사람들."
    }
  },
  {
    id: "sydney",
    name: { en: "Sydney", ko: "시드니" },
    code: "AEDT · UTC+11",
    tz: "Australia/Sydney",
    lat: -33.8688,
    lon: 151.2093,
    line: {
      en: "Summer in December. That's the whole trick.",
      ko: "12월의 여름. 그게 전부입니다."
    }
  },
  {
    id: "cairo",
    name: { en: "Cairo", ko: "카이로" },
    code: "EET · UTC+2",
    tz: "Africa/Cairo",
    lat: 30.0444,
    lon: 31.2357,
    line: {
      en: "Three thousand years, and still open late.",
      ko: "삼천 년이 지나도 늦게까지 엽니다."
    }
  },
  {
    id: "paris",
    name: { en: "Paris", ko: "파리" },
    code: "CET · UTC+1",
    tz: "Europe/Paris",
    lat: 48.8566,
    lon: 2.3522,
    line: {
      en: "A café that forgives you for doing nothing.",
      ko: "아무것도 안 해도 괜찮다고 말해 주는 카페."
    }
  },
  {
    id: "london",
    name: { en: "London", ko: "런던" },
    code: "GMT · UTC+0",
    tz: "Europe/London",
    lat: 51.5072,
    lon: -0.1276,
    line: {
      en: "Grey sky, warm pint, everything on time-ish.",
      ko: "회색 하늘, 따뜻한 맥주, 대충 제시간."
    }
  },
  {
    id: "reykjavik",
    name: { en: "Reykjavík", ko: "레이캬비크" },
    code: "GMT · UTC+0",
    tz: "Atlantic/Reykjavik",
    lat: 64.1466,
    lon: -21.9426,
    line: {
      en: "Wind, wool, and the northern lights on a Tuesday.",
      ko: "바람, 울, 그리고 화요일의 오로라."
    }
  },
  {
    id: "newyork",
    name: { en: "New York", ko: "뉴욕" },
    code: "EST · UTC−5",
    tz: "America/New_York",
    lat: 40.7128,
    lon: -74.006,
    line: {
      en: "Nobody sleeps, and it's contagious.",
      ko: "아무도 자지 않고, 그게 옮습니다."
    }
  },
  {
    id: "saopaulo",
    name: { en: "São Paulo", ko: "상파울루" },
    code: "BRT · UTC−3",
    tz: "America/Sao_Paulo",
    lat: -23.5505,
    lon: -46.6333,
    line: {
      en: "Rain at four, music at ten.",
      ko: "네 시엔 비, 열 시엔 음악."
    }
  }
];

export const SEOUL = CITIES[0];

export function toRad(d) {
  return (d * Math.PI) / 180;
}

/* great-circle distance in km */
export function distanceKm(a, b) {
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.min(1, Math.sqrt(s))));
}
