export interface PhrasalVerb {
  phrasal_verb: string;
  ipa: string;
  meaning: string;
  example: string;
  audio?: string;
}

export interface AlphabetGroup {
  letter: string;
  items: PhrasalVerb[];
}

export interface PhrasalVerb {
  phrasal_verb: string;
  ipa: string;
  meaning: string;
  example: string;
  quiz_example: string;
  audio?: string;
}

export interface AlphabetGroup {
  letter: string;
  items: PhrasalVerb[];
}

export const phrasalVerbsData: AlphabetGroup[] = [
  {
    "letter": "A",
    "items": [
      {
        "phrasal_verb": "ask for",
        "ipa": "/ɑːsk fɔːr/",
        "meaning": "yêu cầu",
        "example": "He's always asking for more money.",
        "quiz_example": "He's always _______ more money."
      },
      {
        "phrasal_verb": "agree with",
        "ipa": "/əˈɡriː wɪð/",
        "meaning": "đồng ý",
        "example": "I don't agree with the way they manage the company.",
        "quiz_example": "I don't _______ the way they manage the company."
      },
      {
        "phrasal_verb": "apply for",
        "ipa": "/əˈplaɪ fɔːr/",
        "meaning": "nộp đơn",
        "example": "I've applied for a job at the local bank.",
        "quiz_example": "I've _______ a job at the local bank."
      },
      {
        "phrasal_verb": "arrive at",
        "ipa": "/əˈraɪv æt/",
        "meaning": "đến (địa điểm nhỏ)",
        "example": "We arrived at the station just as the train was leaving.",
        "quiz_example": "We _______ the station just as the train was leaving."
      },
      {
        "phrasal_verb": "arrive in",
        "ipa": "/əˈraɪv ɪn/",
        "meaning": "đến (thành phố)",
        "example": "The plane arrived in London two hours late.",
        "quiz_example": "The plane _______ London two hours late."
      },
      {
        "phrasal_verb": "ask out",
        "ipa": "/ɑːsk aʊt/",
        "meaning": "rủ đi chơi",
        "example": "He finally asked her out to dinner on Friday.",
        "quiz_example": "He finally _______ to dinner on Friday."
      },
      {
        "phrasal_verb": "add up",
        "ipa": "/æd ʌp/",
        "meaning": "cộng lại",
        "example": "The figures don't add up - there's £100 missing.",
        "quiz_example": "The figures don't _______ - there's £100 missing."
      },
      {
        "phrasal_verb": "act out",
        "ipa": "/ækt aʊt/",
        "meaning": "diễn",
        "example": "The children acted out the story of the Three Little Pigs.",
        "quiz_example": "The children _______ the story of the Three Little Pigs."
      },
      {
        "phrasal_verb": "answer back",
        "ipa": "/ˈɑːnsər bæk/",
        "meaning": "cãi lại",
        "example": "Don't answer back when your teacher is speaking to you.",
        "quiz_example": "Don't _______ when your teacher is speaking to you."
      },
      {
        "phrasal_verb": "ask around",
        "ipa": "/ɑːsk əˈraʊnd/",
        "meaning": "hỏi xung quanh",
        "example": "I'll ask around and see if anyone has seen your keys.",
        "quiz_example": "I'll _______ and see if anyone has seen your keys."
      }
    ]
  },
  {
    "letter": "B",
    "items": [
      {
        "phrasal_verb": "break down",
        "ipa": "/breɪk daʊn/",
        "meaning": "hỏng",
        "example": "The car broke down on the motorway.",
        "quiz_example": "The car _______ on the motorway."
      },
      {
        "phrasal_verb": "break up",
        "ipa": "/breɪk ʌp/",
        "meaning": "chia tay",
        "example": "They broke up after three years of dating.",
        "quiz_example": "They _______ after three years of dating."
      },
      {
        "phrasal_verb": "bring up",
        "ipa": "/brɪŋ ʌp/",
        "meaning": "đề cập",
        "example": "I didn't want to bring up the subject of money.",
        "quiz_example": "I didn't want to _______ the subject of money."
      },
      {
        "phrasal_verb": "bring back",
        "ipa": "/brɪŋ bæk/",
        "meaning": "mang về",
        "example": "The smell of the sea brought back memories of my childhood.",
        "quiz_example": "The smell of the sea _______ memories of my childhood."
      },
      {
        "phrasal_verb": "bring out",
        "ipa": "/brɪŋ aʊt/",
        "meaning": "làm nổi bật",
        "example": "This spice really brings out the flavour of the meat.",
        "quiz_example": "This spice really _______ the flavour of the meat."
      },
      {
        "phrasal_verb": "blow up",
        "ipa": "/bloʊ ʌp/",
        "meaning": "nổ",
        "example": "The building was blown up during the war.",
        "quiz_example": "The building was _______ during the war."
      },
      {
        "phrasal_verb": "back up",
        "ipa": "/bæk ʌp/",
        "meaning": "sao lưu",
        "example": "You should back up all your computer files regularly.",
        "quiz_example": "You should _______ all your computer files regularly."
      },
      {
        "phrasal_verb": "believe in",
        "ipa": "/bɪˈliːv ɪn/",
        "meaning": "tin vào",
        "example": "Do you believe in ghosts?",
        "quiz_example": "Do you _______ ghosts?"
      },
      {
        "phrasal_verb": "belong to",
        "ipa": "/bɪˈlɒŋ tuː/",
        "meaning": "thuộc về",
        "example": "This book belongs to the library.",
        "quiz_example": "This book _______ the library."
      },
      {
        "phrasal_verb": "break into",
        "ipa": "/breɪk ˈɪntuː/",
        "meaning": "đột nhập",
        "example": "Someone broke into my car and stole the radio.",
        "quiz_example": "Someone _______ my car and stole the radio."
      }
    ]
  },
  {
    "letter": "C",
    "items": [
      {
        "phrasal_verb": "come in",
        "ipa": "/kʌm ɪn/",
        "meaning": "đi vào",
        "example": "Please come in and sit down.",
        "quiz_example": "Please _______ and sit down."
      },
      {
        "phrasal_verb": "come out",
        "ipa": "/kʌm aʊt/",
        "meaning": "ra ngoài",
        "example": "When is her new book coming out?",
        "quiz_example": "When is her new book _______?"
      },
      {
        "phrasal_verb": "come back",
        "ipa": "/kʌm bæk/",
        "meaning": "quay lại",
        "example": "I'll come back and see you later.",
        "quiz_example": "I'll _______ and see you later."
      },
      {
        "phrasal_verb": "carry on",
        "ipa": "/ˈkæri ɒn/",
        "meaning": "tiếp tục",
        "example": "Carry on with your work while I'm away.",
        "quiz_example": "_______ with your work while I'm away."
      },
      {
        "phrasal_verb": "check out",
        "ipa": "/tʃek aʊt/",
        "meaning": "kiểm tra",
        "example": "We have to check out of the hotel by 11:00.",
        "quiz_example": "We have to _______ of the hotel by 11:00."
      },
      {
        "phrasal_verb": "clean up",
        "ipa": "/kliːn ʌp/",
        "meaning": "dọn dẹp",
        "example": "It's time to clean up this mess.",
        "quiz_example": "It's time to _______ this mess."
      },
      {
        "phrasal_verb": "cut down",
        "ipa": "/kʌt daʊn/",
        "meaning": "cắt giảm",
        "example": "I'm trying to cut down on the amount of sugar I eat.",
        "quiz_example": "I'm trying to _______ on the amount of sugar I eat."
      },
      {
        "phrasal_verb": "call off",
        "ipa": "/kɔːl ɒf/",
        "meaning": "hủy",
        "example": "The match was called off because of the rain.",
        "quiz_example": "The match was _______ because of the rain."
      },
      {
        "phrasal_verb": "call back",
        "ipa": "/kɔːl bæk/",
        "meaning": "gọi lại",
        "example": "I'll call you back as soon as I have more news.",
        "quiz_example": "I'll _______ as soon as I have more news."
      },
      {
        "phrasal_verb": "care for",
        "ipa": "/keər fɔːr/",
        "meaning": "chăm sóc",
        "example": "She moved back home to care for her elderly parents.",
        "quiz_example": "She moved back home to _______ her elderly parents."
      }
    ]
  },
  {
    "letter": "D",
    "items": [
      {
        "phrasal_verb": "deal with",
        "ipa": "/diːl wɪð/",
        "meaning": "giải quyết",
        "example": "She's used to dealing with difficult customers.",
        "quiz_example": "She's used to _______ difficult customers."
      },
      {
        "phrasal_verb": "drop off",
        "ipa": "/drɒp ɒf/",
        "meaning": "thả xuống",
        "example": "Can you drop me off at the station?",
        "quiz_example": "Can you _______ at the station?"
      },
      {
        "phrasal_verb": "die out",
        "ipa": "/daɪ aʊt/",
        "meaning": "tuyệt chủng",
        "example": "Dinosaurs died out millions of years ago.",
        "quiz_example": "Dinosaurs _______ millions of years ago."
      },
      {
        "phrasal_verb": "do over",
        "ipa": "/duː ˈoʊvər/",
        "meaning": "làm lại",
        "example": "I had to do the whole assignment over because I lost the file.",
        "quiz_example": "I had to _______ the whole assignment over because I lost the file."
      },
      {
        "phrasal_verb": "dress up",
        "ipa": "/dres ʌp/",
        "meaning": "ăn mặc đẹp",
        "example": "You don't need to dress up for the party - it's very casual.",
        "quiz_example": "You don't need to _______ for the party - it's very casual."
      },
      {
        "phrasal_verb": "drag on",
        "ipa": "/dræɡ ɒn/",
        "meaning": "kéo dài",
        "example": "The meeting dragged on for three hours.",
        "quiz_example": "The meeting _______ for three hours."
      },
      {
        "phrasal_verb": "drop out",
        "ipa": "/drɒp aʊt/",
        "meaning": "bỏ học",
        "example": "He dropped out of university after the first year.",
        "quiz_example": "He _______ of university after the first year."
      },
      {
        "phrasal_verb": "do without",
        "ipa": "/duː wɪˈðaʊt/",
        "meaning": "thiếu mà vẫn sống",
        "example": "We'll just have to do without a car for a while.",
        "quiz_example": "We'll just have to _______ a car for a while."
      },
      {
        "phrasal_verb": "double check",
        "ipa": "/ˈdʌbl tʃek/",
        "meaning": "kiểm tra lại",
        "example": "Double check that you've locked all the doors.",
        "quiz_example": "_______ that you've locked all the doors."
      },
      {
        "phrasal_verb": "dig up",
        "ipa": "/dɪɡ ʌp/",
        "meaning": "đào lên",
        "example": "They're digging up the road to repair a water pipe.",
        "quiz_example": "They're _______ the road to repair a water pipe."
      }
    ]
  },
  {
    "letter": "E",
    "items": [
      {
        "phrasal_verb": "eat out",
        "ipa": "/iːt aʊt/",
        "meaning": "ăn ngoài",
        "example": "We don't eat out very often because it's so expensive.",
        "quiz_example": "We don't _______ very often because it's so expensive."
      },
      {
        "phrasal_verb": "end up",
        "ipa": "/end ʌp/",
        "meaning": "kết thúc",
        "example": "We got lost and ended up in a small village.",
        "quiz_example": "We got lost and _______ in a small village."
      },
      {
        "phrasal_verb": "enter into",
        "ipa": "/ˈentər ˈɪntuː/",
        "meaning": "tham gia",
        "example": "The two companies have entered into a new agreement.",
        "quiz_example": "The two companies have _______ a new agreement."
      },
      {
        "phrasal_verb": "even out",
        "ipa": "/ˈiːvən aʊt/",
        "meaning": "làm đều",
        "example": "The score evened out in the second half of the game.",
        "quiz_example": "The score _______ in the second half of the game."
      },
      {
        "phrasal_verb": "eat up",
        "ipa": "/iːt ʌp/",
        "meaning": "ăn hết",
        "example": "Eat up your vegetables, they're good for you.",
        "quiz_example": "_______ your vegetables, they're good for you."
      },
      {
        "phrasal_verb": "ease off",
        "ipa": "/iːz ɒf/",
        "meaning": "giảm",
        "example": "The rain finally eased off after lunch.",
        "quiz_example": "The rain finally _______ after lunch."
      },
      {
        "phrasal_verb": "egg on",
        "ipa": "/eɡ ɒn/",
        "meaning": "xúi giục",
        "example": "He was egged on by his friends to jump into the pool.",
        "quiz_example": "He was _______ by his friends to jump into the pool."
      },
      {
        "phrasal_verb": "empty out",
        "ipa": "/ˈempti aʊt/",
        "meaning": "làm trống",
        "example": "Empty out your pockets before putting your trousers in the wash.",
        "quiz_example": "_______ your pockets before putting your trousers in the wash."
      },
      {
        "phrasal_verb": "edge out",
        "ipa": "/edʒ aʊt/",
        "meaning": "vượt qua",
        "example": "She edged out her rival by just two seconds.",
        "quiz_example": "She _______ her rival by just two seconds."
      },
      {
        "phrasal_verb": "enter on",
        "ipa": "/ˈentər ɒn/",
        "meaning": "bắt đầu",
        "example": "The country is entering on a new era of prosperity.",
        "quiz_example": "The country is _______ a new era of prosperity."
      }
    ]
  },
  {
    "letter": "F",
    "items": [
      {
        "phrasal_verb": "find out",
        "ipa": "/faɪnd aʊt/",
        "meaning": "tìm ra",
        "example": "I need to find out what time the train leaves.",
        "quiz_example": "I need to _______ what time the train leaves."
      },
      {
        "phrasal_verb": "fill in",
        "ipa": "/fɪl ɪn/",
        "meaning": "điền",
        "example": "Please fill in this application form.",
        "quiz_example": "Please _______ this application form."
      },
      {
        "phrasal_verb": "figure out",
        "ipa": "/ˈfɪɡjər aʊt/",
        "meaning": "hiểu ra",
        "example": "I can't figure out how to open this box.",
        "quiz_example": "I can't _______ how to open this box."
      },
      {
        "phrasal_verb": "fall down",
        "ipa": "/fɔːl daʊn/",
        "meaning": "ngã",
        "example": "The old house is starting to fall down.",
        "quiz_example": "The old house is starting to _______."
      },
      {
        "phrasal_verb": "fall off",
        "ipa": "/fɔːl ɒf/",
        "meaning": "rơi khỏi",
        "example": "The handle has fallen off the door.",
        "quiz_example": "The handle has _______ the door."
      },
      {
        "phrasal_verb": "fix up",
        "ipa": "/fɪks ʌp/",
        "meaning": "sửa chữa",
        "example": "They're fixing up the old cinema.",
        "quiz_example": "They're _______ the old cinema."
      },
      {
        "phrasal_verb": "fade away",
        "ipa": "/feɪd əˈweɪ/",
        "meaning": "mờ dần",
        "example": "The sound of the music slowly faded away.",
        "quiz_example": "The sound of the music slowly _______."
      },
      {
        "phrasal_verb": "fall apart",
        "ipa": "/fɔːl əˈpɑːrt/",
        "meaning": "vỡ ra",
        "example": "My old boots are starting to fall apart.",
        "quiz_example": "My old boots are starting to _______."
      },
      {
        "phrasal_verb": "fight back",
        "ipa": "/faɪt bæk/",
        "meaning": "chống lại",
        "example": "The soldiers fought back against the invaders.",
        "quiz_example": "The soldiers _______ against the invaders."
      },
      {
        "phrasal_verb": "focus on",
        "ipa": "/ˈfoʊkəs ɒn/",
        "meaning": "tập trung",
        "example": "The report focuses on the causes of the accident.",
        "quiz_example": "The report _______ the causes of the accident."
      }
    ]
  },
  {
    "letter": "G",
    "items": [
      {
        "phrasal_verb": "get up",
        "ipa": "/ɡet ʌp/",
        "meaning": "thức dậy",
        "example": "I usually get up at seven o'clock.",
        "quiz_example": "I usually _______ at seven o'clock."
      },
      {
        "phrasal_verb": "give up",
        "ipa": "/ɡɪv ʌp/",
        "meaning": "từ bỏ",
        "example": "I've given up trying to learn Chinese - it's too hard.",
        "quiz_example": "I've _______ trying to learn Chinese - it's too hard."
      },
      {
        "phrasal_verb": "go on",
        "ipa": "/ɡoʊ ɒn/",
        "meaning": "tiếp tục",
        "example": "Please go on - I'm listening.",
        "quiz_example": "Please _______ - I'm listening."
      },
      {
        "phrasal_verb": "go out",
        "ipa": "/ɡoʊ aʊt/",
        "meaning": "ra ngoài",
        "example": "Are you going out tonight?",
        "quiz_example": "Are you _______ tonight?"
      },
      {
        "phrasal_verb": "get back",
        "ipa": "/ɡet bæk/",
        "meaning": "trở về",
        "example": "What time did you get back last night?",
        "quiz_example": "What time did you _______ last night?"
      },
      {
        "phrasal_verb": "grow up",
        "ipa": "/ɡroʊ ʌp/",
        "meaning": "lớn lên",
        "example": "What do you want to be when you grow up?",
        "quiz_example": "What do you want to be when you _______?"
      },
      {
        "phrasal_verb": "give back",
        "ipa": "/ɡɪv bæk/",
        "meaning": "trả lại",
        "example": "Don't forget to give back the book I lent you.",
        "quiz_example": "Don't forget to _______ the book I lent you."
      },
      {
        "phrasal_verb": "go over",
        "ipa": "/ɡoʊ ˈoʊvər/",
        "meaning": "xem lại",
        "example": "Let's go over the plan one more time.",
        "quiz_example": "Let's _______ the plan one more time."
      },
      {
        "phrasal_verb": "get on",
        "ipa": "/ɡet ɒn/",
        "meaning": "lên (xe)",
        "example": "I think we should get on the bus now.",
        "quiz_example": "I think we should _______ the bus now."
      },
      {
        "phrasal_verb": "get off",
        "ipa": "/ɡet ɒf/",
        "meaning": "xuống",
        "example": "We need to get off at the next stop.",
        "quiz_example": "We need to _______ at the next stop."
      }
    ]
  },
  {
    "letter": "H",
    "items": [
      {
        "phrasal_verb": "hang out",
        "ipa": "/hæŋ aʊt/",
        "meaning": "đi chơi",
        "example": "They spend a lot of time hanging out at the mall.",
        "quiz_example": "They spend a lot of time _______ at the mall."
      },
      {
        "phrasal_verb": "help out",
        "ipa": "/help aʊt/",
        "meaning": "giúp đỡ",
        "example": "Could you help me out with these boxes?",
        "quiz_example": "Could you _______ with these boxes?"
      },
      {
        "phrasal_verb": "hold on",
        "ipa": "/hoʊld ɒn/",
        "meaning": "chờ",
        "example": "Hold on a minute, I'll just see if she's in.",
        "quiz_example": "_______ a minute, I'll just see if she's in."
      },
      {
        "phrasal_verb": "hand in",
        "ipa": "/hænd ɪn/",
        "meaning": "nộp",
        "example": "Please hand in your homework at the end of the lesson.",
        "quiz_example": "Please _______ your homework at the end of the lesson."
      },
      {
        "phrasal_verb": "hand out",
        "ipa": "/hænd aʊt/",
        "meaning": "phát",
        "example": "The teacher handed out the exam papers.",
        "quiz_example": "The teacher _______ the exam papers."
      },
      {
        "phrasal_verb": "hang up",
        "ipa": "/hæŋ ʌp/",
        "meaning": "cúp máy",
        "example": "Don't hang up yet, I haven't finished speaking.",
        "quiz_example": "Don't _______ yet, I haven't finished speaking."
      },
      {
        "phrasal_verb": "head out",
        "ipa": "/hed aʊt/",
        "meaning": "rời đi",
        "example": "We're heading out to the beach - do you want to come?",
        "quiz_example": "We're _______ to the beach - do you want to come?"
      },
      {
        "phrasal_verb": "hold back",
        "ipa": "/hoʊld bæk/",
        "meaning": "kìm lại",
        "example": "She struggled to hold back her tears.",
        "quiz_example": "She struggled to _______ her tears."
      },
      {
        "phrasal_verb": "heat up",
        "ipa": "/hiːt ʌp/",
        "meaning": "làm nóng",
        "example": "I'll heat up some soup for lunch.",
        "quiz_example": "I'll _______ some soup for lunch."
      },
      {
        "phrasal_verb": "hurry up",
        "ipa": "/ˈhʌri ʌp/",
        "meaning": "nhanh lên",
        "example": "Hurry up, or we'll miss the bus!",
        "quiz_example": "_______, or we'll miss the bus!"
      }
    ]
  },
  {
    "letter": "I",
    "items": [
      {
        "phrasal_verb": "iron out",
        "ipa": "/ˈaɪərn aʊt/",
        "meaning": "giải quyết",
        "example": "They're meeting to iron out the final details of the contract.",
        "quiz_example": "They're meeting to _______ the final details of the contract."
      },
      {
        "phrasal_verb": "invite over",
        "ipa": "/ɪnˈvaɪt ˈoʊvər/",
        "meaning": "mời đến",
        "example": "We should invite the neighbours over for a drink.",
        "quiz_example": "We should _______ for a drink."
      },
      {
        "phrasal_verb": "insist on",
        "ipa": "/ɪnˈsɪst ɒn/",
        "meaning": "khăng khăng",
        "example": "She insisted on paying for the meal.",
        "quiz_example": "She _______ paying for the meal."
      },
      {
        "phrasal_verb": "interfere with",
        "ipa": "/ˌɪntərˈfɪr wɪð/",
        "meaning": "can thiệp",
        "example": "I don't want to interfere with your plans.",
        "quiz_example": "I don't want to _______ your plans."
      },
      {
        "phrasal_verb": "invest in",
        "ipa": "/ɪnˈvest ɪn/",
        "meaning": "đầu tư",
        "example": "The government is investing in new schools.",
        "quiz_example": "The government is _______ new schools."
      },
      {
        "phrasal_verb": "identify with",
        "ipa": "/aɪˈdentɪfaɪ wɪð/",
        "meaning": "đồng cảm",
        "example": "Many readers identify with the main character in the book.",
        "quiz_example": "Many readers _______ the main character in the book."
      },
      {
        "phrasal_verb": "improve on",
        "ipa": "/ɪmˈpruːv ɒn/",
        "meaning": "cải thiện",
        "example": "He's hoping to improve on his previous performance.",
        "quiz_example": "He's hoping to _______ his previous performance."
      },
      {
        "phrasal_verb": "impact on",
        "ipa": "/ˈɪmpækt ɒn/",
        "meaning": "ảnh hưởng",
        "example": "The new law will have a major impact on small businesses.",
        "quiz_example": "The new law will have a major _______ small businesses."
      },
      {
        "phrasal_verb": "include in",
        "ipa": "/ɪnˈkluːd ɪn/",
        "meaning": "bao gồm",
        "example": "Please include my name in the list of volunteers.",
        "quiz_example": "Please _______ my name in the list of volunteers."
      },
      {
        "phrasal_verb": "inform about",
        "ipa": "/ɪnˈfɔːrm əˈbaʊt/",
        "meaning": "thông báo",
        "example": "They informed us about the changes to the schedule.",
        "quiz_example": "They _______ us about the changes to the schedule."
      }
    ]
  },
  {
    letter: "K",
    items: [
      {
        phrasal_verb: "keep on",
        ipa: "/kiːp ɒn/",
        meaning: "tiếp tục",
        example: "Keep on trying until you succeed.",
        quiz_example: "_______ trying until you succeed."
      }
    ]
  },
  {
    letter: "L",
    items: [
      {
        phrasal_verb: "look for",
        ipa: "/lʊk fɔːr/",
        meaning: "tìm kiếm",
        example: "I am looking for my keys.",
        quiz_example: "I am _______ my keys."
      },
      {
        phrasal_verb: "look after",
        ipa: "/lʊk ˈɑːftər/",
        meaning: "chăm sóc",
        example: "She looks after her younger brother.",
        quiz_example: "She _______ her younger brother."
      }
    ]
  },
  {
    letter: "P",
    items: [
      {
        phrasal_verb: "pick up",
        ipa: "/pɪk ʌp/",
        meaning: "nhặt lên, đón ai đó",
        example: "Can you pick me up after school?",
        quiz_example: "Can you _______ after school?"
      },
      {
        phrasal_verb: "put on",
        ipa: "/pʊt ɒn/",
        meaning: "mặc vào",
        example: "Put on your coat, it's cold outside.",
        quiz_example: "_______ your coat, it's cold outside."
      }
    ]
  },
  {
    letter: "R",
    items: [
      {
        phrasal_verb: "run out of",
        ipa: "/rʌn aʊt əv/",
        meaning: "hết, cạn kiệt",
        example: "We ran out of milk this morning.",
        "quiz_example": "We _______ milk this morning."
      }
    ]
  },
  {
    letter: "S",
    items: [
      {
        phrasal_verb: "set up",
        ipa: "/set ʌp/",
        meaning: "thiết lập, cài đặt",
        example: "They set up a new computer system.",
        "quiz_example": "They _______ a new computer system."
      },
      {
        phrasal_verb: "show up",
        ipa: "/ʃəʊ ʌp/",
        meaning: "xuất hiện",
        example: "He didn't show up for the meeting.",
        quiz_example: "He didn't _______ for the meeting."
      }
    ]
  },
  {
    letter: "T",
    items: [
      {
        phrasal_verb: "take off",
        ipa: "/teɪk ɒf/",
        meaning: "cất cánh, cởi ra",
        example: "The plane took off on time.",
        "quiz_example": "The plane _______ on time."
      },
      {
        phrasal_verb: "try on",
        ipa: "/traɪ ɒn/",
        meaning: "thử (quần áo)",
        example: "You should try on the shoes before buying them.",
        quiz_example: "You should _______ the shoes before buying them."
      },
      {
        phrasal_verb: "turn on",
        ipa: "/tɜːn ɒn/",
        meaning: "bật (thiết bị)",
        example: "Please turn on the lights.",
        quiz_example: "Please _______ the lights."
      }
    ]
  },
  {
    letter: "W",
    items: [
      {
        phrasal_verb: "wake up",
        ipa: "/weɪk ʌp/",
        meaning: "thức dậy",
        example: "I wake up at 7 AM every day.",
        quiz_example: "I _______ at 7 AM every day."
      },
      {
        phrasal_verb: "work out",
        ipa: "/wɜːk aʊt/",
        meaning: "tập thể dục, giải quyết",
        example: "I work out at the gym twice a week.",
        quiz_example: "I _______ at the gym twice a week."
      }
    ]
  }
];

