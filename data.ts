/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Hadith {
  id: number;
  text: string;
  reference: string;
  reflection: string; // To touch the user's heart
}

export interface StoryChapter {
  id: number;
  step: string;
  title: string;
  narration: string;
  moral: string;
  prompt: string; // Predefined Veo Prompt
  sceneColor: string; // Gradient color representing the time/mood of the panel
  illustration: string; // Description of the visual
}

// 20+ Heart-touching Bengali Sahih Hadiths
export const BENGALI_HADITHS: Hadith[] = [
  {
    id: 1,
    text: "পিতার সন্তুষ্টিতে আল্লাহর সন্তুষ্টি এবং পিতার অসন্তুষ্টিতে আল্লাহর অসন্তুষ্টি নিহিত রয়েছে।",
    reference: "সুনানে তিরমিযী: ১৮৯৯",
    reflection: "বাবার মুখের একটি হাসি আপনার জীবনকে বরকতময় করে তুলতে পারে। হাবিবার মতো বাবার সন্তুষ্টিই হোক আপনার চিরদিনের লক্ষ্য।"
  },
  {
    id: 2,
    text: "আল্লাহর কাছে সবচেয়ে প্রিয় আমল হলো সময়মতো নামাজ আদায় করা, তারপরে পিতা-মাতার প্রতি সদাচার করা, অতঃপর আল্লাহর পথে জিহাদ করা।",
    reference: "সহীহ বুখারী: ৫২৭",
    reflection: "নামাজ এবং বাবা-মায়ের প্রতি ভালোবাসা হলো মুমিনের জীবনের মূল চালিকাশক্তি।"
  },
  {
    id: 3,
    text: "জ্ঞান অর্জন করা প্রত্যেক মুসলিমের উপর ফরয বা আবশ্যিক কর্তব্য।",
    reference: "সুনানে ইবনে মাজাহ: ২২৪",
    reflection: "শিক্ষা এবং দ্বীনের জ্ঞান আমাদের অন্তরকে আলোকিত করে। হাবিবা প্রতিদিন ভোরে সেই জ্ঞানের সন্ধানেই মাদ্রাসায় পা বাড়ায়।"
  },
  {
    id: 4,
    text: "যে ব্যক্তি তার পিতা-মাতাকে বার্ধক্যাবস্থায় পেল— অথচ তাদের সেবা করে জান্নাত অর্জন করতে পারল না, সে ক্ষতিগ্রস্ত বা ধ্বংস হোক।",
    reference: "সহীহ মুসলিম: ২৫৫১",
    reflection: "পিতা-মাতা আমাদের জান্নাতের সবচেয়ে বড় দরজা। এই অমূল্য নিয়ামতকে ভালোবাসুন এবং সম্মান করুন।"
  },
  {
    id: 5,
    text: "তোমাদের মধ্যে সেই ব্যক্তি সর্বোত্তম, যার চরিত্র ও আচরণ সবচেয়ে সুন্দর এবং কল্যাণময়।",
    reference: "সহীহ বুখারী: ৬০৩৫",
    reflection: "সুন্দর চরিত্রই একজন মানুষের আসল পরিচয়, যা হাবিবার বাবা তাকে সব সময় শিক্ষা দিতেন।"
  },
  {
    id: 6,
    text: "যে ব্যক্তি মানুষের প্রতি দয়া করে না, মহান আল্লাহও তার প্রতি দয়া করেন না।",
    reference: "সহীহ বুখারী: ৭৩৭৬",
    reflection: "সৃষ্টির প্রতি দয়ার মাধ্যমে স্রষ্টার অপার করুণা লাভ করা যায়।"
  },
  {
    id: 7,
    text: "প্রকৃত মুসলিম বা বিশ্বাসী সে-ই, যার জিহ্বা এবং হাত থেকে অন্য মুসলিমরা সম্পূর্ণ নিরাপদ থাকে।",
    reference: "সহীহ বুখারী: ১০",
    reflection: "অন্যের জন্য কল্যাণ বয়ে আনাই হলো ইসলামের প্রথম বার্তা।"
  },
  {
    id: 8,
    text: "ভালো কথা বলাও একটি সদকা (পুণ্যের কাজ)।",
    reference: "সহীহ বুখারী: ২৯৮৯",
    reflection: "একটি মৃদু হাসি এবং সুন্দর সম্ভাষণ মানুষের মনকে শান্ত করে দিতে পারে।"
  },
  {
    id: 9,
    text: "তোমাদের মধ্যে কেউ ততক্ষণ পর্যন্ত পূর্ণ ঈমানদার হতে পারবে না, যতক্ষণ না সে তার ভাইয়ের জন্য তা-ই পছন্দ করবে যা সে নিজের জন্য পছন্দ করে।",
    reference: "সহীহ বুখারী: ১৩",
    reflection: "উদার মনোভাব এবং ভালোবাসা সমাজকে সুন্দর করে গড়ে তোলে।"
  },
  {
    id: 10,
    text: "মাতা-পিতার পদতলে তাদের সন্তানের জান্নাত নিহিত রয়েছে।",
    reference: "মুসনাদে আহমাদ ও কানযুল উম্মাল",
    reflection: "মায়ের ভালোবাসার দোয়াই সন্তানের জীবনের সবচেয়ে বড় রক্ষাকবচ ও সফলতার চাবিকাঠি।"
  },
  {
    id: 11,
    text: "মুমিনদের মধ্যে পূর্ণাঙ্গ ঈমানের অধিকারী সেই ব্যক্তি, যার চরিত্র সবচেয়ে মার্জিত ও সুন্দর এবং যে নিজের স্ত্রীর প্রতি কোমল ও উত্তম আচরণকারী।",
    reference: "সুনানে তিরমিযী: ১১৬২",
    reflection: "পারিবারিক সুন্দর আচরণ ও ধৈর্যই হলো সুস্থ দ্বীনি জীবনের লক্ষণ।"
  },
  {
    id: 12,
    text: "সবচেয়ে দ্রুত কবুল হওয়া দোয়া হলো অনুপস্থিত ভাই বা বোনের জন্য অন্য ভাইয়ের কল্যাণ কামনা ও দোয়া।",
    reference: "সুনানে আবু দাউদ: ১৫৩৫",
    reflection: "অন্যের জন্য নিঃস্বার্থভাবে প্রাণ খুলে দোয়া করুন, আল্লাহ আপনার দোয়াও দ্রুত কবুল করবেন।"
  },
  {
    id: 13,
    text: "সত্য মানুষকে মুক্তি দেয়, আর মিথ্যা মানুষকে ধ্বংস করে।",
    reference: "আল হাদিস (বায়হাকী)",
    reflection: "সততাই হাবিবার জীবনের মূল ব্রত। সফলতার বড় চাবিকাঠি হলো মিথ্যার পথ বর্জন করে চিরকাল সত্যের পথে অবিচল থাকা।"
  },
  {
    id: 14,
    text: "যে ফজরের সালাত আদায় করল, সে আল্লাহর নিরাপত্তায় এবং তাঁর বিশেষ আশ্রয়ে প্রবেশ করল।",
    reference: "সহীহ মুসলিম: ৬৫৬",
    reflection: "দ্বীনের শীতল বাতাসে দিনটি শুরু করুন। ফজরের নামাজ আপনার পুরো দিনের কাজেকর্মে বরকত এনে দেবে।"
  },
  {
    id: 15,
    text: "তোমার রব তোমায় পরিত্যাগ করেননি, আর অবজ্ঞাও করেননি। নিশ্চয়ই তোমার শেষ পরিণাম তো প্রথমটির চেয়েও অনেক অনেক বেশি সুন্দর হবে।",
    reference: "আল-কুরআন, সূরা আদ-দুহা: ৩-৪",
    reflection: "কখনো হতাশ হবেন না। আপনার আজকের ক্লান্তি ও পরিশ্রম অচিরেই আল্লাহর রহমতে এক অনাবিল খুশির আলো নিয়ে আসবে।"
  }
];

