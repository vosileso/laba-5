// Локальная копия ответов FreeAPI.
// Применяется ТОЛЬКО когда настоящий запрос к API не прошёл
// (сеть/таймаут) — чтобы приложение показывало книги даже в
// окружениях, где FreeAPI недоступен (корпоративный StackBlitz).
// Структура ответов совпадает с FreeAPI 1:1, данные настоящие.
// На обычной сети используется реальный API (см. request.ts).

const BOOKS: Record<number, any> = {
  1: {
  "id": 1,
  "volumeInfo": {
    "title": "Practices of an Agile Developer",
    "subtitle": "Working in the Real World",
    "authors": [
      "Venkat Subramaniam",
      "Andy Hunt"
    ],
    "publisher": "Pragmatic Bookshelf",
    "publishedDate": "2006-04-04",
    "description": "These are the proven, effective agile practices that will make you a better developer. You'll learn pragmatic ways of approaching the development process and your personal coding techniques. You'll learn about your own attitudes, issues with working on a team, and how to best manage your learning, all in an iterative, incremental, agile style. You'll see how to apply each practice, and what benefits you can expect. Bottom line: This book will make you a better developer.",
    "industryIdentifiers": [
      {
        "type": "ISBN_13",
        "identifier": "9781680504149"
      },
      {
        "type": "ISBN_10",
        "identifier": "1680504142"
      }
    ],
    "readingModes": {
      "text": true,
      "image": true
    },
    "pageCount": 237,
    "printType": "BOOK",
    "categories": [
      "Computers"
    ],
    "averageRating": 3,
    "ratingsCount": 4,
    "maturityRating": "NOT_MATURE",
    "allowAnonLogging": true,
    "contentVersion": "1.2.3.0.preview.3",
    "panelizationSummary": {
      "containsEpubBubbles": false,
      "containsImageBubbles": false
    },
    "imageLinks": {
      "smallThumbnail": "http://books.google.com/books/content?id=KA9QDwAAQBAJ&printsec=frontcover&img=1&zoom=5&edge=curl&source=gbs_api",
      "thumbnail": "http://books.google.com/books/content?id=KA9QDwAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api"
    },
    "language": "en",
    "previewLink": "http://books.google.co.in/books?id=KA9QDwAAQBAJ&printsec=frontcover&dq=developer&hl=&cd=1&source=gbs_api",
    "infoLink": "https://play.google.com/store/books/details?id=KA9QDwAAQBAJ&source=gbs_api",
    "canonicalVolumeLink": "https://play.google.com/store/books/details?id=KA9QDwAAQBAJ"
  }
},
  2: {
  "id": 2,
  "volumeInfo": {
    "title": "Developer Testing",
    "subtitle": "Building Quality Into Software",
    "authors": [
      "Alexander Tarlinder"
    ],
    "publisher": "Addison-Wesley Signature Series (Cohn)",
    "publishedDate": "2016",
    "description": "To build high-quality software, you need to write testable code. That's harder than it seems: it requires insights drawn from arenas ranging from software craftsmanship to unit testing, refactoring to test-driven development. Most programming books either discuss testing only briefly, or drill down on just one or two techniques, with little guidance on how to systematically verify code. Most testing books, on the other hand, focus on a specific testing process, without showing how to write software that can be easily and systematically tested. In Developer Testing, leading software engineering consultant Alexander Tarnowski strikes an optimal balance, integrating insights from multiple disciplines to help frustrated practitioners get better results. Drawing on his extensive experience as a mentor and trainer, he offers insights that help you accelerate through the typical software assurance learning curve, so you can progress far more rapidly. Tarnowski organizes his insights into \"chunks\" to help you quickly absorb key concepts, and focuses on technology-agnostic approaches you can keep using with any new language, platform, or toolset. The first guide to cover testing mindset, techniques, and applications from the developer's perspective, Developer Testing will help developers get what they really want: better code. -- Provided by publisher.",
    "industryIdentifiers": [
      {
        "type": "ISBN_10",
        "identifier": "0134291069"
      },
      {
        "type": "ISBN_13",
        "identifier": "9780134291062"
      }
    ],
    "readingModes": {
      "text": false,
      "image": false
    },
    "pageCount": 0,
    "printType": "BOOK",
    "categories": [
      "Computer programs"
    ],
    "maturityRating": "NOT_MATURE",
    "allowAnonLogging": false,
    "contentVersion": "preview-1.0.0",
    "panelizationSummary": {
      "containsEpubBubbles": false,
      "containsImageBubbles": false
    },
    "imageLinks": {
      "smallThumbnail": "http://books.google.com/books/content?id=bmDFjgEACAAJ&printsec=frontcover&img=1&zoom=5&source=gbs_api",
      "thumbnail": "http://books.google.com/books/content?id=bmDFjgEACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api"
    },
    "language": "en",
    "previewLink": "http://books.google.co.in/books?id=bmDFjgEACAAJ&dq=developer&hl=&cd=2&source=gbs_api",
    "infoLink": "http://books.google.co.in/books?id=bmDFjgEACAAJ&dq=developer&hl=&source=gbs_api",
    "canonicalVolumeLink": "https://books.google.com/books/about/Developer_Testing.html?hl=&id=bmDFjgEACAAJ"
  }
},
  3: {
  "id": 3,
  "volumeInfo": {
    "title": "Java Programming for Android Developers For Dummies",
    "authors": [
      "Barry Burd"
    ],
    "publisher": "John Wiley & Sons",
    "publishedDate": "2016-11-07",
    "description": "Develop the next killer Android App using Java programming! Android is everywhere! It runs more than half the smartphones in the U.S.—and Java makes it go. If you want to cash in on its popularity by learning to build Android apps with Java, all the easy-to-follow guidance you need to get started is at your fingertips. Inside, you'll learn the basics of Java and grasp how it works with Android; then, you'll go on to create your first real, working application. How cool is that? The demand for Android apps isn't showing any signs of slowing, but if you're a mobile developer who wants to get in on the action, it's vital that you get the necessary Java background to be a success. With the help of Java Programming for Android Developers For Dummies, you'll quickly and painlessly discover the ins and outs of using Java to create groundbreaking Android apps—no prior knowledge or experience required! Get the know-how to create an Android program from the ground up Make sense of basic Java development concepts and techniques Develop the skills to handle programming challenges Find out how to debug your app Don't sit back and watch other developers release apps that bring in the bucks! Everything you need to create that next killer Android app is just a page away!",
    "industryIdentifiers": [
      {
        "type": "ISBN_13",
        "identifier": "9781119301080"
      },
      {
        "type": "ISBN_10",
        "identifier": "1119301084"
      }
    ],
    "readingModes": {
      "text": false,
      "image": true
    },
    "pageCount": 456,
    "printType": "BOOK",
    "categories": [
      "Computers"
    ],
    "maturityRating": "NOT_MATURE",
    "allowAnonLogging": false,
    "contentVersion": "0.3.2.0.preview.1",
    "panelizationSummary": {
      "containsEpubBubbles": false,
      "containsImageBubbles": false
    },
    "imageLinks": {
      "smallThumbnail": "http://books.google.com/books/content?id=A31lDQAAQBAJ&printsec=frontcover&img=1&zoom=5&edge=curl&source=gbs_api",
      "thumbnail": "http://books.google.com/books/content?id=A31lDQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api"
    },
    "language": "en",
    "previewLink": "http://books.google.co.in/books?id=A31lDQAAQBAJ&printsec=frontcover&dq=developer&hl=&cd=3&source=gbs_api",
    "infoLink": "http://books.google.co.in/books?id=A31lDQAAQBAJ&dq=developer&hl=&source=gbs_api",
    "canonicalVolumeLink": "https://books.google.com/books/about/Java_Programming_for_Android_Developers.html?hl=&id=A31lDQAAQBAJ"
  }
},
};

// Известные id каталога (первые 3 книги).
const CATALOG_IDS: number[] = [1, 2, 3];

// Возвращает копию ответа для пути или undefined.
// /public/books            -> { data: { data: [книги] } }
// /public/books/:id        -> { data: книга }  (или бросает HTTP 404)
export function fallbackFor(path: string): any | undefined {
  // Каталог: /public/books?page=1&limit=3 (и без query).
  if (/^\/public\/books(\?|$)/.test(path)) {
    return { data: { data: CATALOG_IDS.map((id) => BOOKS[id]) } };
  }
  // Одна книга: /public/books/123
  const m = path.match(/^\/public\/books\/(\d+)$/);
  if (m) {
    const id = Number(m[1]);
    if (BOOKS[id]) return { data: BOOKS[id] };
    // Нет такой книги — имитируем HTTP 404.
    const e: any = new Error("HTTP 404");
    e.status = 404;
    throw e;
  }
  return undefined;
}
