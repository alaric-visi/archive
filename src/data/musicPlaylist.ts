export interface MusicTrack {
  id: string;
  album: string;
  albumSlug: string;
  title: string;
  trackSlug: string;
  url: string;
}

export interface MusicAlbum {
  name: string;
  slug: string;
  tracks: MusicTrack[];
}

export const MUSIC_PLAYLIST: MusicTrack[] = [
  {
    "id": "track-0",
    "album": "Junkies For The 808",
    "albumSlug": "junkies-for-the-808",
    "title": "Junkies For The 808",
    "trackSlug": "junkies-for-the-808",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/junkies-for-the-808/junkies-for-the-808.mp3"
  },
  {
    "id": "track-1",
    "album": "Junkies For The 808",
    "albumSlug": "junkies-for-the-808",
    "title": "Bench Turns Big Throne",
    "trackSlug": "bench-turns-big-throne",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/junkies-for-the-808/bench-turns-big-throne.mp3"
  },
  {
    "id": "track-2",
    "album": "Iwà Oru Elẹ́Pẹ̀",
    "albumSlug": "iwa-oru-elepe",
    "title": "Iwà Oru Elẹ́Pẹ̀",
    "trackSlug": "iwa-oru-elepe",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/%20iw%C3%A0-oru-el%E1%BA%B9%CC%81p%E1%BA%B9%CC%80/01-%20iw%C3%A0-oru-el%E1%BA%B9%CC%81p%E1%BA%B9%CC%80.mp3"
  },
  {
    "id": "track-3",
    "album": "Ariomaniacs",
    "albumSlug": "ariomaniacs",
    "title": "Ariomaniacs Part 1",
    "trackSlug": "ariomaniacs-part-1",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/ariomaniacs/01-ariomaniacs-part-1.mp3"
  },
  {
    "id": "track-4",
    "album": "Ariomaniacs",
    "albumSlug": "ariomaniacs",
    "title": "Ariomaniacs Part 2",
    "trackSlug": "ariomaniacs-part-2",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/ariomaniacs/02-ariomaniacs-part-2.mp3"
  },
  {
    "id": "track-5",
    "album": "As The Sting",
    "albumSlug": "as-the-sting",
    "title": "As The Sting 1",
    "trackSlug": "as-the-sting-1",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/as-the-sting/as-the-sting-1.mp3"
  },
  {
    "id": "track-6",
    "album": "As The Sting",
    "albumSlug": "as-the-sting",
    "title": "As The Sting 2",
    "trackSlug": "as-the-sting-2",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/as-the-sting/as-the-sting-2.mp3"
  },
  {
    "id": "track-7",
    "album": "Burr Oak",
    "albumSlug": "burr-oak",
    "title": "Burr Oak Part 1",
    "trackSlug": "burr-oak-part-1",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/burr-oak/burr-oak-part-1.mp3"
  },
  {
    "id": "track-8",
    "album": "Burr Oak",
    "albumSlug": "burr-oak",
    "title": "Burr Oak Part 2",
    "trackSlug": "burr-oak-part-2",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/burr-oak/burr-oak-part-2.mp3"
  },
  {
    "id": "track-9",
    "album": "Burr Oak",
    "albumSlug": "burr-oak",
    "title": "Burr Oak Part 3",
    "trackSlug": "burr-oak-part-3",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/burr-oak/burr-oak-part-3.mp3"
  },
  {
    "id": "track-10",
    "album": "Christmas Wobble",
    "albumSlug": "christmas-wobble",
    "title": "Christmas Wobble 01",
    "trackSlug": "christmas-wobble-01",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/christmas-wobble/christmas-wobble-01.mp3"
  },
  {
    "id": "track-11",
    "album": "Christmas Wobble",
    "albumSlug": "christmas-wobble",
    "title": "Christmas Wobble 02",
    "trackSlug": "christmas-wobble-02",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/christmas-wobble/christmas-wobble-02.mp3"
  },
  {
    "id": "track-12",
    "album": "Delrio",
    "albumSlug": "delrio",
    "title": "Delrio Part 1",
    "trackSlug": "delrio-part-1",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/delrio/delrio-part-1.mp3"
  },
  {
    "id": "track-13",
    "album": "Delrio",
    "albumSlug": "delrio",
    "title": "Delrio Part 2",
    "trackSlug": "delrio-part-2",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/delrio/delrio-part-2.mp3"
  },
  {
    "id": "track-14",
    "album": "Delrio",
    "albumSlug": "delrio",
    "title": "Delrio Part 3",
    "trackSlug": "delrio-part-3",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/delrio/delrio-part-3.mp3"
  },
  {
    "id": "track-15",
    "album": "Delrio",
    "albumSlug": "delrio",
    "title": "Delrio Part 4",
    "trackSlug": "delrio-part-4",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/delrio/delrio-part-4.mp3"
  },
  {
    "id": "track-16",
    "album": "Drift",
    "albumSlug": "drift",
    "title": "Drift Part 1",
    "trackSlug": "drift-part-1",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/drift/drift-part-1.mp3"
  },
  {
    "id": "track-17",
    "album": "Drift",
    "albumSlug": "drift",
    "title": "Drift Part 2",
    "trackSlug": "drift-part-2",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/drift/drift-part-2.mp3"
  },
  {
    "id": "track-18",
    "album": "Drift",
    "albumSlug": "drift",
    "title": "Drift Part 3",
    "trackSlug": "drift-part-3",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/drift/drift-part-3.mp3"
  },
  {
    "id": "track-19",
    "album": "Drift",
    "albumSlug": "drift",
    "title": "Drift Part 4",
    "trackSlug": "drift-part-4",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/drift/drift-part-4.mp3"
  },
  {
    "id": "track-20",
    "album": "Dying Empire",
    "albumSlug": "dying-empire",
    "title": "Dying Empire Part 1",
    "trackSlug": "dying-empire-part-1",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/dying-empire/dying-empire-part-1.mp3"
  },
  {
    "id": "track-21",
    "album": "Dying Empire",
    "albumSlug": "dying-empire",
    "title": "Dying Empire Part 2",
    "trackSlug": "dying-empire-part-2",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/dying-empire/dying-empire-part-2.mp3"
  },
  {
    "id": "track-22",
    "album": "Foe",
    "albumSlug": "foe",
    "title": "Foe Part 1",
    "trackSlug": "foe-part-1",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/foe/foe-part-1.mp3"
  },
  {
    "id": "track-23",
    "album": "Foe",
    "albumSlug": "foe",
    "title": "Foe Part 2",
    "trackSlug": "foe-part-2",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/foe/foe-part-2.mp3"
  },
  {
    "id": "track-24",
    "album": "Hakim Bey",
    "albumSlug": "hakim-bey",
    "title": "Hakim Bey Part 1",
    "trackSlug": "hakim-bey-part-1",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/hakim-bey/hakim-bey-part-1.mp3"
  },
  {
    "id": "track-25",
    "album": "Hakim Bey",
    "albumSlug": "hakim-bey",
    "title": "Hakim Bey Part 2",
    "trackSlug": "hakim-bey-part-2",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/hakim-bey/hakim-bey-part-2.mp3"
  },
  {
    "id": "track-26",
    "album": "Hakim Bey",
    "albumSlug": "hakim-bey",
    "title": "Hakim Bey Part 3",
    "trackSlug": "hakim-bey-part-3",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/hakim-bey/hakim-bey-part-3.mp3"
  },
  {
    "id": "track-27",
    "album": "Hakim Bey",
    "albumSlug": "hakim-bey",
    "title": "Hakim Bey Part 4",
    "trackSlug": "hakim-bey-part-4",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/hakim-bey/hakim-bey-part-4.mp3"
  },
  {
    "id": "track-28",
    "album": "Hakim Bey",
    "albumSlug": "hakim-bey",
    "title": "Hakim Bey Part 5",
    "trackSlug": "hakim-bey-part-5",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/hakim-bey/hakim-bey-part-5.mp3"
  },
  {
    "id": "track-29",
    "album": "Hakim Bey",
    "albumSlug": "hakim-bey",
    "title": "Hakim Bey Part 6",
    "trackSlug": "hakim-bey-part-6",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/hakim-bey/hakim-bey-part-6.mp3"
  },
  {
    "id": "track-30",
    "album": "Mandelbaum",
    "albumSlug": "mandelbaum",
    "title": "Mandelbaum Part 1",
    "trackSlug": "mandelbaum-part-1",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mandelbaum/mandelbaum-part-1.mp3"
  },
  {
    "id": "track-31",
    "album": "Mandelbaum",
    "albumSlug": "mandelbaum",
    "title": "Mandelbaum Part 2",
    "trackSlug": "mandelbaum-part-2",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mandelbaum/mandelbaum-part-2.mp3"
  },
  {
    "id": "track-32",
    "album": "Mandelbaum",
    "albumSlug": "mandelbaum",
    "title": "Mandelbaum Part 3",
    "trackSlug": "mandelbaum-part-3",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mandelbaum/mandelbaum-part-3.mp3"
  },
  {
    "id": "track-33",
    "album": "Mandelbaum",
    "albumSlug": "mandelbaum",
    "title": "Mandelbaum Part 4",
    "trackSlug": "mandelbaum-part-4",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mandelbaum/mandelbaum-part-4.mp3"
  },
  {
    "id": "track-34",
    "album": "Mandelbaum",
    "albumSlug": "mandelbaum",
    "title": "Mandelbaum Part 5",
    "trackSlug": "mandelbaum-part-5",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mandelbaum/mandelbaum-part-5.mp3"
  },
  {
    "id": "track-35",
    "album": "Mbug Study Group",
    "albumSlug": "mbug-study-group",
    "title": "Mbug Study Group Mmbo Jumbo",
    "trackSlug": "mbug-study-group-mmbo-jumbo",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mbug-study-group/01-mbug-study-group-mmbo-jumbo.mp3"
  },
  {
    "id": "track-36",
    "album": "Mbug Study Group",
    "albumSlug": "mbug-study-group",
    "title": "Mbug Study Group Y2 Panik",
    "trackSlug": "mbug-study-group-y2-panik",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mbug-study-group/02-mbug-study-group-y2-panik.mp3"
  },
  {
    "id": "track-37",
    "album": "Mbug Study Group",
    "albumSlug": "mbug-study-group",
    "title": "Mbug Study Group Unlife",
    "trackSlug": "mbug-study-group-unlife",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mbug-study-group/03-mbug-study-group-unlife.mp3"
  },
  {
    "id": "track-38",
    "album": "Mbug Study Group",
    "albumSlug": "mbug-study-group",
    "title": "Mbug Study Group Compose A Cycle",
    "trackSlug": "mbug-study-group-compose-a-cycle",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mbug-study-group/04-mbug-study-group-compose-a-cycle.mp3"
  },
  {
    "id": "track-39",
    "album": "Mbug Study Group",
    "albumSlug": "mbug-study-group",
    "title": "Mbug Study Group Making A Killing On The Net",
    "trackSlug": "mbug-study-group-making-a-killing-on-the-net",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mbug-study-group/05-mbug-study-group-making-a-killing-on-the-net.mp3"
  },
  {
    "id": "track-40",
    "album": "Mbug Study Group",
    "albumSlug": "mbug-study-group",
    "title": "Mbug Study Group Zone And Splice",
    "trackSlug": "mbug-study-group-zone-and-splice",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mbug-study-group/06-mbug-study-group-zone-and-splice.mp3"
  },
  {
    "id": "track-41",
    "album": "Mimesis",
    "albumSlug": "mimesis",
    "title": "Mimesis Part 1",
    "trackSlug": "mimesis-part-1",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mimesis/mimesis-part-1.mp3"
  },
  {
    "id": "track-42",
    "album": "Mimesis",
    "albumSlug": "mimesis",
    "title": "Mimesis Part 2",
    "trackSlug": "mimesis-part-2",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mimesis/mimesis-part-2.mp3"
  },
  {
    "id": "track-43",
    "album": "Mimesis",
    "albumSlug": "mimesis",
    "title": "Mimesis Part 3",
    "trackSlug": "mimesis-part-3",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mimesis/mimesis-part-3.mp3"
  },
  {
    "id": "track-44",
    "album": "Mimesis",
    "albumSlug": "mimesis",
    "title": "Mimesis Part 4",
    "trackSlug": "mimesis-part-4",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mimesis/mimesis-part-4.mp3"
  },
  {
    "id": "track-45",
    "album": "Mimesis",
    "albumSlug": "mimesis",
    "title": "Mimesis Part 5",
    "trackSlug": "mimesis-part-5",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mimesis/mimesis-part-5.mp3"
  },
  {
    "id": "track-46",
    "album": "Mimesis",
    "albumSlug": "mimesis",
    "title": "Mimesis Part 6",
    "trackSlug": "mimesis-part-6",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mimesis/mimesis-part-6.mp3"
  },
  {
    "id": "track-47",
    "album": "Mimesis",
    "albumSlug": "mimesis",
    "title": "Mimesis Part 7",
    "trackSlug": "mimesis-part-7",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mimesis/mimesis-part-7.mp3"
  },
  {
    "id": "track-48",
    "album": "Ponti",
    "albumSlug": "ponti",
    "title": "Ponti Part 1",
    "trackSlug": "ponti-part-1",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/ponti/ponti-part-1.mp3"
  },
  {
    "id": "track-49",
    "album": "Ponti",
    "albumSlug": "ponti",
    "title": "Ponti Part 2",
    "trackSlug": "ponti-part-2",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/ponti/ponti-part-2.mp3"
  },
  {
    "id": "track-50",
    "album": "Ponti",
    "albumSlug": "ponti",
    "title": "Ponti Part 3",
    "trackSlug": "ponti-part-3",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/ponti/ponti-part-3.mp3"
  },
  {
    "id": "track-51",
    "album": "Ponti",
    "albumSlug": "ponti",
    "title": "Ponti Part 4",
    "trackSlug": "ponti-part-4",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/ponti/ponti-part-4.mp3"
  },
  {
    "id": "track-52",
    "album": "Red Sash",
    "albumSlug": "red-sash",
    "title": "Red Sash",
    "trackSlug": "red-sash",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/red-sash/red-sash.mp3"
  },
  {
    "id": "track-53",
    "album": "Shady Heights",
    "albumSlug": "shady-heights",
    "title": "Shady Heights Biomutation",
    "trackSlug": "shady-heights-biomutation",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/shady-heights/01-shady-heights-biomutation.mp3"
  },
  {
    "id": "track-54",
    "album": "Shady Heights",
    "albumSlug": "shady-heights",
    "title": "Shady Heights Synatives",
    "trackSlug": "shady-heights-synatives",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/shady-heights/02-shady-heights-synatives.mp3"
  },
  {
    "id": "track-55",
    "album": "Shady Heights",
    "albumSlug": "shady-heights",
    "title": "Shady Heights Axsys",
    "trackSlug": "shady-heights-axsys",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/shady-heights/03-shady-heights-axsys.mp3"
  },
  {
    "id": "track-56",
    "album": "Shady Heights",
    "albumSlug": "shady-heights",
    "title": "Shady Heights Black Lake Syndrome Part 1",
    "trackSlug": "shady-heights-black-lake-syndrome-part-1",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/shady-heights/04-shady-heights-black-lake-syndrome-part-1.mp3"
  },
  {
    "id": "track-57",
    "album": "Shady Heights",
    "albumSlug": "shady-heights",
    "title": "Shady Heights Black Lake Syndrome Part 2",
    "trackSlug": "shady-heights-black-lake-syndrome-part-2",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/shady-heights/05-shady-heights.black-lake-syndrome-part-2.mp3"
  },
  {
    "id": "track-58",
    "album": "Shady Heights",
    "albumSlug": "shady-heights",
    "title": "Shady Heights Medisyn",
    "trackSlug": "shady-heights-medisyn",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/shady-heights/06-shady-heights-medisyn.mp3"
  },
  {
    "id": "track-59",
    "album": "Time Circuits",
    "albumSlug": "time-circuits",
    "title": "Time Circuits Part 1",
    "trackSlug": "time-circuits-part-1",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/time-circuits/time-circuits-part-1.mp3"
  },
  {
    "id": "track-60",
    "album": "Time Circuits",
    "albumSlug": "time-circuits",
    "title": "Time Circuits Part 2",
    "trackSlug": "time-circuits-part-2",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/time-circuits/time-circuits-part-2.mp3"
  },
  {
    "id": "track-61",
    "album": "Time Circuits",
    "albumSlug": "time-circuits",
    "title": "Time Circuits Part 3",
    "trackSlug": "time-circuits-part-3",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/time-circuits/time-circuits-part-3.mp3"
  },
  {
    "id": "track-62",
    "album": "Time Circuits",
    "albumSlug": "time-circuits",
    "title": "Time Circuits Part 4",
    "trackSlug": "time-circuits-part-4",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/time-circuits/time-circuits-part-4.mp3"
  },
  {
    "id": "track-63",
    "album": "Time Circuits",
    "albumSlug": "time-circuits",
    "title": "Time Circuits Part 5",
    "trackSlug": "time-circuits-part-5",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/time-circuits/time-circuits-part-5.mp3"
  },
  {
    "id": "track-64",
    "album": "Time Circuits",
    "albumSlug": "time-circuits",
    "title": "Time Circuits Part 6",
    "trackSlug": "time-circuits-part-6",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/time-circuits/time-circuits-part-6.mp3"
  },
  {
    "id": "track-65",
    "album": "Time Circuits",
    "albumSlug": "time-circuits",
    "title": "Time Circuits Part 7",
    "trackSlug": "time-circuits-part-7",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/time-circuits/time-circuits-part-7.mp3"
  },
  {
    "id": "track-66",
    "album": "Time Circuits",
    "albumSlug": "time-circuits",
    "title": "Time Circuits Part 8",
    "trackSlug": "time-circuits-part-8",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/time-circuits/time-circuits-part-8.mp3"
  },
  {
    "id": "track-67",
    "album": "Time Circuits",
    "albumSlug": "time-circuits",
    "title": "Time Circuits Part 9",
    "trackSlug": "time-circuits-part-9",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/time-circuits/time-circuits-part-9.mp3"
  },
  {
    "id": "track-68",
    "album": "Time Circuits",
    "albumSlug": "time-circuits",
    "title": "Time Circuits Part 10",
    "trackSlug": "time-circuits-part-10",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/time-circuits/time-circuits-part-10.mp3"
  },
  {
    "id": "track-69",
    "album": "Time Circuits",
    "albumSlug": "time-circuits",
    "title": "Time Circuits Part 11",
    "trackSlug": "time-circuits-part-11",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/time-circuits/time-circuits-part-11.mp3"
  },
  {
    "id": "track-70",
    "album": "Unlife Of The Earth",
    "albumSlug": "unlife-of-the-earth",
    "title": "Unlife Of The Earth Part 1",
    "trackSlug": "unlife-of-the-earth-part-1",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/unlife-of-the-earth/unlife-of-the-earth-part-1.mp3"
  },
  {
    "id": "track-71",
    "album": "Unlife Of The Earth",
    "albumSlug": "unlife-of-the-earth",
    "title": "Unlife Of The Earth Part 2",
    "trackSlug": "unlife-of-the-earth-part-2",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/unlife-of-the-earth/unlife-of-the-earth-part-2.mp3"
  },
  {
    "id": "track-72",
    "album": "We All Die Greek",
    "albumSlug": "we-all-die-greek",
    "title": "We All Die Greek Part 1",
    "trackSlug": "we-all-die-greek-part-1",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/we-all-die-greek/01-we-all-die-greek-part-1.mp3"
  },
  {
    "id": "track-73",
    "album": "We All Die Greek",
    "albumSlug": "we-all-die-greek",
    "title": "We All Die Greek Part 2",
    "trackSlug": "we-all-die-greek-part-2",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/we-all-die-greek/02-we-all-die-greek-part-2.mp3"
  },
  {
    "id": "track-74",
    "album": "We All Die Greek",
    "albumSlug": "we-all-die-greek",
    "title": "Sphinx Contamination",
    "trackSlug": "sphinx-contamination",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/we-all-die-greek/03-sphinx-contamination.mp3"
  },
  {
    "id": "track-75",
    "album": "We All Die Greek",
    "albumSlug": "we-all-die-greek",
    "title": "Spectrum Divide Part 1",
    "trackSlug": "spectrum-divide-part-1",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/we-all-die-greek/04-spectrum-divide-part-1.mp3"
  },
  {
    "id": "track-76",
    "album": "We All Die Greek",
    "albumSlug": "we-all-die-greek",
    "title": "Spectrum Divide Part 2",
    "trackSlug": "spectrum-divide-part-2",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/we-all-die-greek/05-spectrum-divide-part-2.mp3"
  },
  {
    "id": "track-77",
    "album": "We All Die Greek",
    "albumSlug": "we-all-die-greek",
    "title": "Vedic Machine",
    "trackSlug": "vedic-machine",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/we-all-die-greek/06-vedic-machine.mp3"
  },
  {
    "id": "track-78",
    "album": "Young Adam",
    "albumSlug": "young-adam",
    "title": "Young Adam Part 1",
    "trackSlug": "young-adam-part-1",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/young-adam/young-adam-part-1.mp3"
  },
  {
    "id": "track-79",
    "album": "Young Adam",
    "albumSlug": "young-adam",
    "title": "Young Adam Part 2",
    "trackSlug": "young-adam-part-2",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/young-adam/young-adam-part-2.mp3"
  },
  {
    "id": "track-80",
    "album": "Young Adam",
    "albumSlug": "young-adam",
    "title": "Young Adam Part 3",
    "trackSlug": "young-adam-part-3",
    "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/young-adam/young-adam-part-3.mp3"
  }
];