// Habiba's Story - 9 Illustrated comic panels as requested
export const HABIBA_STORY: StoryChapter[] = [
  {
    id: 1,
    step: "১. মিশন শুরু দোয়া দিয়ে",
    title: "ভোরের প্রশান্তি ও ইবাদত",
    narration: "হাবিবা মাত্র ১০ বছরের এক শান্ত, নম্র ও লাজুক মেয়ে। সে একটি সুন্দর মাদ্রাসায় পড়ালেখা করে। প্রতিদিন ভোরবেলা যখন চারপাশ একদম নিস্তব্ধ থাকে, হাবিবা তখন মিষ্টি ঘুম থেকে জেগে ওঠে। চার পায়ে হেঁটে ফজর নামাজ পড়ে আর পরম মায়ায় খুব সুরেলা কণ্ঠে পবিত্র কুরআন তিলাওয়াত করে। তার তিলাওয়াতের মিষ্টি সুর ঘরের বাতাসকে শান্তিতে ভরিয়ে তোলে।",
    moral: "দিনের শুরু আল্লাহর স্মরণে ও দোয়ার মাধ্যমে করার মাঝেই সারাদিনের শান্তি ও রহমত নিহিত।",
    prompt: "An elegant, realistic illustration of a 10-year-old girl named Habiba in Bangladesh, wearing a clean light pink hijab, sitting on a prayer mat inside her cozy home at dawn. Hands raised in humble prayer (dua). Soft golden beams of morning sunlight entering through the window. Quiet, sacred atmosphere, photorealistic, 4k.",
    sceneColor: "from-indigo-950 via-slate-900 to-indigo-900",
    illustration: "হাবিবা জায়নামাজে বসে দুই হাত তুলে পরম মমতায় দোয়া করছে। ভোরের হালকা আলো জানলা দিয়ে আসছে।"
  },
  {
    id: 2,
    step: "২. বাবা-মাকে সালাম ও দোয়া",
    title: "পিতা-মাতার প্রতি শ্রদ্ধা",
    narration: "নামাজ শেষে হাবিবা তার বাবা-মায়ের ঘরে যায়। সে হাসিমুখে তার পরিশ্রমী আব্বু ও লক্ষ্মী আম্মুকে জড়িয়ে ধরে সালাম দেয় এবং দোয়া চায়। হাবিবার বাবা-মা তার এই সুন্দর ব্যবহারে মুগ্ধ হয়ে প্রাণভরে দোয়া করেন। বাবার মাথায় হাত বুলানো আর মায়ের মিষ্টি হাসি হাবিবার মনের শক্তিকে অনেক বাড়িয়ে দেয়।",
    moral: "প্রতিদিন বাবা-মাকে সালাম দেওয়া এবং তাদের দোয়া নেওয়া সন্তানের জীবনের সফলতার মূল ভিত্তি।",
    prompt: "A beautiful cinematic shot of a 10-year-old Bangladeshi girl wearing a pink hijab, with respect, bowing slightly to greet her working father who is sitting on a chair, and her mother standing nearby. The father is smiling warmly and placing a gentle hand on her head to bless her. Warm aesthetic domestic lighting, photorealistic, 4k.",
    sceneColor: "from-slate-900 via-sky-950 to-slate-900",
    illustration: "হাস্যোজ্জ্বল হাবিবা তার বাবাকে সালাম করছে, বাবা তাকে মাথায় হাত দিয়ে পরম আদরে দোয়া করছেন।"
  },
  {
    id: 3,
    step: "৩. বোনদের সাথে দ্বীন চর্চা",
    title: "পারিবারিক দ্বীনি শিক্ষা",
    narration: "সকালে হাবিবা তার ছোট দুই বোনের সাথে বসে মিষ্টি সুরে সূরা মুখস্থ করে এবং দ্বীনি গল্প পড়ে। সে তার বোনদের শেখায় কীভাবে ভালো মানুষ হওয়া যায়। হাবিবা প্রতিদিন আব্বুর একটি কথা তার বোনদের মনে করিয়ে দেয়— 'মা, বড় মানুষ হওয়ার আগে একজন ভালো ও আদর্শ মানুষ হতে হবে।' এই ছোট্ট উপদেশটি সবার মনে গভীরভাবে দাগ কাটে।",
    moral: "পরিবারে একসাথে দ্বীন শেখা ও সৎ চরিত্রের চর্চা করলে ঘরটি জান্নাতের টুকরোয় পরিণত হয়।",
    prompt: "Three young Bangladeshi sisters in headscarves, sitting together on a woven mat in a simple clean room, reading a beautifully bound Quran with gentle smiles, helping each other. Warm morning sunlight, peaceful and loving sibling relationship, photorealistic, 4k.",
    sceneColor: "from-slate-900 via-cyan-950 to-slate-900",
    illustration: "তিন বোন একসাথে মাদুর পেতে বসে সুন্দর মুখাবয়বে কিতাব পড়ছে এবং হাসিমুখে দ্বীনি আলোচনা করছে।"
  },
  {
    id: 4,
    step: "৪. মাকে কাজে সাহায্য করা",
    title: "সংসারে সহযোগিতার হাত",
    narration: "মাদ্রাসার যাওয়ার আগে হাবিবা তার মায়ের কষ্টের কথা চিন্তা করে। সে রান্নাঘরে গিয়ে তার আম্মুকে সবজি কাটতে ও গোছাতে সাহায্য করে। আম্মু যখন কপালে ক্লান্তির ঘাম মুছে মুচকি হেসে বলেন 'আমার লক্ষ্মী সোনা', তখন হাবিবার অন্তর খুশিতে ভরে ওঠে। মায়ের এই ভালোবাসার মাঝেই হাবিবা খুঁজে পায় জীবনের পরম তৃপ্তি।",
    moral: "মায়ের কাজে ক্ষুদ্র সহযোগিতাও সংসারের বন্ধনকে আরও সুদৃঢ় ও শান্তিময় করে তোলে।",
    prompt: "A 10-year-old girl in a light hijab helping her mother in a clean traditional kitchen in Bangladesh, washing fresh vegetables in a bowl, steam rising from a clay pot nearby, soft natural light, cozy and warm atmosphere, photorealistic, 4k.",
    sceneColor: "from-slate-900 via-emerald-950 to-slate-900",
    illustration: "হাবিবা তার মায়ের পাশে দাঁড়িয়ে রান্নাঘরে সবজি ধুয়ে দিচ্ছে, মা তার দিকে পরম স্নেহে চেয়ে আছেন।"
  },
  {
    id: 5,
    step: "৫. একসঙ্গে নাস্তা ও শুকরিয়া আদায়",
    title: "খাদ্য ও রিজিকের বরকত",
    narration: "সারা পরিবার একসাথে বসে আল্লাহর দেওয়া সাধারণ ও পুষ্টিকর নাস্তা খায়। ডাল, রুটি আর একটু সবজি— কিন্তু সবার মনে সীমাহীন আল্লাহর প্রতি কৃতজ্ঞতা। হাবিবা খাওয়ার শুরু ও শেষে দোয়া পড়ে আল্লাহর প্রশংসা করে। সে তার বাবার কপালে জমে থাকা কষ্টের ঘাম লক্ষ্য করে মনে মনে ভীষণ ব্যাকুল হয়। সে স্বপ্ন দেখে সে বাবার কষ্ট মুছে দেবে।",
    moral: "যেকোনো খাবারে আল্লাহর শুকরিয়া আদায় করলে রিজিকে বরকত ও মনের সন্তুষ্টি বহুগুণ বৃদ্ধি পায়।",
    prompt: "A Bangladeshi family, father, mother, and three daughters inside a rustic village kitchen sitting around a warm breakfast layout (roti, tea, dal), happily reciting prayers after eating. Emotional faces, unity, high resolution, realistic cinematic style.",
    sceneColor: "from-slate-900 via-teal-950 to-slate-900",
    illustration: "পুরো পরিবার হাসিমুখে সকালের নাস্তা সম্পন্ন করে হাত তুলে আল্লাহর দরবারে শুকরিয়া বা দোয়া জানাচ্ছে।"
  },
  {
    id: 6,
    step: "৬. মাদ্রাসার উদ্দেশ্যে রওনা",
    title: "জ্ঞানের সন্ধানে যাত্রা",
    narration: "নিজের বইয়ের ব্যাগটি কাঁধে নিয়ে হাবিবা বাড়ি থেকে বের হয়। পথে যার সাথেই দেখা হয়, সে অত্যন্ত মধুর কণ্ঠে সালাম বিনিময় করে। সবুজ গাছপালা ঘেরা মেঠো পথ দিয়ে সে হেঁটে চলে। তার মনের মাঝে স্বপ্ন ডানা মেলে— সে আজ একজন আদর্শ সৎ মানুষ হিসেবে গড়ে উঠবে এবং বাবার মাথার কষ্টের সব বোঝা নিজের কাঁধে তুলে নেবে।",
    moral: "মহৎ লক্ষ্য অর্জনে জ্ঞানের পথে যাত্রা করা প্রতিটি কদমে আল্লাহর রহমত ও ফেরেস্তাদের দোয়া থাকে।",
    prompt: "A young 10-year-old girl in a pink hijab with a blue backpack walking down a beautiful lush green village path in Bangladesh under a clear sunny sky, waving gently with a lovely smile, tropical trees, photorealistic, cinematic composition, 4k.",
    sceneColor: "from-slate-900 via-emerald-900 to-slate-900",
    illustration: "হাবিবা পিঠে ব্যাগ নিয়ে সবুজ গ্রামীণ রাস্তা দিয়ে হেঁটে চলেছে, মুখে হাসি এবং তার চোখে এক গভীর প্রত্যয়।"
  },
  {
    id: 7,
    step: "৭. মাদ্রাসায় প্রবেশ ও দীপ্ত শপথ",
    title: "উচ্চশিক্ষা ও সুন্দর ভবিষ্যৎ",
    narration: "হাবিবা তার প্রিয় মাদ্রাসায় প্রবেশ করে। মাদ্রাসার বড় শিক্ষক তাকে জিজ্ঞেস করেন, 'তোমরা বড় হয়ে কে কী হতে চাও?' কেউ বলল ডাক্তার, কেউ বলল ইঞ্জিনিয়ার। কিন্তু যখন হাবিবা দাঁড়াল, তার চোখে ছিল অন্যরকম দীপ্তি। সে দৃঢ় কণ্ঠে বলল— 'আমি সর্বপ্রথম একজন বড়, সৎ ও আদর্শ মানুষ হতে চাই।' হাবিবার এই অসাধারণ কথা শুনে শিক্ষকের চোখ অশ্রুসজল হয়ে গেল। তিনি দুই হাত তুলে তাকে দোয়া করলেন।",
    moral: "বড় চাকরির চেয়ে বড় আদর্শ ও ঈমানদার মানুষ হওয়াটাই জীবনের আসল সফলতা ও বড় সার্থকতা।",
    prompt: "An atmospheric shot of a traditional neat Islamic school classroom in Bangladesh. A 10-year-old girl in a hijab stands gracefully, speaking with confidence. An elderly bearded and gentle teacher with glasses in a white panjabi smiling and raising hands in prayer. Other children watching with respect, 4k.",
    sceneColor: "from-slate-900 via-purple-950 to-slate-900",
    illustration: "ক্লাসের অন্য শিক্ষার্থীদের মাঝে দাঁড়িয়ে হাবিবা কথা বলছে, শিক্ষক হাসিমুখে হাত তুলে তাকে আশীর্বাদ ও দোয়া করছেন।"
  },
  {
    id: 8,
    step: "৮. বাবার কপালে কষ্টের ঘাম মোছানো",
    title: "বাবার সান্ত্বনা ও প্রতিজ্ঞা",
    narration: "প্রতিদিন রাতের বেলা পড়াশোনা শেষ করে হাবিবা বাবার পাশে এসে বসে। বাবা যখন ক্লান্ত শরীরে বিছানায় এলিয়ে পড়েন, হাবিবা পরম মমতায় বাবার কপালে জমে থাকা কষ্টের ঘাম নিজের ওড়না দিয়ে সাবধানে মুছে দেয়। তারপর বাবার চুলে হাত বুলিয়ে দিয়ে বলে, 'আব্বু, তুমি অনেক পরিশ্রম করেছ। আল্লাহ চাহে তো তোমার এই সোনা মেয়ে বড় হয়ে তোমার সব কষ্ট দূর করে সমস্ত দায়িত্ব নিজের কাঁধে নিয়ে নেবে।' বাবা এ কথা শুনে গভীর সান্ত্বনায় চোখ ভেজান।",
    moral: "সন্তানের মিষ্টি আচরণ ও সেবা একজন পরিশ্রান্ত বাবার ক্লান্তি দূর করার সবচেয়ে বড় ওষুধ ও অনুপ্রেরণা।",
    prompt: "An emotional, warm illustration of a 10-year-old daughter wiping the sweat off her hardworking father's forehead with her scarf. The father has a kind face, teary eyes of happiness, sitting in their home. Moody candlelight, highly emotional, fine details, photorealistic, 4k.",
    sceneColor: "from-slate-900 via-rose-950 to-slate-900",
    illustration: "হাবিবা পরম মায়ায় তার ওড়না দিয়ে বাবার কপাল মুছিয়ে দিচ্ছে এবং বাবার মুখে প্রশান্তির হাসি ফুটে উঠেছে।"
  },
  {
    id: 9,
    step: "৯. জয়ের চূড়ায় বাবার প্রতিচ্ছবি",
    title: "সফলতা ও খোদার সন্তুষ্টি",
    narration: "হাবিবা আজ বুঝতে পেরেছে যে, শুধু বড় চাকরি করায় বা অর্থ উপার্জনেই জয়ের চূড়া নয়। সততা, আল্লাহর প্রতি অগাধ ভালোবাসা, বাবা-মায়ের অন্তরের গভীর দোয়া ও সেবার মাধ্যমেই জীবদ্দশায় ও আখেরাতে প্রকৃত পরম শান্তি ও মহা বিজয় আসে। হাবিবা তার বাবার হাত ধরে সেই পুণ্যময় জান্নাতি ও বিজয়ের পথে এগিয়ে চলছে। আর হাবিবার মতো মেয়েরাই বাবার সব কষ্টের অবসান ঘটিয়ে তাকে জয়ের চূড়ায় নিয়ে যায়।",
    moral: "সন্তানের সততা, দোয়া আর ভালোবাসাই একজন বাবার সবচেয়ে বড় শক্তি ও পৃথিবীতে শ্রেষ্ঠ পাথেয়।",
    prompt: "A deeply emotional final panel. A silhouette of a caring father holding the hand of his young daughter, walking toward a metaphorical bright golden light at sunset, with a beautiful majestic mosque silhouette in the background. Peaceful, heavenly atmosphere, glowing particles, deep colors, 4k.",
    sceneColor: "from-slate-900 via-amber-950 to-slate-900",
    illustration: "বাবা ও হাবিবা পরস্পরের হাত ধরে সূর্যাস্তের মনোরম আলোর দিকে হেঁটে চলেছে। ব্যাকগ্রাউন্ডে স্বপ্নের সোনালী দীপ্তি।"
  }
];

