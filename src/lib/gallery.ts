export interface GalleryPhoto {
  src: string;
  id: string;
  fallbackCaption: string;
}

// Order intentionally chosen: start with hero/lake shots, then fountain/amusement,
// then memorial/sports/seasonal details. Keep captions array in messages in the same order.
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  { src: '/gallery/rose-valley-park-1.jpg', id: 'lakeViewDay', fallbackCaption: 'Lake view' },
  { src: '/gallery/rose-valley-park-2.jpg', id: 'aerialSunset', fallbackCaption: 'Aerial sunset view' },
  { src: '/gallery/rose-valley-park-3.jpg', id: 'lakeSunsetBoats', fallbackCaption: 'Lake at sunset with boats' },
  { src: '/gallery/rose-valley-park-4.jpg', id: 'lakeCloudySky', fallbackCaption: 'Lake under cloudy sky' },
  { src: '/gallery/rose-valley-park-5.jpg', id: 'pedalBoats', fallbackCaption: 'Colorful pedal boats' },
  { src: '/gallery/rose-valley-park-6.jpg', id: 'autumnLakeBirds', fallbackCaption: 'Autumn lake with birds' },
  { src: '/gallery/rose-valley-park-7.jpg', id: 'musicalFountain', fallbackCaption: 'Musical fountain' },
  { src: '/gallery/rose-valley-park-8.jpg', id: 'ferrisWheel', fallbackCaption: 'Ferris wheel' },
  { src: '/gallery/rose-valley-park-9.jpg', id: 'carousel', fallbackCaption: 'Amusement carousel' },
  { src: '/gallery/rose-valley-park-10.jpg', id: 'swingRide', fallbackCaption: 'Swing ride' },
  { src: '/gallery/rose-valley-park-11.jpg', id: 'chernobylMemorial', fallbackCaption: 'Chernobyl Victims Memorial' },
  { src: '/gallery/rose-valley-park-12.jpg', id: 'sportsCourt', fallbackCaption: 'Sports court' },
  { src: '/gallery/rose-valley-park-13.jpg', id: 'benchesAutumn', fallbackCaption: 'Benches in autumn' },
  { src: '/gallery/rose-valley-park-14.jpg', id: 'nightBoardwalk', fallbackCaption: 'Night boardwalk' },
  { src: '/gallery/rose-valley-park-15.jpg', id: 'frozenLake', fallbackCaption: 'Frozen lake in winter' },
  { src: '/gallery/rose-valley-park-16.jpg', id: 'winterBridge', fallbackCaption: 'Snow-covered bridge' },
  { src: '/gallery/rose-valley-park-17.jpg', id: 'winterStoneBuilding', fallbackCaption: 'Historic stone building in winter' },
  { src: '/gallery/rose-valley-park-18.jpg', id: 'vatraVeche', fallbackCaption: 'Vatra Veche entrance' },
];

export const PHOTO_PAGE_GRID = GALLERY_PHOTOS;