export const MUSIC_ALBUMS: MusicAlbum[] = [
  {
    "name": "Junkies For The 808",
    "slug": "junkies-for-the-808",
    "tracks": [
      {
        "id": "track-0",
        "album": "Junkies For The 808",
        "albumSlug": "junkies-for-the-808",
        "title": "Junkies For The 808",
        "trackSlug": "junkies-for-the-808",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/junkies-for-the-808/junkies-for-the-808.mp3"
      },
      {
        "id": "track-1",
        "album": "Junkies For The 808",
        "albumSlug": "junkies-for-the-808",
        "title": "Bench Turns Big Throne",
        "trackSlug": "bench-turns-big-throne",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/junkies-for-the-808/bench-turns-big-throne.mp3"
      }
    ]
  },
  {
    "name": "Iwà Oru Elẹ́Pẹ̀",
    "slug": "iwa-oru-elepe",
    "tracks": [
      {
        "id": "track-2",
        "album": "Iwà Oru Elẹ́Pẹ̀",
        "albumSlug": "iwa-oru-elepe",
        "title": "Iwà Oru Elẹ́Pẹ̀",
        "trackSlug": "iwa-oru-elepe",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/%20iw%C3%A0-oru-el%E1%BA%B9%CC%81p%E1%BA%B9%CC%80/01-%20iw%C3%A0-oru-el%E1%BA%B9%CC%81p%E1%BA%B9%CC%80.mp3"
      }
    ]
  },
  {
    "name": "Ariomaniacs",
    "slug": "ariomaniacs",
    "tracks": [
      {
        "id": "track-3",
        "album": "Ariomaniacs",
        "albumSlug": "ariomaniacs",
        "title": "Ariomaniacs Part 1",
        "trackSlug": "ariomaniacs-part-1",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/ariomaniacs/01-ariomaniacs-part-1.mp3"
      },
      {
        "id": "track-4",
        "album": "Ariomaniacs",
        "albumSlug": "ariomaniacs",
        "title": "Ariomaniacs Part 2",
        "trackSlug": "ariomaniacs-part-2",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/ariomaniacs/02-ariomaniacs-part-2.mp3"
      }
    ]
  },
  {
    "name": "As The Sting",
    "slug": "as-the-sting",
    "tracks": [
      {
        "id": "track-5",
        "album": "As The Sting",
        "albumSlug": "as-the-sting",
        "title": "As The Sting 1",
        "trackSlug": "as-the-sting-1",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/as-the-sting/as-the-sting-1.mp3"
      },
      {
        "id": "track-6",
        "album": "As The Sting",
        "albumSlug": "as-the-sting",
        "title": "As The Sting 2",
        "trackSlug": "as-the-sting-2",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/as-the-sting/as-the-sting-2.mp3"
      }
    ]
  },
  {
    "name": "Burr Oak",
    "slug": "burr-oak",
    "tracks": [
      {
        "id": "track-7",
        "album": "Burr Oak",
        "albumSlug": "burr-oak",
        "title": "Burr Oak Part 1",
        "trackSlug": "burr-oak-part-1",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/burr-oak/burr-oak-part-1.mp3"
      },
      {
        "id": "track-8",
        "album": "Burr Oak",
        "albumSlug": "burr-oak",
        "title": "Burr Oak Part 2",
        "trackSlug": "burr-oak-part-2",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/burr-oak/burr-oak-part-2.mp3"
      },
      {
        "id": "track-9",
        "album": "Burr Oak",
        "albumSlug": "burr-oak",
        "title": "Burr Oak Part 3",
        "trackSlug": "burr-oak-part-3",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/burr-oak/burr-oak-part-3.mp3"
      }
    ]
  },
  {
    "name": "Christmas Wobble",
    "slug": "christmas-wobble",
    "tracks": [
      {
        "id": "track-10",
        "album": "Christmas Wobble",
        "albumSlug": "christmas-wobble",
        "title": "Christmas Wobble 01",
        "trackSlug": "christmas-wobble-01",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/christmas-wobble/christmas-wobble-01.mp3"
      },
      {
        "id": "track-11",
        "album": "Christmas Wobble",
        "albumSlug": "christmas-wobble",
        "title": "Christmas Wobble 02",
        "trackSlug": "christmas-wobble-02",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/christmas-wobble/christmas-wobble-02.mp3"
      }
    ]
  },
  {
    "name": "Delrio",
    "slug": "delrio",
    "tracks": [
      {
        "id": "track-12",
        "album": "Delrio",
        "albumSlug": "delrio",
        "title": "Delrio Part 1",
        "trackSlug": "delrio-part-1",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/delrio/delrio-part-1.mp3"
      },
      {
        "id": "track-13",
        "album": "Delrio",
        "albumSlug": "delrio",
        "title": "Delrio Part 2",
        "trackSlug": "delrio-part-2",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/delrio/delrio-part-2.mp3"
      },
      {
        "id": "track-14",
        "album": "Delrio",
        "albumSlug": "delrio",
        "title": "Delrio Part 3",
        "trackSlug": "delrio-part-3",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/delrio/delrio-part-3.mp3"
      },
      {
        "id": "track-15",
        "album": "Delrio",
        "albumSlug": "delrio",
        "title": "Delrio Part 4",
        "trackSlug": "delrio-part-4",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/delrio/delrio-part-4.mp3"
      }
    ]
  },
  {
    "name": "Drift",
    "slug": "drift",
    "tracks": [
      {
        "id": "track-16",
        "album": "Drift",
        "albumSlug": "drift",
        "title": "Drift Part 1",
        "trackSlug": "drift-part-1",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/drift/drift-part-1.mp3"
      },
      {
        "id": "track-17",
        "album": "Drift",
        "albumSlug": "drift",
        "title": "Drift Part 2",
        "trackSlug": "drift-part-2",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/drift/drift-part-2.mp3"
      },
      {
        "id": "track-18",
        "album": "Drift",
        "albumSlug": "drift",
        "title": "Drift Part 3",
        "trackSlug": "drift-part-3",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/drift/drift-part-3.mp3"
      },
      {
        "id": "track-19",
        "album": "Drift",
        "albumSlug": "drift",
        "title": "Drift Part 4",
        "trackSlug": "drift-part-4",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/drift/drift-part-4.mp3"
      }
    ]
  },
  {
    "name": "Dying Empire",
    "slug": "dying-empire",
    "tracks": [
      {
        "id": "track-20",
        "album": "Dying Empire",
        "albumSlug": "dying-empire",
        "title": "Dying Empire Part 1",
        "trackSlug": "dying-empire-part-1",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/dying-empire/dying-empire-part-1.mp3"
      },
      {
        "id": "track-21",
        "album": "Dying Empire",
        "albumSlug": "dying-empire",
        "title": "Dying Empire Part 2",
        "trackSlug": "dying-empire-part-2",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/dying-empire/dying-empire-part-2.mp3"
      }
    ]
  },
  {
    "name": "Foe",
    "slug": "foe",
    "tracks": [
      {
        "id": "track-22",
        "album": "Foe",
        "albumSlug": "foe",
        "title": "Foe Part 1",
        "trackSlug": "foe-part-1",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/foe/foe-part-1.mp3"
      },
      {
        "id": "track-23",
        "album": "Foe",
        "albumSlug": "foe",
        "title": "Foe Part 2",
        "trackSlug": "foe-part-2",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/foe/foe-part-2.mp3"
      }
    ]
  },
  {
    "name": "Hakim Bey",
    "slug": "hakim-bey",
    "tracks": [
      {
        "id": "track-24",
        "album": "Hakim Bey",
        "albumSlug": "hakim-bey",
        "title": "Hakim Bey Part 1",
        "trackSlug": "hakim-bey-part-1",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/hakim-bey/hakim-bey-part-1.mp3"
      },
      {
        "id": "track-25",
        "album": "Hakim Bey",
        "albumSlug": "hakim-bey",
        "title": "Hakim Bey Part 2",
        "trackSlug": "hakim-bey-part-2",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/hakim-bey/hakim-bey-part-2.mp3"
      },
      {
        "id": "track-26",
        "album": "Hakim Bey",
        "albumSlug": "hakim-bey",
        "title": "Hakim Bey Part 3",
        "trackSlug": "hakim-bey-part-3",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/hakim-bey/hakim-bey-part-3.mp3"
      },
      {
        "id": "track-27",
        "album": "Hakim Bey",
        "albumSlug": "hakim-bey",
        "title": "Hakim Bey Part 4",
        "trackSlug": "hakim-bey-part-4",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/hakim-bey/hakim-bey-part-4.mp3"
      },
      {
        "id": "track-28",
        "album": "Hakim Bey",
        "albumSlug": "hakim-bey",
        "title": "Hakim Bey Part 5",
        "trackSlug": "hakim-bey-part-5",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/hakim-bey/hakim-bey-part-5.mp3"
      },
      {
        "id": "track-29",
        "album": "Hakim Bey",
        "albumSlug": "hakim-bey",
        "title": "Hakim Bey Part 6",
        "trackSlug": "hakim-bey-part-6",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/hakim-bey/hakim-bey-part-6.mp3"
      }
    ]
  },
  {
    "name": "Mandelbaum",
    "slug": "mandelbaum",
    "tracks": [
      {
        "id": "track-30",
        "album": "Mandelbaum",
        "albumSlug": "mandelbaum",
        "title": "Mandelbaum Part 1",
        "trackSlug": "mandelbaum-part-1",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mandelbaum/mandelbaum-part-1.mp3"
      },
      {
        "id": "track-31",
        "album": "Mandelbaum",
        "albumSlug": "mandelbaum",
        "title": "Mandelbaum Part 2",
        "trackSlug": "mandelbaum-part-2",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mandelbaum/mandelbaum-part-2.mp3"
      },
      {
        "id": "track-32",
        "album": "Mandelbaum",
        "albumSlug": "mandelbaum",
        "title": "Mandelbaum Part 3",
        "trackSlug": "mandelbaum-part-3",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mandelbaum/mandelbaum-part-3.mp3"
      },
      {
        "id": "track-33",
        "album": "Mandelbaum",
        "albumSlug": "mandelbaum",
        "title": "Mandelbaum Part 4",
        "trackSlug": "mandelbaum-part-4",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mandelbaum/mandelbaum-part-4.mp3"
      },
      {
        "id": "track-34",
        "album": "Mandelbaum",
        "albumSlug": "mandelbaum",
        "title": "Mandelbaum Part 5",
        "trackSlug": "mandelbaum-part-5",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mandelbaum/mandelbaum-part-5.mp3"
      }
    ]
  },
  {
    "name": "Mbug Study Group",
    "slug": "mbug-study-group",
    "tracks": [
      {
        "id": "track-35",
        "album": "Mbug Study Group",
        "albumSlug": "mbug-study-group",
        "title": "Mbug Study Group Mmbo Jumbo",
        "trackSlug": "mbug-study-group-mmbo-jumbo",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mbug-study-group/01-mbug-study-group-mmbo-jumbo.mp3"
      },
      {
        "id": "track-36",
        "album": "Mbug Study Group",
        "albumSlug": "mbug-study-group",
        "title": "Mbug Study Group Y2 Panik",
        "trackSlug": "mbug-study-group-y2-panik",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mbug-study-group/02-mbug-study-group-y2-panik.mp3"
      },
      {
        "id": "track-37",
        "album": "Mbug Study Group",
        "albumSlug": "mbug-study-group",
        "title": "Mbug Study Group Unlife",
        "trackSlug": "mbug-study-group-unlife",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mbug-study-group/03-mbug-study-group-unlife.mp3"
      },
      {
        "id": "track-38",
        "album": "Mbug Study Group",
        "albumSlug": "mbug-study-group",
        "title": "Mbug Study Group Compose A Cycle",
        "trackSlug": "mbug-study-group-compose-a-cycle",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mbug-study-group/04-mbug-study-group-compose-a-cycle.mp3"
      },
      {
        "id": "track-39",
        "album": "Mbug Study Group",
        "albumSlug": "mbug-study-group",
        "title": "Mbug Study Group Making A Killing On The Net",
        "trackSlug": "mbug-study-group-making-a-killing-on-the-net",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mbug-study-group/05-mbug-study-group-making-a-killing-on-the-net.mp3"
      },
      {
        "id": "track-40",
        "album": "Mbug Study Group",
        "albumSlug": "mbug-study-group",
        "title": "Mbug Study Group Zone And Splice",
        "trackSlug": "mbug-study-group-zone-and-splice",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mbug-study-group/06-mbug-study-group-zone-and-splice.mp3"
      }
    ]
  },
  {
    "name": "Mimesis",
    "slug": "mimesis",
    "tracks": [
      {
        "id": "track-41",
        "album": "Mimesis",
        "albumSlug": "mimesis",
        "title": "Mimesis Part 1",
        "trackSlug": "mimesis-part-1",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mimesis/mimesis-part-1.mp3"
      },
      {
        "id": "track-42",
        "album": "Mimesis",
        "albumSlug": "mimesis",
        "title": "Mimesis Part 2",
        "trackSlug": "mimesis-part-2",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mimesis/mimesis-part-2.mp3"
      },
      {
        "id": "track-43",
        "album": "Mimesis",
        "albumSlug": "mimesis",
        "title": "Mimesis Part 3",
        "trackSlug": "mimesis-part-3",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mimesis/mimesis-part-3.mp3"
      },
      {
        "id": "track-44",
        "album": "Mimesis",
        "albumSlug": "mimesis",
        "title": "Mimesis Part 4",
        "trackSlug": "mimesis-part-4",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mimesis/mimesis-part-4.mp3"
      },
      {
        "id": "track-45",
        "album": "Mimesis",
        "albumSlug": "mimesis",
        "title": "Mimesis Part 5",
        "trackSlug": "mimesis-part-5",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mimesis/mimesis-part-5.mp3"
      },
      {
        "id": "track-46",
        "album": "Mimesis",
        "albumSlug": "mimesis",
        "title": "Mimesis Part 6",
        "trackSlug": "mimesis-part-6",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mimesis/mimesis-part-6.mp3"
      },
      {
        "id": "track-47",
        "album": "Mimesis",
        "albumSlug": "mimesis",
        "title": "Mimesis Part 7",
        "trackSlug": "mimesis-part-7",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/mimesis/mimesis-part-7.mp3"
      }
    ]
  },
  {
    "name": "Ponti",
    "slug": "ponti",
    "tracks": [
      {
        "id": "track-48",
        "album": "Ponti",
        "albumSlug": "ponti",
        "title": "Ponti Part 1",
        "trackSlug": "ponti-part-1",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/ponti/ponti-part-1.mp3"
      },
      {
        "id": "track-49",
        "album": "Ponti",
        "albumSlug": "ponti",
        "title": "Ponti Part 2",
        "trackSlug": "ponti-part-2",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/ponti/ponti-part-2.mp3"
      },
      {
        "id": "track-50",
        "album": "Ponti",
        "albumSlug": "ponti",
        "title": "Ponti Part 3",
        "trackSlug": "ponti-part-3",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/ponti/ponti-part-3.mp3"
      },
      {
        "id": "track-51",
        "album": "Ponti",
        "albumSlug": "ponti",
        "title": "Ponti Part 4",
        "trackSlug": "ponti-part-4",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/ponti/ponti-part-4.mp3"
      }
    ]
  },
  {
    "name": "Red Sash",
    "slug": "red-sash",
    "tracks": [
      {
        "id": "track-52",
        "album": "Red Sash",
        "albumSlug": "red-sash",
        "title": "Red Sash",
        "trackSlug": "red-sash",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/red-sash/red-sash.mp3"
      }
    ]
  },
  {
    "name": "Shady Heights",
    "slug": "shady-heights",
    "tracks": [
      {
        "id": "track-53",
        "album": "Shady Heights",
        "albumSlug": "shady-heights",
        "title": "Shady Heights Biomutation",
        "trackSlug": "shady-heights-biomutation",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/shady-heights/01-shady-heights-biomutation.mp3"
      },
      {
        "id": "track-54",
        "album": "Shady Heights",
        "albumSlug": "shady-heights",
        "title": "Shady Heights Synatives",
        "trackSlug": "shady-heights-synatives",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/shady-heights/02-shady-heights-synatives.mp3"
      },
      {
        "id": "track-55",
        "album": "Shady Heights",
        "albumSlug": "shady-heights",
        "title": "Shady Heights Axsys",
        "trackSlug": "shady-heights-axsys",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/shady-heights/03-shady-heights-axsys.mp3"
      },
      {
        "id": "track-56",
        "album": "Shady Heights",
        "albumSlug": "shady-heights",
        "title": "Shady Heights Black Lake Syndrome Part 1",
        "trackSlug": "shady-heights-black-lake-syndrome-part-1",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/shady-heights/04-shady-heights-black-lake-syndrome-part-1.mp3"
      },
      {
        "id": "track-57",
        "album": "Shady Heights",
        "albumSlug": "shady-heights",
        "title": "Shady Heights Black Lake Syndrome Part 2",
        "trackSlug": "shady-heights-black-lake-syndrome-part-2",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/shady-heights/05-shady-heights.black-lake-syndrome-part-2.mp3"
      },
      {
        "id": "track-58",
        "album": "Shady Heights",
        "albumSlug": "shady-heights",
        "title": "Shady Heights Medisyn",
        "trackSlug": "shady-heights-medisyn",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/shady-heights/06-shady-heights-medisyn.mp3"
      }
    ]
  },
  {
    "name": "Time Circuits",
    "slug": "time-circuits",
    "tracks": [
      {
        "id": "track-59",
        "album": "Time Circuits",
        "albumSlug": "time-circuits",
        "title": "Time Circuits Part 1",
        "trackSlug": "time-circuits-part-1",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/time-circuits/time-circuits-part-1.mp3"
      },
      {
        "id": "track-60",
        "album": "Time Circuits",
        "albumSlug": "time-circuits",
        "title": "Time Circuits Part 2",
        "trackSlug": "time-circuits-part-2",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/time-circuits/time-circuits-part-2.mp3"
      },
      {
        "id": "track-61",
        "album": "Time Circuits",
        "albumSlug": "time-circuits",
        "title": "Time Circuits Part 3",
        "trackSlug": "time-circuits-part-3",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/time-circuits/time-circuits-part-3.mp3"
      },
      {
        "id": "track-62",
        "album": "Time Circuits",
        "albumSlug": "time-circuits",
        "title": "Time Circuits Part 4",
        "trackSlug": "time-circuits-part-4",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/time-circuits/time-circuits-part-4.mp3"
      },
      {
        "id": "track-63",
        "album": "Time Circuits",
        "albumSlug": "time-circuits",
        "title": "Time Circuits Part 5",
        "trackSlug": "time-circuits-part-5",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/time-circuits/time-circuits-part-5.mp3"
      },
      {
        "id": "track-64",
        "album": "Time Circuits",
        "albumSlug": "time-circuits",
        "title": "Time Circuits Part 6",
        "trackSlug": "time-circuits-part-6",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/time-circuits/time-circuits-part-6.mp3"
      },
      {
        "id": "track-65",
        "album": "Time Circuits",
        "albumSlug": "time-circuits",
        "title": "Time Circuits Part 7",
        "trackSlug": "time-circuits-part-7",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/time-circuits/time-circuits-part-7.mp3"
      },
      {
        "id": "track-66",
        "album": "Time Circuits",
        "albumSlug": "time-circuits",
        "title": "Time Circuits Part 8",
        "trackSlug": "time-circuits-part-8",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/time-circuits/time-circuits-part-8.mp3"
      },
      {
        "id": "track-67",
        "album": "Time Circuits",
        "albumSlug": "time-circuits",
        "title": "Time Circuits Part 9",
        "trackSlug": "time-circuits-part-9",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/time-circuits/time-circuits-part-9.mp3"
      },
      {
        "id": "track-68",
        "album": "Time Circuits",
        "albumSlug": "time-circuits",
        "title": "Time Circuits Part 10",
        "trackSlug": "time-circuits-part-10",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/time-circuits/time-circuits-part-10.mp3"
      },
      {
        "id": "track-69",
        "album": "Time Circuits",
        "albumSlug": "time-circuits",
        "title": "Time Circuits Part 11",
        "trackSlug": "time-circuits-part-11",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/time-circuits/time-circuits-part-11.mp3"
      }
    ]
  },
  {
    "name": "Unlife Of The Earth",
    "slug": "unlife-of-the-earth",
    "tracks": [
      {
        "id": "track-70",
        "album": "Unlife Of The Earth",
        "albumSlug": "unlife-of-the-earth",
        "title": "Unlife Of The Earth Part 1",
        "trackSlug": "unlife-of-the-earth-part-1",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/unlife-of-the-earth/unlife-of-the-earth-part-1.mp3"
      },
      {
        "id": "track-71",
        "album": "Unlife Of The Earth",
        "albumSlug": "unlife-of-the-earth",
        "title": "Unlife Of The Earth Part 2",
        "trackSlug": "unlife-of-the-earth-part-2",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/unlife-of-the-earth/unlife-of-the-earth-part-2.mp3"
      }
    ]
  },
  {
    "name": "We All Die Greek",
    "slug": "we-all-die-greek",
    "tracks": [
      {
        "id": "track-72",
        "album": "We All Die Greek",
        "albumSlug": "we-all-die-greek",
        "title": "We All Die Greek Part 1",
        "trackSlug": "we-all-die-greek-part-1",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/we-all-die-greek/01-we-all-die-greek-part-1.mp3"
      },
      {
        "id": "track-73",
        "album": "We All Die Greek",
        "albumSlug": "we-all-die-greek",
        "title": "We All Die Greek Part 2",
        "trackSlug": "we-all-die-greek-part-2",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/we-all-die-greek/02-we-all-die-greek-part-2.mp3"
      },
      {
        "id": "track-74",
        "album": "We All Die Greek",
        "albumSlug": "we-all-die-greek",
        "title": "Sphinx Contamination",
        "trackSlug": "sphinx-contamination",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/we-all-die-greek/03-sphinx-contamination.mp3"
      },
      {
        "id": "track-75",
        "album": "We All Die Greek",
        "albumSlug": "we-all-die-greek",
        "title": "Spectrum Divide Part 1",
        "trackSlug": "spectrum-divide-part-1",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/we-all-die-greek/04-spectrum-divide-part-1.mp3"
      },
      {
        "id": "track-76",
        "album": "We All Die Greek",
        "albumSlug": "we-all-die-greek",
        "title": "Spectrum Divide Part 2",
        "trackSlug": "spectrum-divide-part-2",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/we-all-die-greek/05-spectrum-divide-part-2.mp3"
      },
      {
        "id": "track-77",
        "album": "We All Die Greek",
        "albumSlug": "we-all-die-greek",
        "title": "Vedic Machine",
        "trackSlug": "vedic-machine",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/we-all-die-greek/06-vedic-machine.mp3"
      }
    ]
  },
  {
    "name": "Young Adam",
    "slug": "young-adam",
    "tracks": [
      {
        "id": "track-78",
        "album": "Young Adam",
        "albumSlug": "young-adam",
        "title": "Young Adam Part 1",
        "trackSlug": "young-adam-part-1",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/young-adam/young-adam-part-1.mp3"
      },
      {
        "id": "track-79",
        "album": "Young Adam",
        "albumSlug": "young-adam",
        "title": "Young Adam Part 2",
        "trackSlug": "young-adam-part-2",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/young-adam/young-adam-part-2.mp3"
      },
      {
        "id": "track-80",
        "album": "Young Adam",
        "albumSlug": "young-adam",
        "title": "Young Adam Part 3",
        "trackSlug": "young-adam-part-3",
        "url": "https://cdn.jsdelivr.net/gh/alaric-visi/music@main/young-adam/young-adam-part-3.mp3"
      }
    ]
  }
];