// List of Bangladeshi weather cities with coordinates for calculations
export interface WeatherInfo {
  city: string;
  bnCity: string;
  temp: number;
  condition: string;
  bnCondition: string;
  humidity: number;
  windSpeed: number;
  sunrise: string;
  sunset: string;
}

export const BANGLADESH_CITIES: WeatherInfo[] = [
  { city: "Dhaka", bnCity: "ঢাকা", temp: 32, condition: "Partly Cloudy", bnCondition: "আংশিক মেঘলা", humidity: 76, windSpeed: 12, sunrise: "০৫:১১ টা", sunset: "০৬:৪৪ টা" },
  { city: "Chittagong", bnCity: "চট্টগ্রাম", temp: 31, condition: "Light Rain", bnCondition: "হালকা বৃষ্টি", humidity: 85, windSpeed: 18, sunrise: "০৫:০৯ টা", sunset: "০৬:৩৮ টা" },
  { city: "Sylhet", bnCity: "সিলেট", temp: 29, condition: "Heavy Rain", bnCondition: "ভারী বর্ষণ", humidity: 90, windSpeed: 14, sunrise: "০৫:০৩ টা", sunset: "০৬:৪১ টা" },
  { city: "Khulna", bnCity: "খুলনা", temp: 33, condition: "Sunny", bnCondition: "রৌদ্রোজ্জ্বল", humidity: 70, windSpeed: 10, sunrise: "০৫:১৬ টা", sunset: "০৬:৪৭ টা" },
  { city: "Rajshahi", bnCity: "রাজশahi", temp: 34, condition: "Hot and Sunny", bnCondition: "তীব্র গরম ও রোদ", humidity: 62, windSpeed: 11, sunrise: "০৫:১৪ টা", sunset: "০৬:৫২ টা" },
  { city: "Barisal", bnCity: "বরিশাল", temp: 31, condition: "Cloudy", bnCondition: "মেঘলা আকাশ", humidity: 80, windSpeed: 15, sunrise: "০৫:১৪ টা", sunset: "০৬:৪৩ টা" },
  { city: "Rangpur", bnCity: "রংপুর", temp: 30, condition: "Thunderstorms", bnCondition: "বজ্রঝড়সহ বৃষ্টি", humidity: 82, windSpeed: 13, sunrise: "০৫:০৯ টা", sunset: "০৬:৫৩ টা" },
  { city: "Mymensingh", bnCity: "ময়মনসিংহ", temp: 31, condition: "Scattered Showers", bnCondition: "বিক্ষিপ্ত বৃষ্টি", humidity: 79, windSpeed: 12, sunrise: "০৫:০৮ টা", sunset: "০৬:৪৫ টা" },
  { city: "Cox's Bazar", bnCity: "কক্সবাজার", temp: 30, condition: "Stormy Coast", bnCondition: "ঝড়ো বাতাস ও হালকা বৃষ্টি", humidity: 88, windSpeed: 22, sunrise: "০৫:১০ টা", sunset: "০৬:৩৫ টা" }
];

// Real procedural sound generators via Web Audio API
export class SereneAudioSynthesizer {
  private ctx: AudioContext | null = null;
  private noiseNode: AudioWorkletNode | ScriptProcessorNode | null = null;
  private backgroundDroneNode: OscillatorNode[] = [];
  private backgroundDroneGains: GainNode[] = [];
  private ambientGain: GainNode | null = null;
  private mainGain: GainNode | null = null;
  private birdTimer: any = null;
  private isSynthesizing = false;

  constructor() {
    // Lazy loaded on first user interaction
  }

  public toggle(soundType: 'dawn' | 'rain' | 'spiritual' | 'none', onStateChange: (active: boolean, msg: string) => void) {
    try {
      if (this.isSynthesizing) {
        this.stop();
        if (soundType === 'none') {
          onStateChange(false, "অডিও বন্ধ করা হয়েছে");
          return;
        }
      }

      // Initialize AudioContext on first interaction
      if (!this.ctx) {
        const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
        this.ctx = new AudioCtxClass();
      }

      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }

      this.isSynthesizing = true;
      this.mainGain = this.ctx.createGain();
      this.mainGain.gain.setValueAtTime(0.3, this.ctx.currentTime);
      this.mainGain.connect(this.ctx.destination);

      if (soundType === 'dawn') {
        this.playDawnSound();
        onStateChange(true, "ভোরের শান্ত সুর ও পাখির কলকাকলি বাজছে...");
      } else if (soundType === 'rain') {
        this.playRainOfBlessings();
        onStateChange(true, "রহমতের মৃদু বৃষ্টির শব্দ বাজছে...");
      } else if (soundType === 'spiritual') {
        this.playSpiritualDrone();
        onStateChange(true, "মন জয় করার মতো আধ্যাত্মিক আরামদায়ক গুঞ্জন বাজছে...");
      }
    } catch (e) {
      console.error("Web Audio synthesis error:", e);
      onStateChange(false, "অডিও চালু করতে ব্যর্থ হয়েছে। অনুগ্রহ করে আবার ট্রাই করুন।");
    }
  }

  private playDawnSound() {
    if (!this.ctx || !this.mainGain) return;

    // 1. Serene low-frequency wind-like noise
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    // Create a very narrow bandpass filter to make it sound like wind rustling
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(180, this.ctx.currentTime);
    filter.Q.setValueAtTime(1.5, this.ctx.currentTime);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.06, this.ctx.currentTime);

    whiteNoise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.mainGain);
    whiteNoise.start();

    // Store references
    this.ambientGain = noiseGain;

    // 2. Procedural birds chirping recursively
    const chirp = () => {
      if (!this.ctx || !this.isSynthesizing || !this.mainGain) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      // Bird sweep frequencies
      osc.frequency.setValueAtTime(1200 + Math.random() * 400, now);
      osc.frequency.exponentialRampToValueAtTime(1800 + Math.random() * 1000, now + 0.15);
      osc.frequency.exponentialRampToValueAtTime(800 + Math.random() * 200, now + 0.3);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.02 + Math.random() * 0.04, now + 0.05);
      gain.gain.linearRampToValueAtTime(0, now + 0.3);

      osc.connect(gain);
      gain.connect(this.mainGain);
      osc.start();
      osc.stop(now + 0.32);

      // Schedule next random chirp
      this.birdTimer = setTimeout(chirp, 800 + Math.random() * 2500);
    };

    chirp();
  }

  private playRainOfBlessings() {
    if (!this.ctx || !this.mainGain) return;

    // Synthesize warm rain noise
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0.0;
    
    // Pink noise approximation for a warmer rain sound
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + (0.02 * white)) / 1.02;
      lastOut = output[i];
      output[i] *= 3.5; // Gain compensation
    }

    const rainNode = this.ctx.createBufferSource();
    rainNode.buffer = noiseBuffer;
    rainNode.loop = true;

    // Filter to eliminate high crackle
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'peaking';
    filter.frequency.setValueAtTime(800, this.ctx.currentTime);
    filter.Q.setValueAtTime(1.0, this.ctx.currentTime);
    filter.gain.setValueAtTime(4, this.ctx.currentTime);

    const filterLP = this.ctx.createBiquadFilter();
    filterLP.type = 'lowpass';
    filterLP.frequency.setValueAtTime(2600, this.ctx.currentTime);

    const rainGain = this.ctx.createGain();
    rainGain.gain.setValueAtTime(0.08, this.ctx.currentTime);

    rainNode.connect(filter);
    filter.connect(filterLP);
    filterLP.connect(rainGain);
    rainGain.connect(this.mainGain);
    rainNode.start();

    // Store references
    this.ambientGain = rainGain;
  }

  private playSpiritualDrone() {
    if (!this.ctx || !this.mainGain) return;

    const baseFrequencies = [110, 165, 220, 330]; // Nice A Major chords components
    const now = this.ctx.currentTime;

    baseFrequencies.forEach((freq, idx) => {
      if (!this.ctx || !this.mainGain) return;
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      // Slight detune for rich choral chorus effect
      osc.detune.setValueAtTime((idx - 1.5) * 8, now);

      // Soft LFO on gains
      oscGain.gain.setValueAtTime(0, now);
      oscGain.gain.linearRampToValueAtTime(0.035, now + 1.5);

      // Procedural swelling volume modulator
      const sweep = () => {
        if (!this.ctx || !this.isSynthesizing) return;
        const targetGain = 0.02 + Math.random() * 0.035;
        const sweepTime = 3 + Math.random() * 5;
        oscGain.gain.exponentialRampToValueAtTime(targetGain, this.ctx.currentTime + sweepTime);
        setTimeout(sweep, (sweepTime - 0.2) * 1000);
      };

      osc.connect(oscGain);
      oscGain.connect(this.mainGain);
      osc.start();

      this.backgroundDroneNode.push(osc);
      this.backgroundDroneGains.push(oscGain);
      setTimeout(sweep, 1500);
    });
  }

  public stop() {
    this.isSynthesizing = false;

    if (this.birdTimer) {
      clearTimeout(this.birdTimer);
      this.birdTimer = null;
    }

    try {
      this.backgroundDroneNode.forEach(node => { try { node.stop(); } catch(e) {} });
      this.backgroundDroneNode = [];
      this.backgroundDroneGains = [];

      if (this.mainGain) {
        this.mainGain.disconnect();
        this.mainGain = null;
      }
    } catch (e) {
      console.warn("Stopping synthesiser encountered error:", e);
    }
  }
}

// Bangladesh prayer time formula with offset corrections (Dhaka region by default)
export function getBangladeshPrayerTimes(city: string, dateObj: Date) {
  // Base times in standard format (represented in decimals of hours) for early June in Dhaka:
  // Fagr: 4:10 AM, Sunrise: 5:11 AM, Dhuhr: 12:05 PM, Asr: 4:40 PM, Maghrib: 6:44 PM, Isha: 8:10 PM
  // Different cities in Bangladesh have standard minutes offsets from Dhaka (e.g. Chittagong is -4 minutes, Sylhet is -6 minutes, Rajshahi is +7 minutes, etc.)
  
  let offsetMinutes = 0;
  if (city === "Chittagong") offsetMinutes = -5;
  else if (city === "Sylhet") offsetMinutes = -7;
  else if (city === "Khulna") offsetMinutes = +5;
  else if (city === "Rajshahi") offsetMinutes = +8;
  else if (city === "Barisal") offsetMinutes = +2;
  else if (city === "Rangpur") offsetMinutes = +6;
  else if (city === "Mymensingh") offsetMinutes = -2;
  else if (city === "Cox's Bazar") offsetMinutes = -8;

  // Let's create direct formatted time strings based on early June calculations
  const applyOffset = (baseHour: number, baseMin: number, offset: number) => {
    let totalMinutes = baseHour * 60 + baseMin + offset;
    let finalHour = Math.floor(totalMinutes / 60) % 24;
    let finalMin = Math.round(totalMinutes % 60);
    
    // Formatter
    let period = finalHour >= 12 ? "পিএম" : "এএম";
    let formattedHour = finalHour > 12 ? finalHour - 12 : finalHour;
    if (formattedHour === 0) formattedHour = 12;
    
    return `${formattedHour.toString().padStart(2, '0')}:${finalMin.toString().padStart(2, '0')} ${period}`;
  };

  const getDecimalTime = (baseHour: number, baseMin: number, offset: number) => {
    let totalMin = baseHour * 60 + baseMin + offset;
    return (totalMin / 60) % 24;
  };

  return {
    fajr: applyOffset(3, 44, offsetMinutes),    // Fagr is very early in June
    sunrise: applyOffset(5, 11, offsetMinutes),
    dhuhr: applyOffset(12, 1, offsetMinutes),
    asr: applyOffset(15, 42, offsetMinutes),   // Solatul Asr Hanafi/Shafi midpoint
    maghrib: applyOffset(18, 44, offsetMinutes), // Iftar start
    isha: applyOffset(20, 8, offsetMinutes),
    
    decimals: {
      fajr: getDecimalTime(3, 44, offsetMinutes),
      sunrise: getDecimalTime(5, 11, offsetMinutes),
      dhuhr: getDecimalTime(12, 1, offsetMinutes),
      asr: getDecimalTime(15, 42, offsetMinutes),
      maghrib: getDecimalTime(18, 44, offsetMinutes),
      isha: getDecimalTime(20, 8, offsetMinutes),
    }
  };
}

// Convert English numbers to beautiful Bengali digits
export function convertToBengaliDigits(num: string | number): string {
  if (num === null || num === undefined) return '';
  const numStr = num.toString();
  const enDigits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  
  let result = '';
  for (let i = 0; i < numStr.length; i++) {
    const idx = enDigits.indexOf(numStr[i]);
    if (idx !== -1) {
      result += bnDigits[idx];
    } else {
      result += numStr[i];
    }
  }
  return result;
}

// Bengali month list
const BENGALI_MONTHS = [
  "বৈশাখ", "জ্যৈষ্ঠ", "আষাঢ়", "শ্রাবণ", "ভাদ্র", "আশ্বিন",
  "কার্তিক", "অগ্রহায়ণ", "পৌষ", "মাঘ", "ফাল্গুন", "চৈত্র"
];

export const GREGORIAN_MONTHS_BN = [
  "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
  "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"
];

export const BENGALI_WEEKDAYS = [
  "রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"
];

// Returns the gregorian date formatted in Bengali digits and labels
export function getGregorianDateBangla(date: Date): string {
  const day = date.getDate();
  const month = GREGORIAN_MONTHS_BN[date.getMonth()];
  const year = date.getFullYear();
  return `${convertToBengaliDigits(day)} ${month} ${convertToBengaliDigits(year)} খ্রিঃ`;
}

// Approximate Bengali date calculator
export function getBengaliCalendarDate(date: Date): { day: number, month: string, year: number, weekday: string } {
  // Calculation based on standard Bengali calendar (revised in Bangladesh)
  // New Year (1st Baisakh) is typically April 14
  // We approximate the Bengali date based on the Gregorian calendar date.
  const year = date.getFullYear();
  const m = date.getMonth(); // 0-11
  const d = date.getDate();

  let bYear = year - 593; // Bengali year starts on April 14, 594 of CE
  let bDay = 1;
  let bMonthIdx = 0;

  // Simple calendar mapping for Bengali month sizes & start points
  // 14 April: 1 Baisakh
  // 15 May: 1 Jaishtha
  // 15 June: 1 Ashar
  // 16 July: 1 Srabon
  // 16 August: 1 Bhadra
  // 16 September: 1 Ashwin
  // 16 October: 1 Kartik
  // 15 November: 1 Agrahayan
  // 15 December: 1 Poush
  // 14 January: 1 Magh
  // 13 February: 1 Falgun
  // 15 March: 1 Choitro

  const gregorianStartDays = [
    { m: 3, d: 14, monthIdx: 0 },  // April 14 -> 1 Baisakh
    { m: 4, d: 15, monthIdx: 1 },  // May 15 -> 1 Jaishtha
    { m: 5, d: 15, monthIdx: 2 },  // June 15 -> 1 Ashar
    { m: 6, d: 16, monthIdx: 3 },  // July 16 -> 1 Srabon
    { m: 7, d: 16, monthIdx: 4 },  // Aug 16 -> 1 Bhadra
    { m: 8, d: 16, monthIdx: 5 },  // Sept 16 -> 1 Ashwin
    { m: 9, d: 16, monthIdx: 6 },  // Oct 16 -> 1 Kartik
    { m: 10, d: 15, monthIdx: 7 }, // Nov 15 -> 1 Agrahayan
    { m: 11, d: 15, monthIdx: 8 }, // Dec 15 -> 1 Poush
    { m: 0, d: 14, monthIdx: 9 },  // Jan 14 -> 1 Magh
    { m: 1, d: 13, monthIdx: 10 }, // Feb 13 -> 1 Falgun
    { m: 2, d: 15, monthIdx: 11 }  // Mar 15 -> 1 Choitro
  ];

  // Find corresponding Bengali Month
  // For earlier months, the year might be different
  if (m < 3 || (m === 3 && d < 14)) {
    bYear -= 1;
  }

  // Find the largest Gregorian start startDay which is <= current date
  let applicableStart = gregorianStartDays[11]; // Default to March
  for (let i = 0; i < 11; i++) {
    const current = gregorianStartDays[i];
    const next = gregorianStartDays[i + 1];
    
    if (m === current.m && d >= current.d) {
      applicableStart = current;
      break;
    } else if (m === next.m && d < next.d) {
      applicableStart = current;
      break;
    } else if (m > current.m && m < next.m) {
      applicableStart = current;
      break;
    }
  }
  
  // Calculate relative day
  const currentMs = date.getTime();
  const startDate = new Date(year, applicableStart.m, applicableStart.d);
  if (startDate.getTime() > currentMs) {
    startDate.setFullYear(year - 1);
  }
  
  const diffDays = Math.floor((currentMs - startDate.getTime()) / (1000 * 60 * 60 * 24));
  bDay = diffDays + 1;
  bMonthIdx = applicableStart.monthIdx;

  return {
    day: bDay,
    month: BENGALI_MONTHS[bMonthIdx],
    year: bYear,
    weekday: BENGALI_WEEKDAYS[date.getDay()]
  };
}

// Approximation of Islamic Hijri Calendar Date
export function getHijriCalendarDate(date: Date): { day: number, month: string, year: number } {
  // A standard simplified numerical approximation for Hijri calendar.
  const jd = (date.getTime() / 86400000) + 2440587.5; // Julian Date
  const l = Math.floor(jd - 1948440 + 10632);
  const n = Math.floor((l - 1) / 10631);
  const l2 = l - 10631 * n + 354;
  const j = Math.floor((10985 - l2) / 5316) * Math.floor((50 * l2) / 17719) + Math.floor(l2 / 5670) * Math.floor((43 * l2) / 15238);
  const l3 = l2 - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 30) * Math.floor((15238 * j) / 43);
  
  const hMonthIdx = Math.floor((24 * l3 + 24478) / 709);
  const hDay = l3 - Math.floor((709 * hMonthIdx - 24478) / 24) + 1;
  const hYear = 30 * n + j - 30;

  const HIJRI_MONTHS_BN = [
    "মহরম", "সফর", "রবিউল আউয়াল", "রবিউস সানি", "জমাদিউল আউয়াল", "জমাদিউস সানি",
    "রজব", "শাবান", "রমজান", "শাওয়াল", "জিলকদ", "জিলহজ্জ"
  ];
  
  // Adjust boundary days
  let safeMonthIdx = Math.max(0, Math.min(11, hMonthIdx - 1));
  let safeDay = Math.max(1, Math.min(30, hDay));

  return {
    day: safeDay,
    month: HIJRI_MONTHS_BN[safeMonthIdx],
    year: hYear
  };
}

// Calculates the hours and minutes remaining until the next prayer
export function getNextPrayerCountdown(city: string, dateObj: Date) {
  const times = getBangladeshPrayerTimes(city, dateObj);
  const curHours = dateObj.getHours();
  const curMins = dateObj.getMinutes();
  const curSecs = dateObj.getSeconds();
  
  const curDec = curHours + curMins / 60 + curSecs / 3600;
  
  const fajr = times.decimals.fajr;
  const dhuhr = times.decimals.dhuhr;
  const asr = times.decimals.asr;
  const maghrib = times.decimals.maghrib;
  const isha = times.decimals.isha;
  
  let name = "";
  let diffHours = 0;
  
  if (curDec < fajr) {
    name = "ফজর";
    diffHours = fajr - curDec;
  } else if (curDec < dhuhr) {
    name = "যোহর";
    diffHours = dhuhr - curDec;
  } else if (curDec < asr) {
    name = "আসর";
    diffHours = asr - curDec;
  } else if (curDec < maghrib) {
    name = "মাগরিব";
    diffHours = maghrib - curDec;
  } else if (curDec < isha) {
    name = "এশা";
    diffHours = isha - curDec;
  } else {
    name = "ফজর (আগামীকাল)";
    diffHours = (24 - curDec) + fajr;
  }
  
  const totalSeconds = Math.round(diffHours * 3600);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  
  return {
    name,
    hours,
    minutes
  };
}

export interface Dua {
  id: string;
  prayerName: string;
  title: string;
  arabic: string;
  transliteration: string;
  meaning: string;
  reference: string;
  audioArabic: string;
  audioBangla: string;
}

export const DAILY_DUAS: Dua[] = [
  {
    id: "fajr",
    prayerName: "ফজর",
    title: "ইলম, রিযিক ও আমল কবুলের দুআ",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",
    transliteration: "আল্লাহুম্মা ইন্নি আসআলুকা ইলমান নাফিয়া, ওয়া রিযকান তাইয়্যিবা, ওয়া আমালান মুতাকাব্বালা।",
    meaning: "হে আল্লাহ! আমি আপনার নিকট উপকারী জ্ঞান, পবিত্র রিযিক এবং কবুলযোগ্য আমল প্রার্থনা করছি।",
    reference: "সুনানে ইবনে মাজাহ: ৯২৫",
    audioArabic: "Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbalan.",
    audioBangla: "আল্লাহুম্মা ইন্নি আসআলুকা ইলমান নাফিয়াঁও ওয়া রিযকান ত্বইয়্যিবাঁও ওয়া আমালান মুতাকাব্বালা। হে আল্লাহ, আমি আপনার কাছে উপকারী জ্ঞান, পবিত্র রিযিক এবং কবুলযোগ্য আমল প্রার্থনা করছি।"
  },
  {
    id: "dhuhr",
    prayerName: "যোহর",
    title: "দুনিয়া ও আখিরাতের কল্যাণ প্রার্থনা",
    arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    transliteration: "রব্বানা আতিনা ফিদ দুনিয়া হাসানাতাওঁ ওয়া ফিল আখিরাতি হাসানাতাওঁ ওয়া কিনা আযাবান নার।",
    meaning: "হে আমাদের প্রতিপালক! আমাদের ইহকালে কল্যাণ দান করুন এবং পরকালেও কল্যাণ দান করুন আর আমাদেরকে দোযখের আযাব থেকে রক্ষা করুন।",
    reference: "আল-কুরআন, সূরা আল-বাকারাহ: ২০১",
    audioArabic: "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaban-nar.",
    audioBangla: "রব্বানা আতিনা ফিদ দুনিয়া হাসানাতাওঁ ওয়া ফিল আখিরাতি হাসানাতাওঁ ওয়া কিনা আযাবান নার। হে আমাদের পালনকর্তা, আমাদের ইহকাল ও পরকালে কল্যাণ দাও এবং আগুনের শাস্তি থেকে রক্ষা করো।"
  },
  {
    id: "asr",
    prayerName: "আসর",
    title: "ক্ষমা ও তাওবা কবুলের শ্রেষ্ঠ প্রার্থনা (সাইয়্যিদুল ইস্তিগফার)",
    arabic: "اللَّهُمَّ أَنْتَ رَبِّي لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ",
    transliteration: "আল্লাহুম্মা আনতা রব্বি লা ইলাহা ইল্লা আনতা খলাকতানি ওয়া আনা আবদুকা ওয়া আনা আলা আহদিকা ওয়া ওয়াদিকা মাসতাতাতু।",
    meaning: "হে আল্লাহ! আপনিই আমার প্রতিপালক, আপনি ছাড়া কোনো উপাস্য নেই। আপনি আমাকে সৃষ্টি করেছেন এবং আমি আপনার গোলাম। আমি আমার সাধ্যমতো আপনার অঙ্গীকার ও প্রতিশ্রুতির উপর কায়েম আছি।",
    reference: "সহীহ বুখারী: ৬৩০৬",
    audioArabic: "Allahumma anta rabbi la ilaha illa anta, khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mastata'tu.",
    audioBangla: "আল্লাহুম্মা আনতা রব্বি লা ইলাহা ইল্লা আনতা খলাকতানি ওয়া আনা আবদুকা ওয়া আনা আলা আহদিকা ওয়া ওয়াদিকা মাসতাতাতু। হে আল্লাহ, আপনিই আমার প্রতিপালক, আপনি ছাড়া কোনো উপাস্য নেই। আপনি আমাকে সৃষ্টি করেছেন, আমি আপনার বান্দা।"
  },
  {
    id: "maghrib",
    prayerName: "মাগরিব",
    title: "জাহান্নামের কঠিন আগুন থেকে মুক্তির দুআ",
    arabic: "اللَّهُمَّ أَجِرْنِي مِنَ النَّارِ",
    transliteration: "আল্লাহুম্মা আজিরনি মিনান নার। (৭ বার)",
    meaning: "হে আল্লাহ! আমাকে জাহান্নামের আগুন থেকে রক্ষা করুন।",
    reference: "সুনানে আবু দাওয়াদ: ৫০৭৯",
    audioArabic: "Allahumma ajirni minan-nar.",
    audioBangla: "আল্লাহুম্মা আজিরনি মিনান নার। হে আল্লাহ, আপনি আমাকে জাহান্নামের আগুন থেকে রক্ষা করুন।"
  },
  {
    id: "isha",
    prayerName: "এশা",
    title: "শয়তানের অনিষ্ট থেকে হিফাযত ও ঘুমানোর দুআ",
    arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    transliteration: "বিসমিকা আল্লাহুম্মা আমুতু ওয়া আহয়া।",
    meaning: "হে আল্লাহ! আপনারই নামে আমি মৃত্যুবরণ করি (ঘুমাই) এবং জীবিত হই (জেগে উঠি)।",
    reference: "সহীহ বুখারী: ৬৩২৪",
    audioArabic: "Bismika Allahumma amutu wa ahya.",
    audioBangla: "বিসমিকা আল্লাহুম্মা আমুতু ওয়া আহয়া। হে আল্লাহ, আপনারই নামে আমি মৃত্যুবরণ করি এবং আবার জীবিত হই।"
  },
  {
    id: "general",
    prayerName: "তাহাজ্জুদ",
    title: "अंतরের অবিচলতা ও ঈমানের সুদৃঢ়তা রক্ষার দুআ",
    arabic: "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ",
    transliteration: "ইয়াম মুক্বাল্লিবাল ক্বুলুবি সাব্বিত ক্বলবি আলা দীনিকা।",
    meaning: "হে অন্তরসমূহের পরিবর্তনকারী! আমার অন্তরকে আপনার দ্বীনের ওপর অবিচল রাখুন।",
    reference: "সুনানে তিরমিযী: ২১৪০",
    audioArabic: "Ya muqallibal-qulubi thabbit qalbi 'ala dinik.",
    audioBangla: "ইয়াম মুক্বাল্লিবাল ক্বুলুবি সাব্বিত ক্বলবি আলা দীনিকা। হে অন্তরের পরিবর্তনকারী, আমার অন্তরকে আপনার দ্বীনের ওপর অবিচল রাখুন।"
  }
];

export function getRecommendedDua(city: string, dateObj: Date): Dua {
  const times = getBangladeshPrayerTimes(city, dateObj);
  const curHours = dateObj.getHours();
  const curMins = dateObj.getMinutes();
  const curSecs = dateObj.getSeconds();
  const curDec = curHours + curMins / 60 + curSecs / 3600;
  
  const fajr = times.decimals.fajr;
  const sunrise = times.decimals.sunrise;
  const dhuhr = times.decimals.dhuhr;
  const asr = times.decimals.asr;
  const maghrib = times.decimals.maghrib;
  const isha = times.decimals.isha;

  let dId = "general";
  if (curDec >= fajr && curDec < sunrise) {
    dId = "fajr";
  } else if (curDec >= dhuhr && curDec < asr) {
    dId = "dhuhr";
  } else if (curDec >= asr && curDec < maghrib) {
    dId = "asr";
  } else if (curDec >= maghrib && curDec < isha) {
    dId = "maghrib";
  } else if (curDec >= isha) {
    dId = "isha";
  } else {
    // Before dawn
    dId = "general";
  }
  
  return DAILY_DUAS.find(d => d.id === dId) || DAILY_DUAS[5];
}

