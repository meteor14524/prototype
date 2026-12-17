const isotopes = [
  { file: "actinium.html", title: "Актини", symbol: "Ac-227", halfLife: "ойролцоогоор 21.8 жил", decay: "Бета ба альфа задралын цуваа", info: "Ac-227 нь актинидын цуваанд ордог, байгальд ураны задралын маш бага завсрын бүтээгдэхүүн хэлбэрээр тохиолдоно. Ac-225-ыг судалгаа, эмчилгээний чиглэлээр мөн сонирхдог.", safety: "Актини ба түүний задралын бүтээгдэхүүнүүд ионжуулагч цацраг гаргадаг. Эх үүсвэрийг зөвхөн зөвшөөрөлтэй байгууллага хянана.", betaDecay: { parentSymbol: "Ac-227", protonCount: 89, massNumber: 227 } },
  { file: "americium241.html", title: "Америци-241", symbol: "Am-241", halfLife: "ойролцоогоор 432.2 жил", decay: "Альфа; 59.5 keV гамма шугамтай", info: "Цөмийн урвалын бүтээгдэхүүн. Зарим ионжуулагч утаа мэдрэгчид маш бага хэмжээтэй, бүрэн битүүмжилсэн эх үүсвэр хэлбэрээр байдаг.", safety: "Утаа мэдрэгчийг хэвийн ашиглахад аюулгүй зориулалттай; төхөөрөмжийг задалж, эх үүсвэрийг салгаж болохгүй." },
  { file: "americium242.html", title: "Америци-242", symbol: "Am-242 ба Am-242m", halfLife: "Үндсэн төлөв: ойролцоогоор 16.0 цаг; метастабиль төлөв: ойролцоогоор 141 жил", decay: "Am-242 үндсэн төлөвт β⁻ ба электрон барилт; Am-242m-д изомерийн шилжилт, β⁻ болон бага альфа салаа", info: "Am-242 гэж нэрлэхдээ үндсэн төлөв үү, эсвэл цөмийн өдөөгдсөн метастабиль төлөв Am-242m уу гэдгийг заах хэрэгтэй. Төлөвүүдийн хагас задрал, задралын зам эрс ялгаатай.", safety: "Энэ нь тусгай цөмийн материалтай холбоотой судалгааны нуклид; нийтэд зориулсан эх үүсвэр биш.", alphaDecay: { parentSymbol: "Am-242m", protonCount: 95, massNumber: 242 }, betaDecay: { parentSymbol: "Am-242", protonCount: 95, massNumber: 242 } },
  { file: "americium243.html", title: "Америци-243", symbol: "Am-243", halfLife: "ойролцоогоор 7,370 жил", decay: "Альфа", info: "Реакторт үүсэж болох урт настай трансуран нуклид бөгөөд нептуни-239 болон дараагийн задралын бүтээгдэхүүн рүү хувирна.", safety: "Урт настай альфа цацраг идэвхт материал; гаднын байгууллагын зөвшөөрөл, хяналт зайлшгүй." },
  { file: "astatine.html", title: "Астат", symbol: "At-211 (жишээ)", halfLife: "At-211: ойролцоогоор 7.2 цаг", decay: "Альфа болон электрон барилтын сувгууд", info: "Астат нь тогтвортой изотопгүй, маш ховор галоген элемент. At-211 нь чиглүүлсэн альфа эмчилгээний судалгаанд сонирхол татдаг.", safety: "Богино настай, ховор бөгөөд цацраг идэвх өндөртэй изотопуудыг зөвхөн мэргэшсэн лабораторид судална." },
  { file: "bereklium.html", title: "Беркли (Berkelium)", symbol: "Bk-249 (жишээ)", halfLife: "Bk-249: ойролцоогоор 330 өдөр", decay: "Ихэвчлэн β⁻; бага альфа салаатай", info: "Беркли бол лабораторид гарган авдаг актинид. Bk-249 нь хүнд элемент гарган авах туршилтад ашиглагдаж байсан.", safety: "Маш ховор, зохиомлоор гарган авдаг цацраг идэвхт материал; зөвхөн тусгай байгууламжид ажиллана.", alphaDecay: { parentSymbol: "Bk-249", protonCount: 97, massNumber: 249 }, betaDecay: { parentSymbol: "Bk-249", protonCount: 97, massNumber: 249 } },
  { file: "bismuth.html", title: "Висмут", symbol: "Bi-209", halfLife: "ойролцоогоор 2.0 × 10¹⁹ жил", decay: "Альфа", info: "Bi-209 нь байгалийн висмутын бараг бүх хэсгийг бүрдүүлдэг. Удаан хугацаанд тогтвортой гэж үзэж байсан ч сул альфа задралтайг тогтоосон.", safety: "Хагас задрал маш урт учраас идэвх нь бага; харин энэ нь ямар ч хэмжээ, хэлбэрийн материал автоматаар аюулгүй гэсэн үг биш." },
  { file: "californium.html", title: "Калифорни", symbol: "Cf-252", halfLife: "ойролцоогоор 2.65 жил", decay: "Альфа задрал болон аяндаа хуваагдал; нейтрон ялгаруулна", info: "Cf-252 нь хүчтэй нейтрон үүсгэгч тул үйлдвэрийн хэмжилт, судалгаанд тусгайлан ашиглагддаг.", safety: "Нейтрон ба гамма цацрагийн эрсдэлтэй мэргэжлийн эх үүсвэр. Зөвшөөрөл, хамгаалалт, хадгалалт шаарддаг." },
  { file: "carbon14.html", title: "Нүүрстөрөгч-14", symbol: "C-14", halfLife: "ойролцоогоор 5,730 жил", decay: "Бета-хасах (β⁻)", info: "Агаар мандалд сансрын цацрагийн нөлөөгөөр бага хэмжээгээр үүсдэг. Амьд биет дэх C-14-ийн харьцааг ашиглан археологийн органик материалын насыг тооцдог.", safety: "Байгалийн орчны хэмжээгээр маш бага; судалгаанд тэмдэглэгч болгон хэрэглэх нь тусгай хяналттай." },
  { file: "cesium137.html", title: "Цези-137", symbol: "Cs-137", halfLife: "ойролцоогоор 30.05 жил", decay: "β⁻; ихэнх нь Ba-137m-ээр дамжин 662 keV гамма үүсгэнэ", info: "Цөмийн хуваагдлын бүтээгдэхүүн. Байгаль орчны хяналт, гамма спектрометрийн калибровкт чухал нуклид.", safety: "Нэвтрэх чадвартай гамма цацраг гаргадаг; зөвшөөрөлгүй эх үүсвэрт хүрэх, зөөх, нээх ёсгүй." },
  { file: "cobalt 60.html", title: "Кобальт-60", symbol: "Co-60", halfLife: "ойролцоогоор 5.27 жил", decay: "β⁻, дараа нь 1.17 ба 1.33 MeV орчим гамма", info: "Эмнэлгийн туяа эмчилгээ, ариутгал, үйлдвэрлэлийн радиографид хэрэглэгдэж ирсэн. Задралын энерги өндөр учраас тусгай хамгаалалт шаарддаг.", safety: "Зөвхөн лицензтэй байгууламжид ашиглана; гамма эх үүсвэрийн ойролцоо дур мэдэн ажиллаж болохгүй." },
  { file: "curium.html", title: "Кюри", symbol: "Cm-244 (жишээ)", halfLife: "Cm-244: ойролцоогоор 18.1 жил", decay: "Альфа; бага хувиар аяндаа хуваагдал", info: "Кюри нь трансуран актинид. Cm-244 нь зарим судалгаа, радиоизотопын дулааны эх үүсвэрийн системд ашиглагдсан.", safety: "Альфа эх үүсвэрийг залгих, амьсгалах үед онцгой аюултай; зөвхөн битүүмжилсэн, эрх бүхий хэрэглээ." },
  { file: "francium.html", title: "Франци", symbol: "Fr-223 (жишээ)", halfLife: "ойролцоогоор 22 минут", decay: "Ихэнхдээ β⁻; бага альфа салаалалтай", info: "Франци нь байгальд маш бага хэмжээгээр, актини-227-ын задралын бүтээгдэхүүн хэлбэрээр түр зуур үүсдэг. Богино настайгаас шалтгаалан макро хэмжээний дээж хуримтлагддаггүй.", safety: "Тогтвортой изотопгүй, ховор, маш цацраг идэвхтэй элемент; зөвхөн цөмийн физикийн нарийн туршилтад бий болгодог.", alphaDecay: { parentSymbol: "Fr-223", protonCount: 87, massNumber: 223 }, betaDecay: { parentSymbol: "Fr-223", protonCount: 87, massNumber: 223 } },
  { file: "iodine131.html", title: "Иод-131", symbol: "I-131", halfLife: "ойролцоогоор 8.02 өдөр", decay: "β⁻ болон гамма", info: "Бамбай булчирхайн оношилгоо, эмчилгээнд эмчийн заалтаар хэрэглэдэг; цөмийн хуваагдлын бүтээгдэхүүн мөн.", safety: "Бие махбод иодыг бамбайд хуримтлуулдаг. Эмнэлгийн заавар, тусгай цацрагийн хамгаалалтыг яг мөрдөнө." },
  { file: "neptunium237.html", title: "Нептуни-237", symbol: "Np-237", halfLife: "ойролцоогоор 2.14 сая жил", decay: "Альфа", info: "Цөмийн түлшний эргэлт, реакторын нейтрон барилтаар үүсэж болох урт настай актинид. Задралын цуваанд протактини-233 оролцоно.", safety: "Урт настай трансуран нуклид; амьсгалын зам, дотоод бохирдлоос хамгаалах мэргэжлийн хяналт шаарддаг." },
  { file: "polonium.html", title: "Полони", symbol: "Po-210 (жишээ)", halfLife: "ойролцоогоор 138.4 өдөр", decay: "Альфа", info: "Po-210 байгалийн ураны задралын цуваанд өчүүхэн хэмжээгээр үүсдэг. Хорт хавдар судлал, туяаны аюулгүй байдлын жишээнд дотоод бохирдлын эрсдэлийг тайлбарлахад дурдагддаг.", safety: "Хүчтэй альфа ялгаруулагч бөгөөд залгих, амьсгалах, шархаар нэвтрэх нь маш аюултай. Ямар ч тохиолдолд өөрөө хайж, барьж болохгүй." },
  { file: "potasium40.html", title: "Кали-40", symbol: "K-40", halfLife: "ойролцоогоор 1.25 тэрбум жил", decay: "β⁻, электрон барилт; маш бага β⁺ салаалал", info: "Байгалийн калийн өчүүхэн хувь. Хүн, хүнс, чулуулагт байдаг байгалийн цацраг идэвхийн нэг эх үүсвэр; геохронологид хэрэглэнэ.", safety: "Хүнсэн дэх байгалийн калийн хэвийн агууламжийг цацраг идэвх нэмэгдүүлэх зорилгоор өөрчлөх, кали агуулсан зүйлийг зориудаар ихээр хэрэглэх шаардлагагүй.", betaDecay: { parentSymbol: "K-40", protonCount: 19, massNumber: 40 } },
  { file: "proctatinium.html", title: "Протактини", symbol: "Pa-231", halfLife: "ойролцоогоор 32,760 жил", decay: "Альфа", info: "Pa-231 нь уран-235-ын задралын цуваанд багтдаг ховор актинид. Зарим далайн тунадасны нас, хөдөлгөөнийг судлахад ашиглана.", safety: "Ховор, цацраг идэвхтэй материал; зөвхөн мэргэжлийн лабораторид ажиллана." },
  { file: "plutonium238.html", title: "Плутони-238", symbol: "Pu-238", halfLife: "ойролцоогоор 87.7 жил", decay: "Альфа", info: "Задралын дулааныг цахилгаан болгон хувиргах радиоизотопын дулаан-цахилгаан үүсгүүрт сансрын төхөөрөмжүүдэд хэрэглэж ирсэн.", safety: "Өндөр идэвхтэй альфа материал; битүүмжлэл алдагдах нь амьсгалын замын ноцтой эрсдэл." },
  { file: "plutonium239.html", title: "Плутони-239", symbol: "Pu-239", halfLife: "ойролцоогоор 24,110 жил", decay: "Альфа; дулааны нейтроноор хуваагдах чадвартай", info: "Цөмийн түлшний циклд үүсэх, хуваагдах чадвартай изотоп. Зөвхөн цөмийн салбарын тусгай зохицуулалттай хүрээнд авч үздэг.", safety: "Цацрагийн эрсдэлээс гадна хортой хүнд металл болон хамгаалалттай материалын эрсдэлтэй. Тээвэрлэх, боловсруулах, хадгалах талаар заавар өгөхгүй." },
  { file: "plutonium244.html", title: "Плутони-244", symbol: "Pu-244", halfLife: "ойролцоогоор 80.6 сая жил", decay: "Альфа; маш бага аяндаа хуваагдал", info: "Плутонийн хамгийн урт настай изотопуудын нэг. Байгальд маш ховор ул мөрөөр илэрч болох ба цөмийн астрофизикийн судалгаанд сонирхолтой.", safety: "Хүнд элемент бөгөөд цацрагийн болон химийн эрсдэлийг мэргэжлийн журмаар удирдана." },
  { file: "radium.html", title: "Радий", symbol: "Ra-226", halfLife: "ойролцоогоор 1,600 жил", decay: "Альфа; радон-222 үүсгэн задралын цуваа үргэлжилнэ", info: "Ураны байгалийн задралын цуваанд ордог. Түүхэнд гэрэлтүүлэгч будагт хэрэглэж байсан нь ажилчдын эрүүл мэндэд ноцтой хор уршиг учруулсан.", safety: "Хуучин гэрэлтдэг цаг, багажийг нээх, хусах, зүлгэх, зөөхгүй; болзошгүй радийн эд зүйлийг мэргэжлийн байгууллагаар шалгуулна." },
  { file: "radon.html", title: "Радон", symbol: "Rn-222", halfLife: "ойролцоогоор 3.82 өдөр", decay: "Альфа", info: "Хөрс, чулуулгаас барилга руу нэвчиж болох өнгөгүй, үнэргүй хий. Удаан хугацааны өндөр өртөлт нь уушгины хавдрын эрсдэлийг нэмэгдүүлдэг.", safety: "Өртөлтийг зөвхөн зориулалтын радоны хэмжилтээр үнэлнэ. Өндөр үзүүлэлт гарвал орон нутгийн мэргэжлийн зөвлөмжөөр бууруулах арга хэмжээ авна." },
  { file: "sodium22.html", title: "Натри-22", symbol: "Na-22", halfLife: "ойролцоогоор 2.60 жил", decay: "β⁺ / электрон барилт; 1.275 MeV орчим гамма", info: "Позитрон ялгаруулалт ба аннигиляцийн гамма үзэгдлийг судлахад сургалт, лабораторид хэрэглэгддэг.", safety: "Битүүмжилсэн шалгалтын эх үүсвэр байсан ч гамма үүсгэдэг; зөвхөн эрх бүхий багшийн хяналттай хэрэглэнэ." },
  { file: "strontium90.html", title: "Стронци-90", symbol: "Sr-90", halfLife: "ойролцоогоор 28.8 жил", decay: "β⁻; Y-90 нь мөн β⁻ ялгаруулна", info: "Цөмийн хуваагдлын бүтээгдэхүүн бөгөөд химийн хувьд кальцитай төстэй тул биед орвол ясанд хуримтлагдах эрсдэлтэй.", safety: "Дотоод бохирдол онцгой аюултай. Хуучин хэмжүүр, эх үүсвэрийг нээх, гаргаж авахгүй." },
  { file: "technetium.html", title: "Технеци", symbol: "Tc-99m / Tc-99", halfLife: "Tc-99m: ойролцоогоор 6.01 цаг; Tc-99: ойролцоогоор 211,000 жил", decay: "Tc-99m: изомерийн шилжилт, гамма; Tc-99: β⁻", info: "Tc-99m нь эмнэлгийн оношилгоонд өргөн хэрэглэгддэг богино настай радионуклид; Tc-99 нь удаан настай хуваагдлын бүтээгдэхүүн.", safety: "Эмнэлгийн радиоэмийн тун, хугацаа, хадгалалтыг зөвхөн мэргэшсэн эмнэлгийн баг зохицуулна.", betaDecay: { parentSymbol: "Tc-99", protonCount: 43, massNumber: 99 } },
  { file: "thorium.html", title: "Тори", symbol: "Th-232", halfLife: "ойролцоогоор 14.05 тэрбум жил", decay: "Альфа; задралын цуваагаар радон-220 үүсч болно", info: "Байгалийн тори нь голчлон Th-232. Геологи, цөмийн түлшний циклийн судалгаанд ач холбогдолтой.", safety: "Хүдэр, тоосыг амьсгалах эрсдэлээс сэргийл; торийн агуулгатай эд зүйлсийг боловсруулахгүй." },
  { file: "uranium233.html", title: "Уран-233", symbol: "U-233", halfLife: "ойролцоогоор 159,200 жил", decay: "Альфа; хуваагдах чадвартай", info: "Th-232 нейтрон барьж задрах явцад үүсч болох хуваагдах изотоп. Цөмийн түлшний цикл судлалын сэдэв.", safety: "Зохицуулалттай цөмийн материал; зөвхөн тусгай зөвшөөрөлтэй байгууллагад харьяалагдана." },
  { file: "uranium235.html", title: "Уран-235", symbol: "U-235", halfLife: "ойролцоогоор 704 сая жил", decay: "Альфа; дулааны нейтроноор хуваагдах чадвартай", info: "Байгалийн ураны бага хувийг эзэлдэг. Геологи, цөмийн эрчим хүч, цөмийн зэвсгийн хяналтын хүрээнд судалдаг.", safety: "Хүнд металл болон цацрагийн эрсдэлтэй, хатуу зохицуулалттай материал. Баяжуулах, боловсруулах, зэвсгийн хэрэглээний заавар өгөхгүй." },
  { file: "uranium238.html", title: "Уран-238", symbol: "U-238", halfLife: "ойролцоогоор 4.47 тэрбум жил", decay: "Альфа; ураны задралын цуваа", info: "Байгалийн ураны дийлэнх хэсэг. Геологийн нас тогтоох, цөмийн түлшний цикл судлахад ач холбогдолтой.", safety: "Тоос, нунтаг хэлбэрийн ураныг амьсгалах болон залгих эрсдэлтэй; хүдэр, металл, үйлдвэрийн материалыг дур мэдэн боловсруулахгүй." }
];

const guides = [
  { file: "radiation detector.html", title: "Цацраг илрүүлэгчийн төрлүүд", description: "Ионжуулагч цацрагийг илрүүлэх түгээмэл багаж, тэдгээрийн хэмжих чадвар ба хязгаар.", materials: ["Гейгер–Мюллерийн тоолуур", "Сцинтилляцийн детектор", "Хагас дамжуулагч детектор", "Үүлэн камер"], steps: ["Хэмжих гэж буй цацрагийн төрөл, энерги, зорилгыг тодорхойл.", "Тухайн цацрагт тохирсон, калибровк ба шалгалтын хугацаа хүчинтэй багаж сонго.", "Үйлдвэрлэгчийн заавраар фон хэмжиж, хэмжилтийг давтан хий.", "Дэлгэц дээрх тоолол/тунгийн нэгж, илрүүлэх доод хязгаарыг тайлбартай нь хамт тэмдэглэ."], safety: "Хэмжүүр нь бүх төрлийн цацрагт адил мэдрэмжтэй биш. Бага утга гарсан нь эх үүсвэргүй, аюулгүй гэсэн баталгаа биш." },
  { file: "geiger counter.html", title: "Гейгер–Мюллерийн тоолуур", description: "Хийн детекторын импульсийг тоолж, цацрагийн эрчим өөрчлөгдөж байгааг илтгэдэг багаж.", materials: ["Калибровк/шалгалтын тэмдэглэлтэй GM тоолуур", "Үйлдвэрлэгчийн гарын авлага", "Хэмжилтийн бүртгэл"], steps: ["Батарей, датчик, төхөөрөмжийн эвдрэл болон хэмжих мужийг шалга.", "Эх үүсвэрээс хол фон хэмжилт хийж, хугацаа ба нэгжийг тэмдэглэ.", "Зөвхөн зөвшөөрөгдсөн нөхцөлд гаднаасаа битүүмжилсэн сургалтын эх үүсвэрээр үйлдвэрлэгчийн зааврын дагуу давтан хэмж.", "Тооллыг хугацаа, зай, датчикийн байрлалтай хамт тэмдэглэж, фон болон хэмжилтийн статистик хэлбэлзлийг тооц."], safety: "GM тоолуурын импульсийн хурд нь дангаараа тунгийн хурд эсвэл нуклидын нэрийг заадаггүй. Эх үүсвэрийг датчикт хүргэхгүй." },
  { file: "scintilator detector.html", title: "Сцинтилляцийн детектор", description: "Цацраг сцинтилляторт гэрэл үүсгэж, фото мэдрэгчээр хэмждэг детектор.", materials: ["Бэлэн, битүүмжилсэн сцинтилляцийн детектор", "Тохирох тоолуур/уншигч", "Үйлдвэрлэгчийн тохируулгын заавар"], steps: ["Төхөөрөмжийн төрлийг шалга: талст, хуванцар эсвэл ZnS зэрэг материал бүр өөр хэрэглээтэй.", "Үйлдвэрлэгчийн заавраар тэжээл, өндөр хүчдэл, уншигчийн тохиргоог шалгуул.", "Фоныг хэмжиж, зөвшөөрөлтэй хяналттай нөхцөлд тохирох стандарт эх үүсвэрийн хариуг харьцуул.", "Хэмжилтэд детекторын геометр, энергийн муж, калибровк, тоолох хугацааг тэмдэглэ."], safety: "Өндөр хүчдэлийн хэсэг болон оптик модулийг нээхгүй. Сцинтилляторын төрөл тодорхойгүй бол альфа/бета/гамма бүхнийг илрүүлнэ гэж үзэж болохгүй." },
  { file: "diy cloud chamber.html", title: "Үүлэн камер", description: "Хэт ханасан спиртийн уурын дундуур өнгөрөх цэнэгтэй бөөмийн мөрийг дуслаар харуулах сургалтын туршилт.", materials: ["Тунгалаг, тогтвортой сав ба хар ёроол", "Эсгий тууз, өндөр концентрацтай изопропилийн спирт", "Хуурай мөс, зориулалтын бээлий ба хавчаар", "Хажуугийн гар чийдэн"], steps: ["Агааржуулалт сайтай, гал болон очгүй орчинд, багшийн хяналтаар бэлтгэ.", "Хуурай мөсийг зориулалтын дулаалгатай сууринд байрлуулж, дээр нь хар хавтан тавь.", "Савны дээд дотор талын эсгийд спирт шингээж, савыг хар хавтан дээр урвуул.", "Хэдэн минут тогтворжуулж, хажуугаас гэрэл тусган мөр ажигла; даралт үүсгэхээр таглаж болохгүй."], safety: "Спирт шатамхай. Хуурай мөс хөлдөөн гэмтээж, CO₂ ялгаруулдаг тул бээлий хэрэглэж, агааржуулалттай орчинд ажилла. Хуурай мөсийг битүү саванд хэзээ ч хийхгүй." },
  { file: "dry ice cloud chamber.html", title: "Хуурай мөстэй үүлэн камер", description: "Хуурай мөсөөр хавтанг хөргөж спиртийн уурын хэт ханалтыг бий болгох хувилбар.", materials: ["Хуурай мөс ба дулаан тусгаарлагч суурь", "Хамгаалалтын бээлий, нүдний шил, хавчаар", "Тунгалаг сав, хар хавтан", "Спирт шингээсэн эсгий"], steps: ["Хариуцсан насанд хүрсэн хүн хуурай мөсийг үйлдвэрлэгчийн аюулгүй ажиллагааны заавраар зөөж байрлуулна.", "Хар хавтанг хуурай мөсөн дээр тогтвортой байрлуулж, спирт шингээсэн эсгийг савны дотор талд тогтооно.", "Савыг урвуулж байрлуулаад дулаан солилцоо тогтворжихыг хүлээж, хажуу талаас гэрэлтүүл.", "Дуусмагц спиртээс хол байлгаж, хуурай мөсийг агааржуулалттай хүн хүрэхгүй газар бүрэн ууршуул."], safety: "Битүү орчинд CO₂ хуримтлагдаж амьсгал боогдуулах эрсдэлтэй. Нүцгэн гараар хүрэх, битүү саванд хадгалах, дөл/очны ойролцоо спирт хэрэглэх хориотой." },
  { file: "pelteir cloud chambel.html", title: "Пельтье элементтэй үүлэн камер", description: "Термоэлектрик хөргүүрээр хөргөх боломжийг судлах хувилбар; үр дүн нь температурын ялгаа ба дулаан зайлуулах хүчин чадлаас ихээхэн хамаарна.", materials: ["Хөргөгч талдаа дулаан дамжуулах хавтан суурилуулсан Пельтье модуль", "Хэмжээнд тохирсон радиатор ба сэнс", "Тохирох тогтмол хүчдэлийн тэжээл, температур хэмжигч", "Тунгалаг камер, эсгий ба спирт"], steps: ["Модулийн халуун талыг хангалттай радиатор, сэнстэй зөв угсарч, үйлдвэрлэгчийн цахилгааны хязгаарыг мөрд.", "Камерын хүйтэн талын хавтанг температур хэмжигчээр хяна; конденсацын ус цахилгаан хэсэгт хүрэхээс хамгаал.", "Эсгийд спирт шингээж камерын дотор байрлуулаад, уур тогтворжсоны дараа налуу гэрэлтүүлж ажигла.", "Угсралт халбал, чийг цахилгаан холбоост орвол, эсвэл тэжээл тогтворгүй бол даруй салга."], safety: "Пельтье модуль хурдан халж, өндөр гүйдэл татаж болно; цахилгаан ба конденсацын эрсдэлтэй. Насанд хүрсэн хүний хяналтгүй угсрахгүй. Хуурай мөсний хувилбарын зааврыг шаардахгүй бол орлуулах гэж бүү холь." },
  { file: "diy scindariscope.html", title: "ZnS сцинтископ (сцинтилляцийн дэлгэц)", description: "ZnS:Ag эсвэл ZnS:Cu дээр үүсэх гэрлийн анивчлалыг гэрэл үл нэвтрэх оптикоор ажиглах сургалтын танилцуулга.", materials: ["Үйлдвэрлэгчийн заавартай, бэлэн битүүмжилсэн ZnS дэлгэц эсвэл модуль", "Хар гэрэл хаах хайрцаг, окуляр/томруулагч", "Эх үүсвэргүйгээр эхэлж шалгах боломж"], steps: ["Битүүмжилсэн дэлгэцийг хайрцагт үйлдвэрлэгчийн заавраар байрлуулж, гадаргууд нь хүрэхгүй.", "Өрөөний гэрлийг бууруулан нүдийг харанхуйд дасгаж, линзний фокусыг эх үүсвэргүйгээр тохируул.", "Зөвшөөрөл, багш болон цацрагийн хамгаалалтын ажилтны хяналт байгаа үед л битүүмжилсэн сургалтын альфа эх үүсвэрийн ажиглалтыг хийнэ.", "Ажиглалтын дараа эх үүсвэрийг хяналттай хадгалалтад шууд буцаа."], safety: "ZnS нунтаг найруулах, хусах, холих болон цацраг идэвхт эх үүсвэр хийх/задлахыг хориглоно. Сцинтископ нь тун хэмжигч биш. ZnS:Ag ихэвчлэн хөхөвтөр, ZnS:Cu ногоовтор гэрэлтдэг ч бүтээгдэхүүний мэдрэмж ялгаатай." },
  { file: "nuclear chain reaction.html", title: "Плутони-239 цөмийн хуваагдал", description: "Хурдан нейтроны цохилтоор Pu-239 цөм хуваагдаж, хоёр фрагмент, гурван хурдан нейтрон болон гамма гарч буйг дүрсэлсэн сургалтын симуляци.", materials: ["Pu-239 цөмийн бөөмсийн загвар", "Хурдан нейтрон", "Хуваагдлын фрагментүүд", "Гамма долгион"], steps: ["Туршилтыг эхлүүлж, хурдан нейтрон цөм рүү ойртож байнаг ажигла.", "Цохилтод цагаан flash үүсч, цөм хоёр фрагментэд хуваагдана.", "Гурван нейтрон болон гамма цацрагийн чиглэл, хөдөлгөөнийг ажигла.", "Zoom controls-ээр цөм, фрагмент болон цацрагийн үйл явцыг томруулж үз."], safety: "Энэ нь цөмийн хуваагдлын боловсролын дүрслэл. Бодит цөмийн материал, хурдасгасан нейтрон, реакторыг угсрах, хянах эсвэл хөдлгөх заавар биш." }
];

const make = (tag, text, className) => {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  return element;
};

const makeLink = (href, text) => {
  const link = make("a", text);
  link.href = href;
  return link;
};

const allPages = [
  ...isotopes.map(item => ({ ...item, category: "isotope" })),
  ...guides.map(item => ({ ...item, category: "guide" }))
];

function renderList(items, ordered = false) {
  const list = make(ordered ? "ol" : "ul");
  items.forEach(item => list.append(make("li", item)));
  return list;
}

function makeCardGrid(items, kind) {
  const grid = make("div", undefined, "card-grid");
  items.forEach(item => {
    const card = make("article", undefined, "card");
    const detail = kind === "isotope"
      ? `${item.symbol} · ${item.halfLife}`
      : item.description;
    card.append(
      make("h3", item.title),
      make("p", detail),
      makeLink(encodeURI(item.file), kind === "isotope" ? "Дэлгэрэнгүй" : "Нээх")
    );
    grid.append(card);
  });
  return grid;
}

function renderHome(main) {
  main.append(
    make("p", "Радиоизотоп, цацраг илрүүлэгч болон сургалтын туршилтын мэдээллийг зориулалтын хуудсуудаас үзээрэй.", "lead"),
    make("aside", "Аюулгүй ажиллагааны сануулга: цацраг идэвхт эх үүсвэрийг өөрөө хийх, задлах, ахуйн эд зүйлсээс салгахгүй. Эх үүсвэртэй туршилтыг зөвхөн зөвшөөрөлтэй битүүмжилсэн сургалтын эх үүсвэрээр, эрх бүхий багшийн хяналтаар хийнэ.", "notice")
  );
  const sections = [
    ["isotopes.html", "Радиоизотопууд", "Элемент ба нуклидын танилцуулга, хагас задралын хугацаа, задралын төрөл."],
    ["detector%20and%20experment.html", "Илрүүлэгч ба туршилт", "Гейгер тоолуур, сцинтилляцийн детектор, үүлэн камерын гарын авлага."],
    ["cloud%20chamber%20simulation.html", "Үүлэн камерын симуляци", "Альфа, бета бөөмийн мөрийг интерактив дүрслэлээр ажиглах."],
    ["history.html", "Цацраг идэвхийн түүх", "Цацраг идэвхийн нээлт, үндсэн ойлголт, судалгааны түүх."]
  ];
  const grid = make("div", undefined, "card-grid");
  sections.forEach(([href, title, description]) => {
    const card = make("article", undefined, "card");
    card.append(make("h2", title), make("p", description), makeLink(href, "Хуудас руу орох"));
    grid.append(card);
  });
  main.append(grid);
}

function renderIsotopes(main) {
  main.append(
    make("h1", "Радиоизотопууд"),
    make("p", "Доорх нь сайтад танилцуулсан нуклидууд бөгөөд бүх мэдэгдэж буй радиоизотопын бүрэн жагсаалт биш. Үнэлэгдсэн өгөгдлийг NuDat болон IAEA-аас нягтална.", "lead"),
    makeLink("https://www.nndc.bnl.gov/nudat3/", "Brookhaven NuDat 3"),
    document.createTextNode(" · "),
    makeLink("https://www-nds.iaea.org/relnsd/vcharthtml/VChartHTML.html", "IAEA LiveChart of Nuclides"),
    makeCardGrid(isotopes, "isotope")
  );
}

function renderGuides(main) {
  main.append(
    make("h1", "Илрүүлэгч ба туршилт"),
    make("p", "Цацраг илрүүлэх арга болон сургалтын туршилтын тайлбар. Багажийн мэдрэмж, тохируулга, хэмжилтийн хязгаарыг заавал харгалзана.", "lead"),
    make("aside", "Эх үүсвэртэй бүх ажиллагааг зөвхөн эрх бүхий багш/мэргэжилтний хяналтаар хийнэ. Ахуйн эд зүйлсийг эх үүсвэр олох, салгах зорилгоор задлахгүй.", "notice"),
    makeLink("cloud%20chamber%20simulation.html", "Үүлэн камерын интерактив симуляци"),
    makeCardGrid(guides, "guide")
  );
}

function renderHistory(main) {
  const history = make("section", undefined, "panel");
  history.append(
    make("h1", "Цацраг идэвхийн түүх"),
    make("p", "Цацраг идэвхийн тухай судалгаа нь атомын бүтэц, цөмийн физик болон анагаах ухааны хөгжилд чухал нөлөө үзүүлсэн.", "lead"),
    make("h2", "Гол үйл явдлууд"),
    renderList([
      "1896 — Анри Беккерель ураны давс гэрэл зургийн хавтанг нөлөөлүүлж байгааг ажиглан байгалийн цацраг идэвхийг нээв.",
      "1898 — Мари, Пьер Кюри нар полони, радийг нээж судалснаар цацраг идэвхт бодисын тухай ойлголтыг хөгжүүлэв.",
      "1899–1900 — Эрнест Резерфорд цацрагийн ялгаатай шинжийг судлан альфа, бета төрлийг ялгав; гамма цацрагийг Пол Виллард илрүүлэв.",
      "1934 — Ирен, Фредерик Жолио-Кюри нар хиймэл цацраг идэвхийг гарган авсан.",
      "1930-аад оноос — Нейтрон, цөмийн урвал, хурдасгуурын судалгааны хөгжил олон зохиомол радиоизотопыг үйлдвэрлэж судлах боломж нээв.",
      "Өнөөдөр — Радиоизотопыг анагаах ухаан, үйлдвэрлэл, судалгаа, геологид ашиглахдаа зөвшөөрөл, хяналт, цацрагийн хамгаалалт мөрдөнө."
    ])
  );
  const concepts = make("section", undefined, "panel");
  concepts.append(
    make("h2", "Үндсэн ойлголт"),
    make("p", "Тогтворгүй атомын цөм өөрчлөгдөн ионжуулагч цацраг гаргахыг цацраг идэвхт задрал гэнэ. Альфа нь гелийн цөм, бета нь электрон эсвэл позитрон, гамма нь өндөр энергитэй фотон юм."),
    make("p", "Изотопууд протоны тоо ижил, нейтроны тоогоор ялгаатай. Хагас задралын хугацаа нь цөмийн тоо дунджаар тал болох хугацаа; аюулгүй байдлыг дангаар нь тодорхойлох хэмжүүр биш."),
    make("h2", "Цацраг хэмжихдээ"),
    make("p", "Детекторын төрөл, тохируулга, хэмжих нэгж болон цацрагийн төрөл бүрд мэдрэх чадварыг хамтад нь авч үз. Хэмжилтийн бага утга нь дангаараа аюулгүй байдлын баталгаа болохгүй."),
    make("h2", "Итгэмжлэгдсэн өгөгдөл"),
    make("p", "Нуклидын тоо, хагас задралын хугацаа, задралын замын мэдээллийг шинэ хэмжилтээр шинэчилдэг. Дэлгэрэнгүйг үнэлэгдсэн NuDat болон IAEA LiveChart сангаас шалгана.")
  );
  main.append(history, concepts);
}

function renderCloudChamberSimulation(main) {
  const section = make("section", undefined, "panel");
  section.append(
    make("h1", "Үүлэн камерын бөөмийн мөрний симуляци"),
    make("p", "Бодит үүлэн камерын бичлэг болон цэнэгтэй бөөмийн мөр үүсэхийг харуулах хялбаршуулсан интерактив симуляци.", "lead")
  );

  const footageSection = make("section", undefined, "panel");
  footageSection.append(
    make("h2", "Бодит үүлэн камерын бичлэг"),
    make("p", "Төрөл сонгоход тухайн бичлэг ачаалж, тоглуулна. Видео нь Wikimedia Commons-оос шууд дамжина.", "muted")
  );
  const footageOptions = [
    {
      id: "alpha",
      label: "Альфа (α)",
      title: "Альфа цацрагийн эх үүсвэртэй Wilson үүлэн камер",
      description: "Бичлэгийн тайлбарт альфа цацрагийн эх үүсвэр байрлуулахад мөр үүсдэг гэж тодорхой дурдсан.",
      src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5c/Wilson_chamber.webm/Wilson_chamber.webm.480p.vp9.webm",
      poster: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Wilson_chamber.webm/960px--Wilson_chamber.webm.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Wilson_chamber.webm",
      creator: "Bilovitskiy",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/"
    },
    {
      id: "beta",
      label: "Бета (β)",
      title: "Бодит үүлэн камерын ерөнхий бичлэг",
      description: "Нээлттэй сангаас бета мөр гэж баталгаажуулсан тусгай бичлэг олдоогүй. Энэ нь жинхэнэ үүлэн камерын бичлэг боловч харагдах мөрүүдийг бета гэж тус тусад нь баталгаажуулаагүй.",
      src: "https://upload.wikimedia.org/wikipedia/commons/5/55/Nebelkammer-LMU-1.ogv",
      poster: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Nebelkammer-LMU-1.ogv/500px--Nebelkammer-LMU-1.ogv.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Nebelkammer-LMU-1.ogv",
      creator: "Michael F. Schönitzer",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
    },
    {
      id: "background",
      label: "Фон",
      title: "Фон цацраг — ерөнхий үүлэн камерын бичлэг",
      description: "Бичлэг нь жинхэнэ үүлэн камерынх боловч эх сурвалж харагдах мөрүүдийг фон цацраг гэж тусгайлан ялгаагүй.",
      src: "https://upload.wikimedia.org/wikipedia/commons/5/55/Nebelkammer-LMU-1.ogv",
      poster: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Nebelkammer-LMU-1.ogv/500px--Nebelkammer-LMU-1.ogv.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Nebelkammer-LMU-1.ogv",
      creator: "Michael F. Schönitzer",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  ];
  const footageButtons = make("div", undefined, "simulation-actions");
  const video = make("video", undefined, "chamber-video");
  video.controls = true;
  video.playsInline = true;
  video.preload = "none";
  video.muted = true;
  video.setAttribute("aria-label", "Үүлэн камерын бодит бичлэг");
  const footageTitle = make("h3");
  const footageDescription = make("p", undefined, "muted");
  const credit = make("p", undefined, "video-credit");
  const externalLink = makeLink(footageOptions[0].page, "Видеоны эх сурвалж");
  externalLink.target = "_blank";
  externalLink.rel = "noopener noreferrer";
  let selectedFootage = "alpha";

  const showFootage = option => {
    selectedFootage = option.id;
    footageButtons.querySelectorAll("button").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.footage === selectedFootage));
    });
    footageTitle.textContent = option.title;
    footageDescription.textContent = option.description;
    video.poster = option.poster;
    externalLink.href = option.page;
    credit.replaceChildren(
      document.createTextNode(`Бүтээгч: ${option.creator} · `),
      makeLink(option.licenseUrl, option.license),
      document.createTextNode(" · "),
      externalLink
    );
    if (video.dataset.source !== option.src) {
      video.pause();
      video.src = option.src;
      video.dataset.source = option.src;
      video.load();
    } else if (video.readyState > 0) {
      video.currentTime = 0;
    }
    video.play().catch(error => {
      if (selectedFootage === option.id && !["NotAllowedError", "AbortError"].includes(error.name)) {
        const message = error.name === "NotSupportedError"
          ? "Энэ хөтөч видео форматыг тоглуулж чадсангүй."
          : "Видеог ачаалж чадсангүй.";
        footageDescription.textContent = `${option.description} ${message} Доорх эх сурвалжийн холбоосоор нээнэ үү.`;
      }
    });
  };
  video.addEventListener("error", () => {
    const option = footageOptions.find(item => item.id === selectedFootage);
    if (option) {
      footageDescription.textContent = `${option.description} Бичлэг ачаалсангүй; эх сурвалжийн хуудсаар үзнэ үү.`;
    }
  });

  footageOptions.forEach(option => {
    const button = make("button", option.label);
    button.type = "button";
    button.dataset.footage = option.id;
    button.setAttribute("aria-pressed", String(option.id === selectedFootage));
    button.addEventListener("click", () => showFootage(option));
    footageButtons.append(button);
  });
  const initialOption = footageOptions[0];
  footageTitle.textContent = initialOption.title;
  footageDescription.textContent = initialOption.description;
  video.poster = initialOption.poster;
  credit.append(
    document.createTextNode(`Бүтээгч: ${initialOption.creator} · `),
    makeLink(initialOption.licenseUrl, initialOption.license),
    document.createTextNode(" · "),
    externalLink
  );
  video.src = initialOption.src;
  video.dataset.source = initialOption.src;
  footageSection.append(footageButtons, footageTitle, footageDescription, video, credit);
  section.append(footageSection);

  const simulation = make("section", undefined, "panel");
  simulation.append(
    make("h2", "Бөөмийн мөр үүсгэх симуляци"),
    make("p", "Эх үүсвэрийн горимд альфа, бета бөөм металл капсулын үзүүрээс 180°-ийн хүрээнд цацарна. Альфа горимд эхлэхэд 30 мөр зэрэг гарч, шинэ мөр тасралтгүй нэмэгдэнэ. Фон цацрагийн горимд 80% гамма, 16% бета, 3% альфа, 1% шулуун урт мюон камерын янз бүрийн байрлал, чиглэлээс гарна. Гамма мөр урт, маш бүдэг жижиг цэг ба мананлаг давхаргатай; зам нь шулуун эсвэл санамсаргүй тахир, мушгиа байна. Бета мөрийг илүү олноор харагдуулахын тулд 2.6 секунд, бусад мөрийг 1 секунд харуулна. Энэ нь сургалтын загвар болохоос бодит хэмжилт биш.", "muted")
  );

  const controls = make("div", undefined, "simulation-controls");
  const particleLabel = make("label", "Бөөмийн төрөл");
  const particleSelect = make("select");
  particleSelect.id = "particle-type";
  [
    ["random", "Санамсаргүй"],
    ["background", "Фон цацраг"],
    ["alpha", "Альфа (α)"],
    ["beta", "Бета (β)"],
    ["muon", "Мюон (μ)"],
    ["gamma", "Гамма (γ)"]
  ].forEach(([value, label]) => {
    const option = make("option", label);
    option.value = value;
    particleSelect.append(option);
  });
  particleLabel.append(particleSelect);

  const fieldLabel = make("label", "Соронзон орны хүч");
  const fieldInput = make("input");
  fieldInput.type = "range";
  fieldInput.min = "0";
  fieldInput.max = "100";
  fieldInput.value = "55";
  fieldInput.id = "field-strength";
  const fieldOutput = make("output", "55%");
  fieldOutput.htmlFor = fieldInput.id;
  fieldLabel.append(fieldInput, fieldOutput);

  const frequencyLabel = make("label", "Цацрагийн давтамж");
  const frequencyInput = make("input");
  frequencyInput.type = "range";
  frequencyInput.min = "1";
  frequencyInput.max = "5";
  frequencyInput.value = "2";
  frequencyInput.id = "emission-frequency";
  const frequencyOutput = make("output", "2");
  frequencyOutput.htmlFor = frequencyInput.id;
  frequencyLabel.append(frequencyInput, frequencyOutput);

  const actions = make("div", undefined, "simulation-actions");
  const addButton = make("button", "Нэг мөр нэмэх");
  addButton.type = "button";
  const runButton = make("button", "Зогсоох");
  runButton.type = "button";
  const clearButton = make("button", "Цэвэрлэх");
  clearButton.type = "button";
  actions.append(addButton, runButton, clearButton);
  controls.append(particleLabel, fieldLabel, frequencyLabel, actions);

  const canvas = make("canvas", undefined, "chamber-canvas");
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "Үүлэн камер дахь альфа, бета, мюон, гамма цацрагийн хиймэл мөрний дүрслэл");
  const legend = make("p", undefined, "simulation-legend");
  const alphaLegend = make("span");
  alphaLegend.append(make("i", undefined, "legend-alpha"), make("span", "Альфа — тод, бүдүүн мөр"));
  const betaLegend = make("span");
  betaLegend.append(make("i", undefined, "legend-beta"), make("span", "Бета — цэгэн мөр; 30% нь бүдүүн цэгтэй хэсэгтэй"));
  const muonLegend = make("span");
  muonLegend.append(make("i", undefined, "legend-muon"), make("span", "Мюон — шулуун, урт мөр"));
  const gammaLegend = make("span");
  gammaLegend.append(make("i", undefined, "legend-gamma"), make("span", "Гамма — маш бүдэг, нарийн цэгэн мөр"));
  legend.append(alphaLegend, betaLegend, muonLegend, gammaLegend);
  const status = make("p", "Идэвхтэй мөр: 0 · Нийт орж ирсэн: 0", "muted");
  status.setAttribute("aria-live", "polite");
  simulation.append(controls, canvas, legend, status);
  section.append(simulation);
  main.append(section);

  const context = canvas.getContext("2d");
  if (!context) {
    status.textContent = "Таны хөтөч canvas дүрслэлийг дэмжихгүй байна.";
    return;
  }

  const tracks = [];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let running = true;
  let animationId = 0;
  let emissionTimer = 0;
  let totalTracks = 0;
  let width = 0;
  let height = 0;
  const source = { x: 0.14, y: 0.5 };
  const sourceImage = new Image();
  sourceImage.addEventListener("load", draw);
  sourceImage.addEventListener("error", () => {
    status.textContent = "Americium-241 эх үүсвэрийн зургийг ачаалж чадсангүй.";
  });
  sourceImage.src = "assets/am241-source.png";

  const resizeCanvas = () => {
    const bounds = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    width = Math.max(bounds.width, 1);
    height = Math.max(bounds.height, 280);
    source.x = Math.max(0.14, 140 / width);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw();
  };

  const addTrack = () => {
    const selected = particleSelect.value;
    const isBackground = selected === "background";
    const type = selected === "random" || isBackground
      ? (() => {
          const chance = Math.random();
          if (isBackground) {
            if (chance < 0.03) return "alpha";
            if (chance < 0.19) return "beta";
            if (chance < 0.2) return "muon";
            return "gamma";
          }
          return chance < 0.68 ? "beta" : chance < 0.99 ? "alpha" : "muon";
        })()
      : selected;
    const angle = isBackground || type === "muon" || type === "gamma"
      ? Math.random() * Math.PI * 2
      : type === "alpha" || type === "beta"
        ? (Math.random() - 0.5) * Math.PI
        : Math.random() * Math.PI * 2;
    const field = Number(fieldInput.value) / 100;
    const start = isBackground
      ? { x: 0.08 + Math.random() * 0.84, y: 0.08 + Math.random() * 0.84 }
      : {
          x: source.x + 29 / width,
          y: type === "alpha" ? source.y + (Math.random() - 0.5) * 0.035 : source.y
        };
    const points = [{ ...start }];
    const betaMist = [];
    let thickStart = -1;
    let thickEnd = -1;
    let betaShape = "varied";
    if (type === "alpha") {
      const length = 0.13 + Math.random() * 0.12;
      const angleJitter = (Math.random() - 0.5) * 0.035;
      for (let index = 1; index <= 48; index += 1) {
        const progress = index / 48;
        const trackAngle = angle + angleJitter * Math.sin(progress * Math.PI * 8);
        points.push({
          x: start.x + Math.cos(trackAngle) * length * progress,
          y: start.y + Math.sin(trackAngle) * length * progress
        });
      }
    } else if (type === "muon") {
      const length = 1.1 + Math.random() * 0.7;
      const steps = 180;
      for (let index = 1; index <= steps; index += 1) {
        const progress = index / steps;
        points.push({
          x: start.x + Math.cos(angle) * length * progress,
          y: start.y + Math.sin(angle) * length * progress
        });
      }
    } else if (type === "gamma") {
      const length = 1.2 + Math.random() * 1.1;
      const steps = 360;
      let x = start.x;
      let y = start.y;
      let trackAngle = angle;
      const shape = Math.random();
      const straight = shape < 0.15;
      for (let index = 1; index <= steps; index += 1) {
        const progress = index / steps;
        if (straight) {
          trackAngle += (Math.random() - 0.5) * 0.018;
        } else {
          trackAngle += (Math.random() - 0.5) * (progress > 0.8 ? 0.8 : 0.4);
          if (Math.random() < 0.09) trackAngle += (Math.random() - 0.5) * 2.5;
        }
        x += Math.cos(trackAngle) * length / steps;
        y += Math.sin(trackAngle) * length / steps;
        points.push({ x, y });
      }
      for (let index = 2; index < points.length - 1; index += 3) {
        const previous = points[index - 1];
        const next = points[index + 1];
        const segmentAngle = Math.atan2((next.y - previous.y) * height, (next.x - previous.x) * width);
        const offset = (Math.random() - 0.5) * 7;
        betaMist.push({
          x: points[index].x - Math.sin(segmentAngle) * offset / width,
          y: points[index].y + Math.cos(segmentAngle) * offset / height,
          radius: 0.35 + Math.random() * 0.55
        });
      }
    } else {
      if (isBackground) {
        const shapeChance = Math.random();
        betaShape = shapeChance < 0.6 ? "straight" : shapeChance < 0.8 ? "varied" : "curved";
      }
      const length = 0.85 + Math.random() * 0.75;
      const steps = 240;
      let x = start.x;
      let y = start.y;
      for (let index = 0; index < 90; index += 1) {
        const progress = index / 89;
        const offset = (Math.random() - 0.5) * 5;
        betaMist.push({
          x: start.x + Math.cos(angle) * length * progress - Math.sin(angle) * offset / width,
          y: start.y + Math.sin(angle) * length * progress + Math.cos(angle) * offset / height,
          radius: 0.45 + Math.random() * 0.45
        });
      }
      let trackAngle = angle;
      let straightSteps = 12 + Math.floor(Math.random() * 24);
      let spiralSteps = 0;
      let spiralDirection = 1;
      const sharpTurns = [];
      const curvePhase = Math.random() * Math.PI * 2;
      for (let index = 1; index <= steps; index += 1) {
        const progress = index / steps;
        if (betaShape === "straight") {
          trackAngle = angle + (Math.random() - 0.5) * 0.035;
        } else if (betaShape === "curved") {
          trackAngle = angle + 0.24 * Math.sin(progress * Math.PI * 2 + curvePhase)
            + (Math.random() - 0.5) * 0.025;
        } else if (spiralSteps > 0) {
          trackAngle += spiralDirection * (0.06 + field * 0.12 + Math.random() * 0.05);
          spiralSteps -= 1;
        } else if (straightSteps > 0) {
          trackAngle += (Math.random() - 0.5) * 0.025;
          straightSteps -= 1;
        } else {
          if (Math.random() < 0.22) {
            spiralSteps = 12 + Math.floor(Math.random() * 28);
            spiralDirection = Math.random() < 0.5 ? -1 : 1;
          } else {
            trackAngle += (Math.random() - 0.5) * 0.18;
            straightSteps = 10 + Math.floor(Math.random() * 30);
          }
          trackAngle += (Math.random() - 0.5) * 2.8;
          sharpTurns.push(index);
        }
        trackAngle += (Math.random() - 0.5) * 0.035;
        x += Math.cos(trackAngle) * length / steps;
        y += Math.sin(trackAngle) * length / steps;
        points.push({ x, y });
      }
      if (Math.random() < 0.3) {
        const thickLength = Math.round(steps * 0.05);
        const thickAnchor = sharpTurns.length && Math.random() < 0.75
          ? sharpTurns[Math.floor(Math.random() * sharpTurns.length)]
          : steps - thickLength;
        thickStart = Math.max(1, Math.min(steps - thickLength, thickAnchor - Math.floor(thickLength / 2)));
        thickEnd = thickStart + thickLength;
      }
    }
    tracks.push({
      type,
      points,
      betaMist,
      betaShape,
      thickStart,
      thickEnd,
      expiresAt: performance.now() + (
        type === "alpha" && particleSelect.value === "alpha" ? 2200
          : isBackground && type === "beta" ? 2600
            : 1000
      )
    });
    totalTracks += 1;
    updateStatus(type);
    draw();
    startAnimation();
  };

  const updateStatus = latestType => {
    const particleNames = { alpha: "альфа", beta: "бета", muon: "мюон", gamma: "гамма" };
    const latest = latestType ? ` · Сүүлд: ${particleNames[latestType]}` : "";
    status.textContent = `Идэвхтэй мөр: ${tracks.length} · Нийт орж ирсэн: ${totalTracks}${latest}`;
  };

  function draw() {
    if (!context || !width || !height) return;
    context.clearRect(0, 0, width, height);
    context.fillStyle = "#000000";
    context.fillRect(0, 0, width, height);
    tracks.forEach(track => {
      const remaining = track.expiresAt - performance.now();
      if (remaining <= 0) return;
      const color = "#ffffff";
      const lastPoint = track.points.length - 1;
      context.save();
      const fadeOut = reducedMotion ? 1 : Math.min(1, remaining / 250);
      context.globalAlpha = fadeOut * (track.type === "beta" ? 0.6 : track.type === "gamma" ? 0.2 : 1);
      const tracePath = () => {
        context.beginPath();
        context.moveTo(track.points[0].x * width, track.points[0].y * height);
        for (let index = 1; index <= lastPoint; index += 1) {
          context.lineTo(track.points[index].x * width, track.points[index].y * height);
        }
      };
      if (track.type === "alpha") {
        tracePath();
        context.strokeStyle = "rgba(248, 250, 252, .32)";
        context.lineWidth = 12;
        context.shadowColor = "#ffffff";
        context.shadowBlur = 18;
        context.stroke();
        tracePath();
        context.strokeStyle = "rgba(255, 255, 255, .88)";
        context.lineWidth = 5;
        context.shadowBlur = 8;
        context.stroke();
        tracePath();
        context.strokeStyle = "#ffffff";
        context.lineWidth = 2.2;
        context.shadowBlur = 2;
        context.stroke();
      } else {
        if (track.type === "beta") {
          context.globalAlpha = fadeOut * 0.2;
          context.fillStyle = "#aeb3ba";
          context.shadowBlur = 0;
          track.betaMist.forEach(dot => {
            context.beginPath();
            context.arc(dot.x * width, dot.y * height, dot.radius, 0, Math.PI * 2);
            context.fill();
          });
          context.globalAlpha = fadeOut * 0.6;
        } else if (track.type === "gamma") {
          context.globalAlpha = fadeOut * 0.07;
          context.fillStyle = "#b8bec7";
          context.shadowBlur = 0;
          track.betaMist.forEach(dot => {
            context.beginPath();
            context.arc(dot.x * width, dot.y * height, dot.radius, 0, Math.PI * 2);
            context.fill();
          });
          context.globalAlpha = fadeOut * 0.2;
        }
        const spacing = track.type === "gamma" ? 2 : track.type === "muon" ? 4 : 3;
        context.fillStyle = "#ffffff";
        context.shadowColor = track.type === "gamma" ? "#d1d5db" : "#ffffff";
        context.shadowBlur = track.type === "gamma" ? 1 : 5;
        for (let index = 0; index <= lastPoint; index += spacing) {
          const point = track.points[index];
          const thick = track.type === "beta" && index >= track.thickStart && index < track.thickEnd;
          context.beginPath();
          const radius = thick ? 3 : track.type === "gamma" ? 0.65 : track.type === "muon" ? 2 : 1.8;
          context.arc(point.x * width, point.y * height, radius, 0, Math.PI * 2);
          context.fill();
        }
      }
      context.shadowBlur = 0;
      const tip = track.points[lastPoint];
      context.beginPath();
      context.arc(tip.x * width, tip.y * height, track.type === "alpha" ? 3 : 1.6, 0, Math.PI * 2);
      context.fillStyle = color;
      context.fill();
      context.restore();
    });
    if (particleSelect.value !== "background") {
      const sourceX = source.x * width;
      const sourceY = source.y * height;
      if (sourceImage.complete && sourceImage.naturalWidth) {
        context.save();
        context.translate(sourceX, sourceY);
        context.rotate(Math.PI / 2);
        context.drawImage(sourceImage, -38, -24, 76, 48);
        context.restore();
      }
      context.fillStyle = "rgba(226, 238, 248, .9)";
      context.font = `${Math.max(10, Math.min(12, width / 80))}px system-ui, sans-serif`;
      context.textAlign = "right";
      context.fillText("Radioactive source", sourceX - 34, sourceY + 4);
      context.textAlign = "start";
    }
  }

  const animate = () => {
    animationId = 0;
    const previousCount = tracks.length;
    const now = performance.now();
    for (let index = tracks.length - 1; index >= 0; index -= 1) {
      if (tracks[index].expiresAt <= now) tracks.splice(index, 1);
    }
    if (tracks.length !== previousCount) updateStatus();
    draw();
    if (tracks.length) {
      animationId = window.requestAnimationFrame(animate);
    }
  };
  const startAnimation = () => {
    if (animationId || !tracks.length) return;
    animationId = window.requestAnimationFrame(animate);
  };

  fieldInput.addEventListener("input", () => {
    fieldOutput.value = `${fieldInput.value}%`;
  });
  particleSelect.addEventListener("change", () => {
    window.clearTimeout(emissionTimer);
    emissionTimer = 0;
    if (particleSelect.value === "alpha") {
      tracks.length = 0;
      totalTracks = 0;
      for (let index = 0; index < 30; index += 1) addTrack();
    } else {
      draw();
    }
    if (running) scheduleNextTrack();
  });
  frequencyInput.addEventListener("input", () => {
    frequencyOutput.value = frequencyInput.value;
  });
  addButton.addEventListener("click", addTrack);
  runButton.addEventListener("click", () => {
    running = !running;
    runButton.textContent = running ? "Зогсоох" : "Үргэлжлүүлэх";
    if (running) {
      scheduleNextTrack();
    } else {
      window.clearTimeout(emissionTimer);
      emissionTimer = 0;
    }
  });
  clearButton.addEventListener("click", () => {
    tracks.length = 0;
    totalTracks = 0;
    updateStatus();
    draw();
  });
  function scheduleNextTrack() {
    if (!running) return;
    const frequency = Number(frequencyInput.value);
    const delay = particleSelect.value === "alpha"
      ? 24 + Math.random() * 8
      : particleSelect.value === "background"
        ? Math.max(35, 65 - frequency * 8 + Math.random() * 25)
        : Math.max(35, 120 - frequency * 12 + Math.random() * 50);
    emissionTimer = window.setTimeout(() => {
      addTrack();
      scheduleNextTrack();
    }, delay);
  }
  new ResizeObserver(resizeCanvas).observe(canvas);
  resizeCanvas();
  particleSelect.value = "random";
  for (let index = 0; index < 12; index += 1) addTrack();
  scheduleNextTrack();
  window.addEventListener("pagehide", () => {
    window.cancelAnimationFrame(animationId);
    window.clearTimeout(emissionTimer);
  }, { once: true });
}

function renderScintiscopeSimulation(main) {
  const simulation = make("section", undefined, "panel");
  simulation.append(
    make("h2", "Сцинтископын туршилтын симуляци"),
    make("p", "Эх үүсвэргүй үед дэлгэц дээр 10 секунд тутамд 1–2 ногоон анивчлал гарна. Эх үүсвэртэй үед бага зэрэг томруулсан дугуй талбайд жижиг цэгүүд тасралтгүй олноор үүснэ: төвдөө маш шигүү, зах руугаа сийрэг байна. Энэ бол сургалтын дүрслэл бөгөөд бодит хэмжилт биш.", "muted")
  );
  const actions = make("div", undefined, "simulation-actions");
  const sourceButton = make("button", "Эх үүсвэр тавих");
  sourceButton.type = "button";
  sourceButton.setAttribute("aria-pressed", "false");
  const clearButton = make("button", "Дэлгэц цэвэрлэх");
  clearButton.type = "button";
  actions.append(sourceButton, clearButton);
  const canvas = make("canvas", undefined, "scintiscope-canvas");
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "Хар дэлгэц дээрх ногоон сцинтилляцийн цэгүүд");
  const status = make("p", "Эх үүсвэргүй · Фоны анивчлал", "muted");
  status.setAttribute("aria-live", "polite");
  simulation.append(actions, canvas, status);
  main.append(simulation);

  const context = canvas.getContext("2d");
  if (!context) {
    status.textContent = "Таны хөтөч canvas дүрслэлийг дэмжихгүй байна.";
    sourceButton.disabled = true;
    clearButton.disabled = true;
    return;
  }

  const flashes = [];
  let width = 0;
  let height = 0;
  let sourceEnabled = false;
  let emissionTimer = 0;
  let animationId = 0;
  const resizeObserver = new ResizeObserver(() => {
    const bounds = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    width = Math.max(bounds.width, 1);
    height = Math.max(bounds.height, 280);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw();
  });

  const addFlash = () => {
    const now = performance.now();
    const count = sourceEnabled ? 28 + Math.floor(Math.random() * 17) : 1 + Math.floor(Math.random() * 2);
    for (let index = 0; index < count; index += 1) {
      const centerX = sourceEnabled ? 0.57 : Math.random() * 0.9 + 0.05;
      const centerY = sourceEnabled ? 0.5 : Math.random() * 0.82 + 0.09;
      const angle = Math.random() * Math.PI * 2;
      const distance = sourceEnabled
        ? Math.min(width, height) * 0.49 * Math.pow(Math.random(), 2.2)
        : 0;
      flashes.push({
        x: Math.max(0.02, Math.min(0.98, centerX + Math.cos(angle) * distance / width)),
        y: Math.max(0.04, Math.min(0.96, centerY + Math.sin(angle) * distance / height)),
        radius: sourceEnabled ? 1.1 + Math.random() * 1.2 : 1.5 + Math.random() * 1.5,
        expiresAt: now + (sourceEnabled ? 2000 + Math.random() * 500 : 900 + Math.random() * 700)
      });
    }
    if (flashes.length > 1800) flashes.splice(0, flashes.length - 1800);
    draw();
    startAnimation();
  };

  function draw() {
    if (!context || !width || !height) return;
    const now = performance.now();
    context.clearRect(0, 0, width, height);
    context.fillStyle = "#000000";
    context.fillRect(0, 0, width, height);
    flashes.forEach(flash => {
      const remaining = flash.expiresAt - now;
      if (remaining <= 0) return;
      context.save();
      context.globalAlpha = Math.min(1, remaining / 350);
      context.fillStyle = "#62ff76";
      context.shadowColor = "#39ff55";
      context.shadowBlur = 10;
      context.beginPath();
      context.arc(flash.x * width, flash.y * height, flash.radius, 0, Math.PI * 2);
      context.fill();
      context.restore();
    });
  }

  function animate() {
    animationId = 0;
    const now = performance.now();
    for (let index = flashes.length - 1; index >= 0; index -= 1) {
      if (flashes[index].expiresAt <= now) flashes.splice(index, 1);
    }
    draw();
    if (flashes.length) animationId = window.requestAnimationFrame(animate);
  }

  function startAnimation() {
    if (!animationId && flashes.length) animationId = window.requestAnimationFrame(animate);
  }

  function scheduleEmission() {
    window.clearTimeout(emissionTimer);
    const delay = sourceEnabled ? 55 + Math.random() * 35 : 10000;
    emissionTimer = window.setTimeout(() => {
      addFlash();
      scheduleEmission();
    }, delay);
  }

  sourceButton.addEventListener("click", () => {
    sourceEnabled = !sourceEnabled;
    sourceButton.textContent = sourceEnabled ? "Эх үүсвэр авах" : "Эх үүсвэр тавих";
    sourceButton.setAttribute("aria-pressed", String(sourceEnabled));
    status.textContent = sourceEnabled
      ? "Эх үүсвэртэй · Цэгүүд нэг хэсэгт олноороо үүсэж байна"
      : "Эх үүсвэргүй · Фоны анивчлал";
    scheduleEmission();
    if (sourceEnabled) addFlash();
  });
  clearButton.addEventListener("click", () => {
    flashes.length = 0;
    draw();
  });
  resizeObserver.observe(canvas);
  scheduleEmission();
  window.addEventListener("pagehide", () => {
    window.clearTimeout(emissionTimer);
    window.cancelAnimationFrame(animationId);
    resizeObserver.disconnect();
  }, { once: true });
}

function renderGeigerSimulation(main) {
  const simulation = make("section", undefined, "panel");
  simulation.append(
    make("h2", "Гейгер тоолуурын ойрын зайн симуляци"),
    make("p", "1980-аад оны шар аналог тоолуурын GM хоолойг хулганаар чирж бүх чиглэлд хөдөлгөнө. Эх үүсвэрт ойртох тусам зүүний заалт болон богино click дууны давтамж нэмэгдэнэ. Сургалтын дүрслэл бөгөөд бодит хэмжилт, дозын тооцоо биш.", "muted")
  );
  const controls = make("div", undefined, "simulation-controls");
  const distanceLabel = make("label", "GM датчикийн эх үүсвэрээс зай");
  const distanceInput = make("input");
  distanceInput.type = "range";
  distanceInput.min = "0";
  distanceInput.max = "100";
  distanceInput.value = "0";
  distanceInput.id = "geiger-distance";
  const distanceOutput = make("output", "Хол");
  distanceOutput.htmlFor = distanceInput.id;
  distanceLabel.append(distanceInput, distanceOutput);
  const soundButton = make("button", "Click дууг асаах");
  soundButton.type = "button";
  soundButton.setAttribute("aria-pressed", "false");
  controls.append(distanceLabel, soundButton);

  const canvas = make("canvas", undefined, "geiger-canvas");
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "1980-аад оны шар Geiger тоолуур, GM датчик ба металл эх үүсвэр ширээн дээр. GM хоолойг хулганаар чирж бүх чиглэлд хөдөлгөнө.");
  const readout = make("p", "Фоны цацраг илэрч байна · 0.2 импульс/сек", "muted");
  readout.setAttribute("aria-live", "polite");
  simulation.append(controls, canvas, readout);
  main.append(simulation);

  const context = canvas.getContext("2d");
  if (!context) {
    readout.textContent = "Таны хөтөч canvas дүрслэлийг дэмжихгүй байна.";
    distanceInput.disabled = true;
    soundButton.disabled = true;
    return;
  }

  let width = 0;
  let height = 0;
  let animationId = 0;
  let eventTimer = 0;
  let lastEventAt = 0;
  let meterRate = 0;
  let clickSoundEnabled = false;
  let tubeDrag = null;
  let tubeOffsetY = 0;
  let audioContext;
  const eventTimes = [];

  const resizeObserver = new ResizeObserver(() => {
    const bounds = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    width = Math.max(bounds.width, 1);
    height = Math.max(bounds.height, 340);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw();
  });

  const getRate = () => {
    const proximity = Number(distanceInput.value) / 100;
    return 0.2 + 199.8 * Math.pow(proximity, 3.2);
  };

  const playClick = () => {
    if (!clickSoundEnabled || !audioContext || audioContext.state !== "running") return;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const now = audioContext.currentTime;
    oscillator.type = "square";
    oscillator.frequency.value = 450 + Math.random() * 300;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.001);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.007);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.009);
  };

  const scheduleEvent = () => {
    window.clearTimeout(eventTimer);
    const rate = getRate();
    const delay = -Math.log(1 - Math.random()) / rate * 1000;
    eventTimer = window.setTimeout(() => {
      const now = performance.now();
      eventTimes.push(now);
      lastEventAt = now;
      playClick();
      draw();
      scheduleEvent();
    }, delay);
  };

  function draw() {
    if (!context || !width || !height) return;
    const now = performance.now();
    while (eventTimes.length && eventTimes[0] < now - 1000) eventTimes.shift();
    meterRate += (Math.max(0.2, eventTimes.length) - meterRate) * 0.12;

    const wallHeight = height * 0.47;
    const tableTop = wallHeight;
    const tableGradient = context.createLinearGradient(0, tableTop, 0, height);
    tableGradient.addColorStop(0, "#7b7162");
    tableGradient.addColorStop(0.12, "#8b7964");
    tableGradient.addColorStop(1, "#65584b");
    context.fillStyle = "#aaa9a4";
    context.fillRect(0, 0, width, height);
    context.fillStyle = tableGradient;
    context.fillRect(0, tableTop, width, height - tableTop);
    context.strokeStyle = "rgba(45, 37, 30, .22)";
    context.lineWidth = 2;
    for (let index = 0; index < 6; index += 1) {
      const y = tableTop + 18 + index * 36;
      context.beginPath();
      context.moveTo(0, y);
      context.bezierCurveTo(width * 0.28, y - 5, width * 0.67, y + 6, width, y - 2);
      context.stroke();
    }

    const scale = Math.min(width / 760, height / 390);
    const sourceX = width * 0.2;
    const tableY = tableTop + (height - tableTop) * 0.61;
    const counterX = width * 0.68;
    const counterY = tableTop + 4 * scale;
    const counterW = width * 0.27;
    const counterH = height * 0.49;
    const proximity = Number(distanceInput.value) / 100;
    const sourceRadius = 31 * scale;
    const tubeLength = Math.max(width * 0.22, 120 * scale);
    const farTubeEnd = width * 0.65;
    const nearTubeEnd = sourceX + sourceRadius + tubeLength + 12 * scale;
    const tubeEndX = farTubeEnd + (nearTubeEnd - farTubeEnd) * proximity;
    const tubeStartX = tubeEndX - tubeLength;
    const probeTipX = tubeStartX;
    const probeBaseY = tableTop + (height - tableTop) * 0.67;
    const probeY = Math.max(8 * scale, Math.min(height - 8 * scale, probeBaseY + tubeOffsetY));

    const drawCapsule = (x, isOpen) => {
      const capsuleWidth = 24 * scale;
      const capsuleHeight = 52 * scale;
      const top = tableY - capsuleHeight;
      context.fillStyle = "rgba(0, 0, 0, .22)";
      context.beginPath();
      context.ellipse(x, tableY + 5 * scale, 18 * scale, 6 * scale, 0, 0, Math.PI * 2);
      context.fill();
      const metal = context.createLinearGradient(x - capsuleWidth / 2, 0, x + capsuleWidth / 2, 0);
      metal.addColorStop(0, "#292d31");
      metal.addColorStop(0.2, "#c8ccce");
      metal.addColorStop(0.42, "#62696e");
      metal.addColorStop(0.68, "#eef0ef");
      metal.addColorStop(1, "#34393d");
      context.fillStyle = metal;
      context.beginPath();
      context.roundRect(x - capsuleWidth / 2, top + 5 * scale, capsuleWidth, capsuleHeight - 4 * scale, 7 * scale);
      context.fill();
      context.strokeStyle = "#25292d";
      context.lineWidth = 1.5 * scale;
      context.stroke();
      context.beginPath();
      context.ellipse(x, top + 5 * scale, capsuleWidth / 2, 5 * scale, 0, 0, Math.PI * 2);
      context.fillStyle = isOpen ? "#202428" : "#b9bec0";
      context.fill();
      context.strokeStyle = "#e0e3e2";
      context.lineWidth = 1.2 * scale;
      context.stroke();
      if (isOpen) {
        context.beginPath();
        context.ellipse(x, top + 5 * scale, 6 * scale, 2.1 * scale, 0, 0, Math.PI * 2);
        context.fillStyle = "#080a0c";
        context.fill();
        context.strokeStyle = "#aeb4b6";
        context.lineWidth = 1 * scale;
        context.stroke();
      } else {
        context.beginPath();
        context.ellipse(x, top + 3 * scale, capsuleWidth / 2 + 1 * scale, 5 * scale, 0, 0, Math.PI * 2);
        context.fillStyle = "#d8dcdd";
        context.fill();
        context.strokeStyle = "#34393d";
        context.lineWidth = 1.2 * scale;
        context.stroke();
        const signX = x;
        const signY = top + 27 * scale;
        const signRadius = 7 * scale;
        context.beginPath();
        context.arc(signX, signY, signRadius + 1.5 * scale, 0, Math.PI * 2);
        context.fillStyle = "#f3d54e";
        context.fill();
        context.strokeStyle = "#28251b";
        context.lineWidth = 1 * scale;
        context.stroke();
        [-Math.PI / 2, Math.PI / 6, 5 * Math.PI / 6].forEach(startAngle => {
          context.beginPath();
          context.arc(signX, signY, signRadius, startAngle + 0.18, startAngle + 0.82);
          context.arc(signX, signY, 2.2 * scale, startAngle + 0.82, startAngle + 0.18, true);
          context.closePath();
          context.fillStyle = "#17191a";
          context.fill();
        });
        context.beginPath();
        context.arc(signX, signY, 1.5 * scale, 0, Math.PI * 2);
        context.fillStyle = "#17191a";
        context.fill();
      }
    };
    drawCapsule(sourceX - 17 * scale, true);
    drawCapsule(sourceX + 18 * scale, false);
    context.fillStyle = "#302b20";
    context.font = `bold ${Math.max(7, 8 * scale)}px system-ui, sans-serif`;
    context.textAlign = "center";
    context.fillText("RADIOACTIVE", sourceX + 18 * scale, tableY + 17 * scale);
    context.textAlign = "start";

    context.fillStyle = "rgba(0, 0, 0, .24)";
    context.beginPath();
    context.ellipse(counterX + counterW * 0.53, counterY + counterH + 10 * scale, counterW * 0.55, 14 * scale, 0, 0, Math.PI * 2);
    context.fill();
    const bodyGradient = context.createLinearGradient(counterX, counterY, counterX + counterW, counterY + counterH);
    bodyGradient.addColorStop(0, "#eed26c");
    bodyGradient.addColorStop(0.5, "#d5ad42");
    bodyGradient.addColorStop(1, "#ad812a");
    context.fillStyle = bodyGradient;
    context.beginPath();
    context.roundRect(counterX, counterY, counterW, counterH, 14 * scale);
    context.fill();
    context.strokeStyle = "#60491f";
    context.lineWidth = 3 * scale;
    context.stroke();

    const meterX = counterX + counterW * 0.5;
    const meterY = counterY + counterH * 0.43;
    const meterRadius = Math.min(counterW * 0.36, counterH * 0.38);
    context.fillStyle = "#35332e";
    context.beginPath();
    context.roundRect(meterX - meterRadius - 10 * scale, meterY - meterRadius - 12 * scale, meterRadius * 2 + 20 * scale, meterRadius * 2 + 32 * scale, 8 * scale);
    context.fill();
    context.fillStyle = "#eee9d6";
    context.beginPath();
    context.arc(meterX, meterY, meterRadius, Math.PI, Math.PI * 2);
    context.lineTo(meterX + meterRadius, meterY + 12 * scale);
    context.lineTo(meterX - meterRadius, meterY + 12 * scale);
    context.closePath();
    context.fill();
    context.strokeStyle = "#25231f";
    context.lineWidth = 1.3 * scale;
    context.stroke();
    for (let tick = 0; tick <= 10; tick += 1) {
      const angle = Math.PI + Math.PI * tick / 10;
      const inner = meterRadius * 0.76;
      const outer = meterRadius * 0.91;
      context.beginPath();
      context.moveTo(meterX + Math.cos(angle) * inner, meterY + Math.sin(angle) * inner);
      context.lineTo(meterX + Math.cos(angle) * outer, meterY + Math.sin(angle) * outer);
      context.strokeStyle = "#28251e";
      context.lineWidth = (tick % 2 === 0 ? 1.6 : 1) * scale;
      context.stroke();
    }
    const needleAngle = Math.PI + Math.PI * Math.min(meterRate, 200) / 200;
    context.beginPath();
    context.moveTo(meterX, meterY);
    context.lineTo(meterX + Math.cos(needleAngle) * meterRadius * 0.78, meterY + Math.sin(needleAngle) * meterRadius * 0.78);
    context.strokeStyle = "#ba3328";
    context.lineWidth = 2.5 * scale;
    context.stroke();
    context.fillStyle = "#38342d";
    context.beginPath();
    context.arc(meterX, meterY, 3 * scale, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#f3e7bd";
    context.font = `bold ${11 * scale}px system-ui, sans-serif`;
    context.fillText("GEIGER-MÜLLER", meterX, counterY + counterH * 0.84);
    context.font = `${9 * scale}px system-ui, sans-serif`;
    context.fillText("IMPULSE / SEC", meterX, counterY + counterH * 0.93);
    const lampX = meterX;
    const lampY = counterY + counterH * 0.72;
    context.beginPath();
    context.arc(lampX, lampY, 5 * scale, 0, Math.PI * 2);
    context.fillStyle = now < lastEventAt + 80 ? "#ff4438" : "#7f211b";
    context.fill();

    context.strokeStyle = "#24272a";
    context.lineWidth = 5 * scale;
    context.beginPath();
    context.moveTo(tubeEndX, probeY);
    context.bezierCurveTo(width * 0.73, probeY + 22 * scale, counterX + 8 * scale, counterY + counterH * 0.85, counterX + 10 * scale, counterY + counterH * 0.7);
    context.stroke();
    const tubeGradient = context.createLinearGradient(0, probeY - 8 * scale, 0, probeY + 8 * scale);
    tubeGradient.addColorStop(0, "#555b5e");
    tubeGradient.addColorStop(0.35, "#d2d3cc");
    tubeGradient.addColorStop(0.65, "#696d6c");
    tubeGradient.addColorStop(1, "#292d30");
    context.fillStyle = tubeGradient;
    context.beginPath();
    context.roundRect(tubeStartX, probeY - 8 * scale, tubeEndX - tubeStartX, 16 * scale, 8 * scale);
    context.fill();
    context.strokeStyle = "#202326";
    context.lineWidth = 1.5 * scale;
    context.stroke();
    context.fillStyle = "#b8b9b4";
    context.beginPath();
    context.ellipse(tubeStartX + 4 * scale, probeY, 4 * scale, 7 * scale, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#403b30";
    context.font = `${10 * scale}px system-ui, sans-serif`;
    context.textAlign = "center";
    context.fillText("GM TUBE", (tubeStartX + tubeEndX) / 2, probeY + 22 * scale);

    context.textAlign = "start";

    if (Math.floor(now / 120) !== Math.floor((now - 16) / 120)) {
      const distancePercent = Number(distanceInput.value);
      distanceOutput.value = distancePercent < 20 ? "Хол" : distancePercent > 80 ? "Маш ойр" : "Ойртуулж байна";
      readout.textContent = `${distancePercent > 80 ? "Эх үүсвэрийн ойролцоо" : "Фоны цацраг илэрч байна"} · ${meterRate.toFixed(1)} импульс/сек`;
    }
  }

  const animate = () => {
    animationId = window.requestAnimationFrame(animate);
    draw();
  };
  distanceInput.addEventListener("input", () => {
    distanceOutput.value = Number(distanceInput.value) < 20 ? "Хол" : Number(distanceInput.value) > 80 ? "Маш ойр" : "Ойртуулж байна";
    window.clearTimeout(eventTimer);
    scheduleEvent();
    draw();
  });
  canvas.addEventListener("pointerdown", event => {
    const bounds = canvas.getBoundingClientRect();
    const pointerX = event.clientX - bounds.left;
    const pointerY = event.clientY - bounds.top;
    const tableTop = height * 0.47;
    const scale = Math.min(width / 760, height / 390);
    const sourceX = width * 0.2;
    const sourceRadius = 31 * scale;
    const tubeLength = Math.max(width * 0.22, 120 * scale);
    const farTubeEnd = width * 0.65;
    const nearTubeEnd = sourceX + sourceRadius + tubeLength + 12 * scale;
    const proximity = Number(distanceInput.value) / 100;
    const tubeEndX = farTubeEnd + (nearTubeEnd - farTubeEnd) * proximity;
    const tubeStartX = tubeEndX - tubeLength;
    const probeBaseY = tableTop + (height - tableTop) * 0.67;
    const probeY = Math.max(8 * scale, Math.min(height - 8 * scale, probeBaseY + tubeOffsetY));
    if (pointerX < tubeStartX - 8 * scale || pointerX > tubeEndX + 8 * scale || Math.abs(pointerY - probeY) > 14 * scale) return;
    tubeDrag = {
      pointerId: event.pointerId,
      startX: pointerX,
      startY: pointerY,
      startProximity: proximity,
      startOffsetY: probeY - probeBaseY,
      baseY: probeBaseY,
      scale,
      travel: farTubeEnd - nearTubeEnd
    };
    canvas.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  canvas.addEventListener("pointermove", event => {
    if (!tubeDrag || event.pointerId !== tubeDrag.pointerId) return;
    const bounds = canvas.getBoundingClientRect();
    const pointerX = event.clientX - bounds.left;
    const pointerY = event.clientY - bounds.top;
    const proximity = Math.max(0, Math.min(1, tubeDrag.startProximity - (pointerX - tubeDrag.startX) / tubeDrag.travel));
    tubeOffsetY = Math.max(
      8 * tubeDrag.scale - tubeDrag.baseY,
      Math.min(height - 8 * tubeDrag.scale - tubeDrag.baseY, tubeDrag.startOffsetY + pointerY - tubeDrag.startY)
    );
    distanceInput.value = String(Math.round(proximity * 100));
    distanceInput.dispatchEvent(new Event("input", { bubbles: true }));
  });
  const stopTubeDrag = event => {
    if (!tubeDrag || event.pointerId !== tubeDrag.pointerId) return;
    tubeDrag = null;
  };
  canvas.addEventListener("pointerup", stopTubeDrag);
  canvas.addEventListener("pointercancel", stopTubeDrag);
  soundButton.addEventListener("click", async () => {
    audioContext ??= new AudioContext();
    if (audioContext.state === "suspended") await audioContext.resume();
    clickSoundEnabled = !clickSoundEnabled;
    soundButton.textContent = clickSoundEnabled ? "Click дууг унтраах" : "Click дууг асаах";
    soundButton.setAttribute("aria-pressed", String(clickSoundEnabled));
    if (clickSoundEnabled) playClick();
  });
  resizeObserver.observe(canvas);
  scheduleEvent();
  animationId = window.requestAnimationFrame(animate);
  window.addEventListener("pagehide", () => {
    window.clearTimeout(eventTimer);
    window.cancelAnimationFrame(animationId);
    resizeObserver.disconnect();
    if (audioContext) audioContext.close();
  }, { once: true });
}

const elementSymbols = "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" ");
const atomicNumbers = new Map(elementSymbols.map((symbol, index) => [symbol, index + 1]));

const decayEnergyData = {
  alpha: {
    "Ac-227": "~5.04 MeV", "Am-241": "~5.486 MeV", "Am-243": "~5.438 MeV",
    "At-211": "~5.982 MeV", "Bi-209": "~3.137 MeV", "Cf-252": "~6.118 MeV",
    "Cm-244": "~5.805 MeV", "Np-237": "~4.959 MeV", "Pa-231": "~5.149 MeV",
    "Po-210": "~5.407 MeV", "Pu-238": "~5.593 MeV", "Pu-239": "~5.245 MeV",
    "Pu-244": "~4.666 MeV", "Ra-226": "~4.871 MeV", "Rn-222": "~5.590 MeV",
    "Th-232": "~4.083 MeV", "U-233": "~4.909 MeV", "U-235": "~4.678 MeV",
    "U-238": "~4.269 MeV", "Am-242m": "~5.50 MeV", "Bk-249": "~5.52 MeV",
    "Fr-223": "~5.43 MeV"
  },
  beta: {
    "C-14": "156 keV дээд энерги", "Cs-137": "~512 keV дээд энерги",
    "Co-60": "~318 keV дээд энерги", "I-131": "~606 keV дээд энерги",
    "K-40": "~1.311 MeV дээд энерги", "Sr-90": "~546 keV дээд энерги",
    "Tc-99": "~294 keV дээд энерги", "Am-242": "~1.0 MeV орчим",
    "Am-242m": "~1.0 MeV орчим", "Bk-249": "~126 keV орчим",
    "Fr-223": "~1.15 MeV орчим", "Ac-227": "~44 keV орчим"
  },
  gamma: {
    "Am-241": "59.5 keV", "Cs-137": "662 keV", "Co-60": "1.17, 1.33 MeV",
    "I-131": "364 keV орчим", "Tc-99m": "140 keV", "Cs-137m": "662 keV"
  }
};

const getDecayEnergyText = (item, type) => {
  if (type === "alpha") {
    const key = item.alphaDecay?.parentSymbol ?? item.symbol.match(/^[A-Z][a-z]?-[0-9]+/)?.[0] ?? item.symbol;
    return decayEnergyData.alpha[key] || "~4–6 MeV альфа бөөм";
  }
  if (type === "beta") {
    const key = item.betaDecay?.parentSymbol ?? item.symbol.match(/([A-Z][a-z]?-[0-9]+)(?:m)?/)?.[1] ?? item.symbol;
    return decayEnergyData.beta[key] || "жишиг β⁻ дээд энерги";
  }
  if (type === "gamma") {
    const key = item.symbol.match(/^[A-Z][a-z]?-[0-9]+(?:m)?/)?.[0] ?? item.symbol;
    return decayEnergyData.gamma[key] || "цацрагийн энерги задралын салаанаас хамаарна";
  }
  return "";
};

function renderAlphaDecaySimulation(main, item) {
  const match = item.symbol.match(/^([A-Z][a-z]?)-(\d+)/);
  if (!match) return;
  const [, symbolElement, massNumberText] = match;
  const parentSymbol = item.alphaDecay?.parentSymbol ?? `${symbolElement}-${massNumberText}`;
  const parentAtomicNumber = item.alphaDecay?.protonCount ?? atomicNumbers.get(symbolElement);
  const massNumber = item.alphaDecay?.massNumber ?? Number(massNumberText);
  if (!parentAtomicNumber || massNumber <= parentAtomicNumber || parentAtomicNumber <= 2 || massNumber <= 4) return;
  const daughterSymbol = elementSymbols[parentAtomicNumber - 3];
  const daughterMassNumber = massNumber - 4;
  const daughterProtons = parentAtomicNumber - 2;
  const daughterNeutrons = daughterMassNumber - daughterProtons;
  const parentNeutrons = massNumber - parentAtomicNumber;
  const gammaEnergy = item.symbol === "Am-241" ? "59.5 keV" : "";
  const daughterName = `${daughterSymbol}-${daughterMassNumber}`;
  const simulation = make("section", undefined, "panel");
  simulation.append(
    make("h2", `${parentSymbol}-ийн альфа задрал`),
    make("p", `Цөмийн бөмбөлгүүдийг өнгөөр ялгана: протон улаан, нейтрон цэнхэр. Задралыг эхлүүлэхэд 2 протон, 2 нейтрон альфа бөөм болон салж, үлдсэн цөм ${daughterName} болно. Гамма долгион нь альфа задралын дараах боломжит цацрагийн салааг бүдүүвчлэн үзүүлнэ${gammaEnergy ? ` (${gammaEnergy})` : ""}; бүх задралд заавал гамма ялгарна гэсэн үг биш.`, "muted")
  );
  const controls = make("div", undefined, "simulation-controls");
  const decayButton = make("button", "Альфа задралыг эхлүүлэх");
  decayButton.type = "button";
  const zoomInButton = make("button", "Zoom +");
  zoomInButton.type = "button";
  const zoomOutButton = make("button", "Zoom −");
  zoomOutButton.type = "button";
  const zoomResetButton = make("button", "100%");
  zoomResetButton.type = "button";
  controls.append(decayButton, zoomInButton, zoomOutButton, zoomResetButton);
  const canvas = make("canvas", undefined, "alpha-decay-canvas");
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", `${parentAtomicNumber} улаан протон, ${parentNeutrons} цэнхэр нейтроноос бүрдсэн ${parentSymbol} цөм альфа бөөм ялгаруулж ${daughterName} болох симуляци`);
  const legend = make("div", undefined, "simulation-legend alpha-decay-legend");
  legend.append(
    make("span", undefined, "alpha-proton-legend"),
    make("span", `Протон · ${parentAtomicNumber} эхэнд, ${daughterProtons} ${daughterName}-д`),
    make("span", undefined, "alpha-neutron-legend"),
    make("span", `Нейтрон · ${parentNeutrons} эхэнд, ${daughterNeutrons} ${daughterName}-д`),
    make("span", undefined, "alpha-gamma-legend"),
    make("span", "Гамма цацраг")
  );
  const alphaEnergyText = getDecayEnergyText(item, "alpha");
  const gammaEnergyText = getDecayEnergyText(item, "gamma");
  const status = make("p", `${parentSymbol} · ${parentAtomicNumber} протон + ${parentNeutrons} нейтрон · α ${alphaEnergyText}${gammaEnergyText !== "цацрагийн энерги задралын салаанаас хамаарна" ? ` · γ ${gammaEnergyText}` : ""}`, "muted");
  status.setAttribute("aria-live", "polite");
  simulation.append(controls, canvas, legend, status);
  main.append(simulation);

  const context = canvas.getContext("2d");
  if (!context) {
    status.textContent = "Таны хөтөч canvas дүрслэлийг дэмжихгүй байна.";
    decayButton.disabled = true;
    return;
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const particles = [];
  const lattice = [];
  for (let x = -6; x <= 6; x += 1) {
    for (let y = -6; y <= 6; y += 1) {
      for (let z = -6; z <= 6; z += 1) {
        lattice.push({ x, y, z, distance: x * x + y * y + z * z });
        lattice.push({
          x: x + 0.5,
          y: y + 0.5,
          z: z + 0.5,
          distance: (x + 0.5) ** 2 + (y + 0.5) ** 2 + (z + 0.5) ** 2
        });
      }
    }
  }
  lattice.sort((a, b) => a.distance - b.distance);
  const nucleusParticles = lattice.slice(0, daughterMassNumber);
  const maxDistance = Math.sqrt(nucleusParticles.at(-1).distance);
  let shuffleSeed = massNumber;
  const random = () => {
    shuffleSeed = (shuffleSeed * 16807) % 2147483647;
    return (shuffleSeed - 1) / 2147483646;
  };
  for (let index = nucleusParticles.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [nucleusParticles[index], nucleusParticles[swapIndex]] = [nucleusParticles[swapIndex], nucleusParticles[index]];
  }
  nucleusParticles.forEach((point, index) => {
    let x = point.x / maxDistance * 0.88 + (random() - 0.5) * 0.18;
    let y = point.y / maxDistance * 0.88 + (random() - 0.5) * 0.18;
    let z = point.z / maxDistance * 0.88 + (random() - 0.5) * 0.18;
    const distance = Math.hypot(x, y, z);
    if (distance > 0.92) {
      const scale = 0.92 / distance;
      x *= scale;
      y *= scale;
      z *= scale;
    }
    particles.push({
      type: index < daughterProtons ? "proton" : "neutron",
      x,
      y,
      z,
      phaseX: random() * Math.PI * 2,
      phaseY: random() * Math.PI * 2,
      phaseZ: random() * Math.PI * 2
    });
  });
  const alphaParticles = [
    { type: "proton", isAlpha: true, x: 0.86, y: -0.045, z: -0.34, phaseX: random() * Math.PI * 2, phaseY: random() * Math.PI * 2, phaseZ: random() * Math.PI * 2 },
    { type: "proton", isAlpha: true, x: 0.95, y: 0.035, z: -0.42, phaseX: random() * Math.PI * 2, phaseY: random() * Math.PI * 2, phaseZ: random() * Math.PI * 2 },
    { type: "neutron", isAlpha: true, x: 0.9, y: 0.045, z: -0.28, phaseX: random() * Math.PI * 2, phaseY: random() * Math.PI * 2, phaseZ: random() * Math.PI * 2 },
    { type: "neutron", isAlpha: true, x: 0.91, y: -0.035, z: -0.48, phaseX: random() * Math.PI * 2, phaseY: random() * Math.PI * 2, phaseZ: random() * Math.PI * 2 }
  ];
  particles.push(...alphaParticles);

  let width = 0;
  let height = 0;
  let phaseStartedAt = 0;
  let decayed = false;
  let zoomScale = 1;
  let animationId = 0;
  let completionTimer = 0;
  const duration = 1600;
  const resizeObserver = new ResizeObserver(() => {
    const bounds = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    width = Math.max(bounds.width, 1);
    height = Math.max(bounds.height, 1);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    window.cancelAnimationFrame(animationId);
    draw(performance.now());
  });

  const drawParticle = (particle, centerX, centerY, radius, now, shiftX = 0, shiftY = 0, wobbleScale = 1) => {
    const depth = 0.82 + (particle.z + 1) * 0.12;
    const wobble = reducedMotion ? 0 : radius * 0.012 * wobbleScale;
    const vibrationSpeed = particle.isAlpha ? 0.22 : 0.07;
    const x = centerX + particle.x * radius + shiftX + Math.sin(now * vibrationSpeed + particle.phaseX) * wobble;
    const y = centerY + particle.y * radius + shiftY + Math.sin(now * vibrationSpeed + particle.phaseY) * wobble;
    const sphereRadius = radius * 0.16 * depth;
    const gradient = context.createRadialGradient(
      x - sphereRadius * 0.38, y - sphereRadius * 0.42, sphereRadius * 0.08,
      x, y, sphereRadius
    );
    if (particle.type === "proton") {
      gradient.addColorStop(0, "#ffb2a7");
      gradient.addColorStop(0.38, "#f04438");
      gradient.addColorStop(1, "#8d151c");
    } else {
      gradient.addColorStop(0, "#b8e3ff");
      gradient.addColorStop(0.38, "#388de0");
      gradient.addColorStop(1, "#153d88");
    }
    context.beginPath();
    context.arc(x, y, sphereRadius, 0, Math.PI * 2);
    context.fillStyle = gradient;
    context.fill();
    context.strokeStyle = particle.type === "proton" ? "rgba(255, 202, 190, .45)" : "rgba(194, 225, 255, .45)";
    context.lineWidth = Math.max(0.6, radius * 0.006);
    context.stroke();
  };

  const drawGamma = (startX, startY, distance, progress) => {
    const amplitude = Math.max(8, height * 0.035);
    const waveLength = Math.max(30, height * 0.12);
    const directionX = Math.SQRT1_2;
    const directionY = -Math.SQRT1_2;
    const endX = startX + distance * progress * directionX;
    const endY = startY + distance * progress * directionY;
    context.save();
    context.strokeStyle = "#e879f9";
    context.shadowColor = "#c026d3";
    context.shadowBlur = 16;
    context.lineWidth = Math.max(2, height * 0.006);
    context.beginPath();
    for (let travelled = 0; travelled <= distance * progress; travelled += 3) {
      const progressX = travelled / waveLength;
      const waveOffset = Math.sin(progressX * Math.PI * 2) * amplitude;
      const x = startX + travelled * directionX + waveOffset * directionY;
      const y = startY + travelled * directionY - waveOffset * directionX;
      if (travelled === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.stroke();
    if (progress >= 1) {
      const arrowBaseX = endX - 10 * directionX;
      const arrowBaseY = endY - 10 * directionY;
      context.beginPath();
      context.moveTo(arrowBaseX - 7, arrowBaseY - 7);
      context.lineTo(endX, endY);
      context.lineTo(arrowBaseX + 7, arrowBaseY + 7);
      context.stroke();
      context.shadowBlur = 0;
      context.fillStyle = "#f0abfc";
      context.font = `600 ${Math.max(12, height * 0.035)}px system-ui, sans-serif`;
      context.fillText(gammaEnergy ? `γ · ${gammaEnergy}` : "γ · боломжит", endX - 90, endY - amplitude - 10);
    }
    context.restore();
  };

  function draw(now) {
    if (!width || !height) return;
    let progress = decayed ? 1 : 0;
    if (phaseStartedAt) {
      progress = reducedMotion ? 1 : Math.min(1, (now - phaseStartedAt) / duration);
      if (progress >= 1) {
        decayed = true;
        phaseStartedAt = 0;
        status.textContent = `${daughterName} · ${daughterProtons} протон + ${daughterNeutrons} нейтрон · α ${alphaEnergyText}${gammaEnergyText !== "цацрагийн энерги задралын салаанаас хамаарна" ? ` · γ ${gammaEnergyText}` : ""} · α 2p + 2n`;
        decayButton.textContent = "Дахин эхлүүлэх";
        decayButton.disabled = false;
      }
    }

    context.clearRect(0, 0, width, height);
    context.fillStyle = "#000000";
    context.fillRect(0, 0, width, height);
    context.save();
    context.translate(width / 2, height / 2);
    context.scale(zoomScale, zoomScale);
    context.translate(-width / 2, -height / 2);

    const radius = Math.min(width * 0.2, height * 0.34);
    const initialX = width * 0.39;
    const centerY = height * 0.53;
    const centerX = initialX;
    const alphaProgress = Math.min(1, progress / 0.36);
    const separation = alphaProgress * Math.min(width * 0.27, radius * 1.65);
    const emissionX = centerX + radius * 0.86;
    const emissionY = centerY;
    const alphaTravel = separation * Math.SQRT1_2;
    const remaining = particles.slice(0, daughterMassNumber).sort((a, b) => a.z - b.z);
    const emitted = particles.slice(daughterMassNumber).sort((a, b) => a.z - b.z);

    if (progress > 0) {
      const gammaProgress = Math.min(1, progress / 0.8);
      drawGamma(emissionX, emissionY, Math.max(0, width - emissionX) * 1.25, gammaProgress);
    }
    context.save();
    context.strokeStyle = "rgba(248, 113, 113, .58)";
    context.shadowColor = "#ef4444";
    context.shadowBlur = 12;
    context.lineWidth = Math.max(2, height * 0.006);
    context.beginPath();
    context.moveTo(emissionX, emissionY);
    context.lineTo(emissionX + alphaTravel, emissionY + alphaTravel);
    context.stroke();
    context.restore();

    context.save();
    context.globalAlpha = 0.18;
    context.fillStyle = "#7dd3fc";
    context.beginPath();
    context.ellipse(centerX, centerY + radius * 0.7, radius * 1.15, radius * 0.3, 0, 0, Math.PI * 2);
    context.fill();
    context.restore();
    remaining.forEach(particle => drawParticle(particle, centerX, centerY, radius, now));
    if (progress === 0) {
      emitted.forEach(particle => drawParticle(particle, centerX, centerY, radius, now));
    } else {
      emitted.forEach(particle => drawParticle(particle, centerX, centerY, radius, now, alphaTravel, alphaTravel, 1 - alphaProgress));
    }

    context.textAlign = "center";
    context.font = `700 ${Math.max(15, height * 0.045)}px system-ui, sans-serif`;
    context.fillStyle = "#e5edf8";
    context.fillText(decayed || progress > 0.55 ? daughterName : parentSymbol, centerX, height * 0.11);
    context.font = `${Math.max(11, height * 0.03)}px system-ui, sans-serif`;
    context.fillStyle = "#bdcbe0";
    context.fillText(decayed || progress > 0.55 ? `${daughterProtons} p + ${daughterNeutrons} n` : `${parentAtomicNumber} p + ${parentNeutrons} n`, centerX, height * 0.17);
    if (alphaProgress > 0.72) {
      context.fillStyle = "#e5edf8";
      context.font = `600 ${Math.max(12, height * 0.033)}px system-ui, sans-serif`;
      context.fillText("α · 2p + 2n", emissionX + alphaTravel, emissionY + alphaTravel + radius * 0.3);
    }
    context.restore();
    context.textAlign = "start";

    if (!reducedMotion) animationId = window.requestAnimationFrame(draw);
  }

  decayButton.addEventListener("click", () => {
    window.cancelAnimationFrame(animationId);
    window.clearTimeout(completionTimer);
    decayed = false;
    phaseStartedAt = reducedMotion ? performance.now() - duration : performance.now();
    status.textContent = `Альфа бөөм цөмөөс салж байна · α ${alphaEnergyText}${gammaEnergyText !== "цацрагийн энерги задралын салаанаас хамаарна" ? ` · γ ${gammaEnergyText}` : ""}`;
    decayButton.textContent = "Задрал явагдаж байна…";
    decayButton.disabled = true;
    animationId = window.requestAnimationFrame(draw);
    completionTimer = window.setTimeout(() => {
      if (phaseStartedAt) {
        window.cancelAnimationFrame(animationId);
        draw(phaseStartedAt + duration);
      }
    }, duration + 100);
  });
  zoomInButton.addEventListener("click", () => {
    zoomScale = Math.min(2, zoomScale + 0.25);
    zoomResetButton.textContent = `${Math.round(zoomScale * 100)}%`;
    draw(performance.now());
  });
  zoomOutButton.addEventListener("click", () => {
    zoomScale = Math.max(0.75, zoomScale - 0.25);
    zoomResetButton.textContent = `${Math.round(zoomScale * 100)}%`;
    draw(performance.now());
  });
  zoomResetButton.addEventListener("click", () => {
    zoomScale = 1;
    zoomResetButton.textContent = "100%";
    draw(performance.now());
  });
  const resumeSimulation = () => {
    if (!document.hidden && phaseStartedAt) draw(performance.now());
  };
  document.addEventListener("visibilitychange", resumeSimulation);
  resizeObserver.observe(canvas);
  if (!reducedMotion) animationId = window.requestAnimationFrame(draw);
  window.addEventListener("pagehide", () => {
    window.cancelAnimationFrame(animationId);
    window.clearTimeout(completionTimer);
    resizeObserver.disconnect();
    document.removeEventListener("visibilitychange", resumeSimulation);
  }, { once: true });
}

function renderBetaDecaySimulation(main, item) {
  const match = item.symbol.match(/([A-Z][a-z]?)-(\d+)/);
  if (!match) return;
  const [, symbolElement, massText] = match;
  const parentSymbol = item.betaDecay?.parentSymbol ?? `${symbolElement}-${massText}`;
  const parentAtomicNumber = item.betaDecay?.protonCount ?? atomicNumbers.get(symbolElement);
  const massNumber = item.betaDecay?.massNumber ?? Number(massText);
  if (!parentAtomicNumber || massNumber <= parentAtomicNumber) return;
  const daughterAtomicNumber = parentAtomicNumber + 1;
  const daughterNeutrons = massNumber - daughterAtomicNumber;
  const daughterSymbol = elementSymbols[daughterAtomicNumber - 1];
  const isCarbon14 = parentSymbol === "C-14";
  const daughterName = item.betaDecay?.daughterSymbol
    ? `${item.betaDecay.daughterSymbol}-${massNumber}`
    : `${daughterSymbol}-${massNumber}`;

  const simulation = make("section", undefined, "panel");
  simulation.append(
    make("h2", `${parentSymbol}-ийн бета-хасах задрал`),
    make("p", `Цөмийн доторх нэг нейтрон протон болж хувирахад жижиг aqua өнгийн электрон (β⁻) цөмөөс хурдан гарна. Массын тоо хэвээр, протоны тоо нэгээр нэмэгдэж охин цөм үүснэ. Нил ягаан гамма долгион нь задралын дараах боломжит гамма цацрагийг сургалтын зориулалтаар харуулна; бодит гамма ялгаралт ба энерги нь изотопын задралын салаанаас хамаардаг${isCarbon14 ? ", харин C-14-ийн үндсэн β⁻ задралд гамма фотон дагалддаггүй." : "."}`, "muted")
  );
  const controls = make("div", undefined, "simulation-controls");
  const decayButton = make("button", "Бета задралыг эхлүүлэх");
  decayButton.type = "button";
  const zoomInButton = make("button", "Zoom +");
  zoomInButton.type = "button";
  const zoomOutButton = make("button", "Zoom −");
  zoomOutButton.type = "button";
  const zoomResetButton = make("button", "100%");
  zoomResetButton.type = "button";
  controls.append(decayButton, zoomInButton, zoomOutButton, zoomResetButton);
  const canvas = make("canvas", undefined, "beta-decay-canvas");
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", `${parentAtomicNumber} протон, ${massNumber - parentAtomicNumber} нейтроноос бүрдсэн ${parentSymbol} цөмөөс жижиг aqua өнгийн бета-хасах электрон гарч ${daughterName} үүсэх симуляци`);
  const legend = make("div", undefined, "simulation-legend beta-decay-legend");
  legend.append(
    make("span", undefined, "alpha-proton-legend"),
    make("span", `Протон · ${parentAtomicNumber} → ${daughterAtomicNumber}`),
    make("span", undefined, "alpha-neutron-legend"),
    make("span", `Нейтрон · ${massNumber - parentAtomicNumber} → ${daughterNeutrons}`),
    make("span", undefined, "beta-electron-legend"),
    make("span", "Бета бөөм · e⁻"),
    make("span", undefined, "alpha-gamma-legend"),
    make("span", isCarbon14 ? "γ · тайлбарын дүрслэл" : "γ · боломжит цацраг")
  );
  const betaEnergyText = getDecayEnergyText(item, "beta");
  const gammaEnergyText = getDecayEnergyText(item, "gamma");
  const status = make("p", `${parentSymbol} · ${parentAtomicNumber} протон + ${massNumber - parentAtomicNumber} нейтрон · β⁻ ${betaEnergyText}${gammaEnergyText !== "цацрагийн энерги задралын салаанаас хамаарна" ? ` · γ ${gammaEnergyText}` : ""}`, "muted");
  status.setAttribute("aria-live", "polite");
  simulation.append(controls, canvas, legend, status);
  main.append(simulation);

  const context = canvas.getContext("2d");
  if (!context) {
    status.textContent = "Таны хөтөч canvas дүрслэлийг дэмжихгүй байна.";
    decayButton.disabled = true;
    return;
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const compactNucleus = isCarbon14;
  const particles = [];
  const lattice = [];
  for (let x = -6; x <= 6; x += 1) {
    for (let y = -6; y <= 6; y += 1) {
      for (let z = -6; z <= 6; z += 1) {
        lattice.push({ x, y, z, distance: x * x + y * y + z * z });
        lattice.push({
          x: x + 0.5,
          y: y + 0.5,
          z: z + 0.5,
          distance: (x + 0.5) ** 2 + (y + 0.5) ** 2 + (z + 0.5) ** 2
        });
      }
    }
  }
  lattice.sort((a, b) => a.distance - b.distance);
  const nucleons = lattice.slice(0, massNumber);
  const maxDistance = Math.sqrt(nucleons.at(-1).distance);
  let seed = massNumber;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let index = nucleons.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [nucleons[index], nucleons[swapIndex]] = [nucleons[swapIndex], nucleons[index]];
  }
  nucleons.forEach((point, index) => {
    const spread = compactNucleus ? 0.3 : 0.88;
    const jitter = compactNucleus ? 0.025 : 0.18;
    let x = point.x / maxDistance * spread + (random() - 0.5) * jitter;
    let y = point.y / maxDistance * spread + (random() - 0.5) * jitter;
    let z = point.z / maxDistance * spread + (random() - 0.5) * jitter;
    const distance = Math.hypot(x, y, z);
    if (distance > 0.92) {
      const scale = 0.92 / distance;
      x *= scale;
      y *= scale;
      z *= scale;
    }
    particles.push({
      type: index < parentAtomicNumber ? "proton" : "neutron",
      x,
      y,
      z,
      phaseX: random() * Math.PI * 2,
      phaseY: random() * Math.PI * 2
    });
  });
  const betaSource = particles
    .map((particle, index) => ({ particle, index }))
    .filter(({ particle }) => particle.type === "neutron")
    .sort((a, b) => b.particle.x - a.particle.x)[0];
  betaSource.particle.betaSource = true;

  let width = 0;
  let height = 0;
  let phaseStartedAt = 0;
  let decayed = false;
  let zoomScale = 1;
  let animationId = 0;
  let completionTimer = 0;
  const duration = 1100;
  const resizeObserver = new ResizeObserver(() => {
    const bounds = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    width = Math.max(bounds.width, 1);
    height = Math.max(bounds.height, 1);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    window.cancelAnimationFrame(animationId);
    draw(performance.now());
  });

  const drawNucleon = (particle, x, y, radius, now, progress) => {
    const converted = particle.betaSource && progress >= 0.35;
    const type = converted ? "proton" : particle.type;
    const wobble = reducedMotion ? 0 : radius * 0.012;
    x += Math.sin(now * 0.07 + particle.phaseX) * wobble;
    y += Math.sin(now * 0.07 + particle.phaseY) * wobble;
    const sphereRadius = radius * (compactNucleus ? 0.22 : 0.16) * (0.82 + (particle.z + 1) * 0.12);
    const gradient = context.createRadialGradient(
      x - sphereRadius * 0.38, y - sphereRadius * 0.42, sphereRadius * 0.08,
      x, y, sphereRadius
    );
    if (type === "proton") {
      gradient.addColorStop(0, "#ffb2a7");
      gradient.addColorStop(0.38, "#f04438");
      gradient.addColorStop(1, "#8d151c");
    } else {
      gradient.addColorStop(0, "#b8e3ff");
      gradient.addColorStop(0.38, "#388de0");
      gradient.addColorStop(1, "#153d88");
    }
    context.beginPath();
    context.arc(x, y, sphereRadius, 0, Math.PI * 2);
    context.fillStyle = gradient;
    context.fill();
    context.strokeStyle = type === "proton" ? "rgba(255, 202, 190, .45)" : "rgba(194, 225, 255, .45)";
    context.lineWidth = Math.max(0.6, radius * 0.006);
    context.stroke();
  };

  function draw(now) {
    if (!width || !height) return;
    let progress = decayed ? 1 : 0;
    if (phaseStartedAt) {
      progress = reducedMotion ? 1 : Math.min(1, (now - phaseStartedAt) / duration);
      if (progress >= 1) {
        decayed = true;
        phaseStartedAt = 0;
        status.textContent = `${daughterName} · ${daughterAtomicNumber} протон + ${daughterNeutrons} нейтрон · β⁻ ${betaEnergyText}${gammaEnergyText !== "цацрагийн энерги задралын салаанаас хамаарна" ? ` · γ ${gammaEnergyText}` : ""}`;
        decayButton.textContent = "Дахин эхлүүлэх";
        decayButton.disabled = false;
      }
    }

    context.clearRect(0, 0, width, height);
    context.fillStyle = "#000000";
    context.fillRect(0, 0, width, height);
    context.save();
    context.translate(width / 2, height / 2);
    context.scale(zoomScale, zoomScale);
    context.translate(-width / 2, -height / 2);

    const radius = Math.min(width * 0.2, height * 0.34);
    const centerX = width * 0.39;
    const centerY = height * 0.53;
    const betaProgress = Math.max(0, Math.min(1, progress / 0.55));
    const emissionX = centerX + betaSource.particle.x * radius;
    const emissionY = centerY + betaSource.particle.y * radius;
    const betaDistance = Math.min(width * 0.38, radius * 2.4) * betaProgress;
    if (progress > 0) {
      const directionX = Math.SQRT1_2;
      const directionY = -Math.SQRT1_2;
      const gammaDistance = Math.min(width * 0.42, radius * 2.8) * Math.min(1, progress / 0.8);
      const waveLength = Math.max(25, radius * 0.42);
      const amplitude = Math.max(5, radius * 0.08);
      context.save();
      context.strokeStyle = "#e879f9";
      context.shadowColor = "#c026d3";
      context.shadowBlur = 12;
      context.lineWidth = Math.max(2, height * 0.005);
      context.beginPath();
      for (let travelled = 0; travelled <= gammaDistance; travelled += 3) {
        const offset = Math.sin(travelled / waveLength * Math.PI * 2) * amplitude;
        const x = emissionX + travelled * directionX + offset * directionY;
        const y = emissionY + travelled * directionY - offset * directionX;
        if (travelled === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.stroke();
      if (progress >= 0.8) {
        const gammaEndX = emissionX + gammaDistance * directionX;
        const gammaEndY = emissionY + gammaDistance * directionY;
        context.shadowBlur = 0;
        context.fillStyle = "#f0abfc";
        context.font = `600 ${Math.max(11, height * 0.03)}px system-ui, sans-serif`;
        context.fillText(isCarbon14 ? "γ · тайлбарын дүрслэл" : "γ · боломжит", gammaEndX - 100, gammaEndY - 12);
      }
      context.restore();
    }
    particles.slice().sort((a, b) => a.z - b.z).forEach(particle => {
      drawNucleon(particle, centerX + particle.x * radius, centerY + particle.y * radius, radius, now, progress);
    });

    if (progress > 0) {
      const electronProgress = Math.max(0, Math.min(1, progress / 0.55));
      const electronX = emissionX + betaDistance * Math.SQRT1_2;
      const electronY = emissionY + betaDistance * Math.SQRT1_2;
      context.save();
      context.strokeStyle = "rgba(45, 240, 218, .55)";
      context.shadowColor = "#2de8d0";
      context.shadowBlur = 12;
      context.lineWidth = Math.max(2, height * 0.005);
      context.beginPath();
      context.moveTo(emissionX, emissionY);
      context.lineTo(electronX, electronY);
      context.stroke();
      context.beginPath();
      context.arc(electronX, electronY, Math.max(3, radius * 0.035), 0, Math.PI * 2);
      context.fillStyle = "#42f5dc";
      context.fill();
      context.strokeStyle = "#b5fff5";
      context.lineWidth = 1.5;
      context.stroke();
      context.restore();
      if (electronProgress > 0.65) {
        context.fillStyle = "#a8fff4";
        context.font = `600 ${Math.max(12, height * 0.033)}px system-ui, sans-serif`;
        context.fillText("β⁻ · e⁻", electronX + 12, electronY + 18);
      }
    }

    context.textAlign = "center";
    context.font = `700 ${Math.max(15, height * 0.045)}px system-ui, sans-serif`;
    context.fillStyle = "#e5edf8";
    context.fillText(decayed || progress > 0.55 ? daughterName : parentSymbol, centerX, height * 0.11);
    context.font = `${Math.max(11, height * 0.03)}px system-ui, sans-serif`;
    context.fillStyle = "#bdcbe0";
    context.fillText(
      decayed || progress > 0.55
        ? `${daughterAtomicNumber} p + ${daughterNeutrons} n`
        : `${parentAtomicNumber} p + ${massNumber - parentAtomicNumber} n`,
      centerX,
      height * 0.17
    );
    context.restore();
    context.textAlign = "start";

    if (!reducedMotion) animationId = window.requestAnimationFrame(draw);
  }

  decayButton.addEventListener("click", () => {
    window.cancelAnimationFrame(animationId);
    window.clearTimeout(completionTimer);
    decayed = false;
    phaseStartedAt = reducedMotion ? performance.now() - duration : performance.now();
    status.textContent = `Нейтрон протон болж байна · β⁻ ${betaEnergyText}${gammaEnergyText !== "цацрагийн энерги задралын салаанаас хамаарна" ? ` · γ ${gammaEnergyText}` : ""}`;
    decayButton.textContent = "Задрал явагдаж байна…";
    decayButton.disabled = true;
    animationId = window.requestAnimationFrame(draw);
    completionTimer = window.setTimeout(() => {
      if (phaseStartedAt) {
        window.cancelAnimationFrame(animationId);
        draw(phaseStartedAt + duration);
      }
    }, duration + 100);
  });
  zoomInButton.addEventListener("click", () => {
    zoomScale = Math.min(2, zoomScale + 0.25);
    zoomResetButton.textContent = `${Math.round(zoomScale * 100)}%`;
    draw(performance.now());
  });
  zoomOutButton.addEventListener("click", () => {
    zoomScale = Math.max(0.75, zoomScale - 0.25);
    zoomResetButton.textContent = `${Math.round(zoomScale * 100)}%`;
    draw(performance.now());
  });
  zoomResetButton.addEventListener("click", () => {
    zoomScale = 1;
    zoomResetButton.textContent = "100%";
    draw(performance.now());
  });
  const resumeSimulation = () => {
    if (!document.hidden && phaseStartedAt) draw(performance.now());
  };
  document.addEventListener("visibilitychange", resumeSimulation);
  resizeObserver.observe(canvas);
  if (!reducedMotion) animationId = window.requestAnimationFrame(draw);
  window.addEventListener("pagehide", () => {
    window.cancelAnimationFrame(animationId);
    window.clearTimeout(completionTimer);
    resizeObserver.disconnect();
    document.removeEventListener("visibilitychange", resumeSimulation);
  }, { once: true });
}

function renderNuclearChainReaction(main) {
  const simulation = make("section", undefined, "panel");
  simulation.append(
    make("h2", "Pu-239 + хурдан нейтрон: цөмийн хуваагдал"),
    make("p", "Зураглал: 94 протон, 145 нейтронотой Pu-239 цөм нэг хурдан нейтроны цохилтоор өдөөгдөж хуваагдана. Хэсэгчилсэн жишээ хуваагдалд Ba-144 (56p + 88n) ба Sr-93 (38p + 55n), 3 хурдан нейтрон болон гамма ялгарах нэг боломжит замыг дүрсэлсэн.", "muted")
  );
  const controls = make("div", undefined, "simulation-controls");
  const startButton = make("button", "Цохилт эхлүүлэх");
  startButton.type = "button";
  const zoomInButton = make("button", "Zoom +");
  zoomInButton.type = "button";
  const zoomOutButton = make("button", "Zoom −");
  zoomOutButton.type = "button";
  const zoomResetButton = make("button", "100%");
  zoomResetButton.type = "button";
  controls.append(startButton, zoomInButton, zoomOutButton, zoomResetButton);
  const canvas = make("canvas", undefined, "fission-canvas");
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "Pu-239 цөмд хурдан нейтрон цохиж хоёр фрагмент, гурван нейтрон ба гамма цацраг гарч буй хуваагдлын симуляци");
  const legend = make("div", undefined, "simulation-legend fission-legend");
  legend.append(
    make("span", undefined, "alpha-proton-legend"), make("span", "Протон"),
    make("span", undefined, "alpha-neutron-legend"), make("span", "Нейтрон"),
    make("span", undefined, "fission-neutron-legend"), make("span", "Чөлөөт хурдан нейтрон"),
    make("span", undefined, "alpha-gamma-legend"), make("span", "Гамма цацраг")
  );
  const status = make("p", "Бэлэн: Pu-239 + n · Урагшлах хурдан нейтрон", "muted");
  status.setAttribute("aria-live", "polite");
  simulation.append(controls, canvas, legend, status);
  main.append(simulation);

  const context = canvas.getContext("2d");
  if (!context) {
    status.textContent = "Таны хөтөч canvas дүрслэлийг дэмжихгүй байна.";
    startButton.disabled = true;
    return;
  }

  let width = 0;
  let height = 0;
  let animationId = 0;
  let phaseStartedAt = 0;
  let zoomScale = 1;
  let completed = false;
  const duration = 3200;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const random = (() => {
    let seed = 239;
    return () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
  })();

  const makeClusterParticles = (count, protonCount, seedOffset, spread) => {
    const particles = [];
    const protonFlags = Array(count).fill(false);
    let protonsPlaced = 0;
    while (protonsPlaced < protonCount) {
      const index = Math.floor(random() * count);
      if (!protonFlags[index]) {
        protonFlags[index] = true;
        protonsPlaced += 1;
      }
    }
    for (let index = 0; index < count; index += 1) {
      const z = random() * 1.8 - 0.9;
      const angle = random() * Math.PI * 2;
      const radius = Math.cbrt(random()) * Math.sqrt(1 - z * z) * spread;
      particles.push({
        type: protonFlags[index] ? "proton" : "neutron",
        x: radius * Math.cos(angle),
        y: radius * Math.sin(angle),
        z,
        phase: random() * Math.PI * 2,
        seedOffset
      });
    }
    return particles;
  };

  const parentParticles = makeClusterParticles(239, 94, 239, 0.68);
  const baParticles = makeClusterParticles(144, 56, 144, 0.62);
  const srParticles = makeClusterParticles(93, 38, 93, 0.60);

  const resizeObserver = new ResizeObserver(() => {
    const bounds = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    width = Math.max(bounds.width, 1);
    height = Math.max(bounds.height, 1);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw(performance.now());
  });

  const drawNucleon = (particle, centerX, centerY, radius, now, vibrationScale = 1) => {
    const wobble = reducedMotion ? 0 : radius * 0.008 * vibrationScale;
    const x = centerX + particle.x * radius + Math.sin(now * 0.08 + particle.phase) * wobble;
    const y = centerY + particle.y * radius + Math.cos(now * 0.08 + particle.phase) * wobble;
    const depth = 0.82 + (particle.z + 1) * 0.12;
    const sphereRadius = radius * 0.13 * depth;
    const gradient = context.createRadialGradient(
      x - sphereRadius * 0.35, y - sphereRadius * 0.4, sphereRadius * 0.08,
      x, y, sphereRadius
    );
    if (particle.type === "proton") {
      gradient.addColorStop(0, "#ffb2a7");
      gradient.addColorStop(0.38, "#f04438");
      gradient.addColorStop(1, "#8d151c");
    } else {
      gradient.addColorStop(0, "#b8e3ff");
      gradient.addColorStop(0.38, "#388de0");
      gradient.addColorStop(1, "#153d88");
    }
    context.beginPath();
    context.arc(x, y, sphereRadius, 0, Math.PI * 2);
    context.fillStyle = gradient;
    context.fill();
  };

  const drawNeutron = (x, y, radius, glow = true) => {
    context.save();
    if (glow) {
      context.shadowColor = "#67e8f9";
      context.shadowBlur = 14;
    }
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fillStyle = "#67e8f9";
    context.fill();
    context.strokeStyle = "#ecfeff";
    context.lineWidth = 1;
    context.stroke();
    context.restore();
  };

  const drawGamma = (startX, startY, distance, progress) => {
    if (progress <= 0) return;
    const directionX = Math.SQRT1_2;
    const directionY = -Math.SQRT1_2;
    const amplitude = Math.max(7, height * 0.025);
    const waveLength = Math.max(24, radiusInDraw * 0.55);
    context.save();
    context.strokeStyle = "#e879f9";
    context.shadowColor = "#c026d3";
    context.shadowBlur = 12;
    context.lineWidth = Math.max(2, height * 0.006);
    context.beginPath();
    const currentDistance = distance * progress;
    for (let travelled = 0; travelled <= currentDistance; travelled += 3) {
      const offset = Math.sin(travelled / waveLength * Math.PI * 2) * amplitude;
      const x = startX + travelled * directionX + offset * directionY;
      const y = startY + travelled * directionY - offset * directionX;
      if (travelled === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.stroke();
    context.restore();
  };

  let radiusInDraw = 120;

  function draw(now) {
    if (!width || !height) return;
    let progress = completed ? 1 : 0;
    if (phaseStartedAt) {
      progress = reducedMotion ? 1 : Math.min(1, (now - phaseStartedAt) / duration);
      if (progress >= 1) {
        completed = true;
        phaseStartedAt = 0;
        startButton.textContent = "Дахин эхлүүлэх";
        startButton.disabled = false;
        status.textContent = "Хуваагдал дууссан · Ba-144 + Sr-93 + 3n + γ · фрагментын кинетик ~168 MeV · 3 хурдан нейтрон · гамма ~хэдэн MeV";
      }
    }

    context.clearRect(0, 0, width, height);
    context.fillStyle = "#000000";
    context.fillRect(0, 0, width, height);
    context.save();
    context.translate(width / 2, height / 2);
    context.scale(zoomScale, zoomScale);
    context.translate(-width / 2, -height / 2);

    const radius = Math.min(width * 0.19, height * 0.33);
    radiusInDraw = radius;
    const centerX = width * 0.48;
    const centerY = height * 0.53;

    const incomingProgress = Math.max(0, Math.min(1, progress / 0.22));
    const incomingX = width * 0.08 + (centerX - radius * 0.95 - width * 0.08) * incomingProgress;
    const incomingY = centerY;

    if (progress < 0.25) {
      drawNeutron(incomingX, incomingY, Math.max(5, radius * 0.035));
      context.fillStyle = "#cbd5e1";
      context.font = `600 ${Math.max(11, height * 0.028)}px system-ui, sans-serif`;
      context.fillText("n · ~2 MeV хурдан нейтрон", Math.max(10, incomingX - 100), incomingY - 18);
    }

    const deformation = Math.max(0, Math.min(1, (progress - 0.22) / 0.16));
    const deformationEase = deformation * deformation * (3 - 2 * deformation);
    const splitProgress = Math.max(0, Math.min(1, (progress - 0.38) / 0.38));
    const splitEase = splitProgress * splitProgress * (3 - 2 * splitProgress);

    if (progress < 0.38) {
      parentParticles.forEach(particle => {
        const stretchedY = particle.y * (1 + deformationEase * 0.72);
        const compressedX = particle.x * (1 - deformationEase * 0.18);
        const neckFactor = Math.abs(particle.y) < 0.18 ? (1 - deformationEase * 0.38) : 1;
        const stretched = {
          ...particle,
          x: compressedX * neckFactor,
          y: stretchedY
        };
        drawNucleon(stretched, centerX, centerY, radius, now, 1);
      });
      context.textAlign = "center";
      context.fillStyle = "#e5edf8";
      context.font = `700 ${Math.max(16, height * 0.045)}px system-ui, sans-serif`;
      context.fillText("Pu-239", centerX, height * 0.10);
      context.font = `${Math.max(11, height * 0.03)}px system-ui, sans-serif`;
      context.fillStyle = "#bdcbe0";
      context.fillText("94p + 145n · суналт", centerX, height * 0.16);
    } else {
      const upperY = centerY - splitEase * radius * 1.12;
      const lowerY = centerY + splitEase * radius * 1.12;

      baParticles.forEach(particle => {
        const upperShape = {
          ...particle,
          y: particle.y * 0.72
        };
        drawNucleon(upperShape, centerX, upperY, radius * 0.72, now, 0.7);
      });
      srParticles.forEach(particle => {
        const lowerShape = {
          ...particle,
          y: particle.y * 0.72
        };
        drawNucleon(lowerShape, centerX, lowerY, radius * 0.66, now, 0.7);
      });

      context.textAlign = "center";
      context.fillStyle = "#e5edf8";
      context.font = `700 ${Math.max(15, height * 0.04)}px system-ui, sans-serif`;
      context.fillText("Ba-144", centerX, upperY - radius * 0.82);
      context.fillText("Sr-93", centerX, lowerY + radius * 1.05);
      context.font = `${Math.max(10, height * 0.028)}px system-ui, sans-serif`;
      context.fillStyle = "#bdcbe0";
      context.fillText("56p + 88n", centerX, upperY - radius * 0.68);
      context.fillText("38p + 55n", centerX, lowerY + radius * 1.18);

      if (splitProgress > 0.1) {
        const neutronProgress = Math.max(0, Math.min(1, (progress - 0.38) / 0.42));
        const neutronPositions = [
          [centerX + radius * 0.05, centerY - radius * 0.95, -0.05, 0.95],
          [centerX + radius * 0.20, centerY - radius * 0.70, 0.75, -0.65],
          [centerX - radius * 0.15, centerY - radius * 0.75, -0.80, -0.60]
        ];
        neutronPositions.forEach(([startX, startY, dx, dy], index) => {
          const distance = radius * 0.95 * neutronProgress;
          drawNeutron(startX + dx * distance, startY + dy * distance, Math.max(4, radius * 0.032));
          if (neutronProgress > 0.75) {
            context.fillStyle = "#67e8f9";
            context.font = `600 ${Math.max(9, height * 0.023)}px system-ui, sans-serif`;
            context.fillText(index === 0 ? "n₁" : index === 1 ? "n₂" : "n₃", startX + dx * distance + 8, startY + dy * distance - 8);
          }
        });

        drawGamma(centerX + radius * 0.45, centerY - radius * 0.35, radius * 2.4, Math.min(1, (progress - 0.40) / 0.38));
      }
    }

    context.restore();
    context.textAlign = "start";

    if (!reducedMotion) animationId = window.requestAnimationFrame(draw);
  }

  startButton.addEventListener("click", () => {
    window.cancelAnimationFrame(animationId);
    completed = false;
    phaseStartedAt = reducedMotion ? performance.now() - duration : performance.now();
    startButton.textContent = "Туршилт явагдаж байна…";
    startButton.disabled = true;
    status.textContent = "Хурдан нейтрон цөмд цохиж байна · нэвтрэх энерги ~2 MeV";
    animationId = window.requestAnimationFrame(draw);
  });
  zoomInButton.addEventListener("click", () => {
    zoomScale = Math.min(2, zoomScale + 0.25);
    zoomResetButton.textContent = `${Math.round(zoomScale * 100)}%`;
    draw(performance.now());
  });
  zoomOutButton.addEventListener("click", () => {
    zoomScale = Math.max(0.75, zoomScale - 0.25);
    zoomResetButton.textContent = `${Math.round(zoomScale * 100)}%`;
    draw(performance.now());
  });
  zoomResetButton.addEventListener("click", () => {
    zoomScale = 1;
    zoomResetButton.textContent = "100%";
    draw(performance.now());
  });

  resizeObserver.observe(canvas);
  if (!reducedMotion) animationId = window.requestAnimationFrame(draw);
  window.addEventListener("pagehide", () => {
    window.cancelAnimationFrame(animationId);
    resizeObserver.disconnect();
  }, { once: true });
}

function renderDetail(main, item) {
  main.append(
    make("h1", item.title),
    make("p", item.category === "isotope" ? "РАДИОНУКЛИДЫН ТОВЧ ЛАВЛАХ" : "ХЭМЖИЛТ БА ТУРШИЛТ")
  );
  const intro = make("p", item.category === "isotope" ? `${item.symbol} · Хагас задрал: ${item.halfLife} · Задрал: ${item.decay}` : item.description, "lead");
  const summary = make("section", undefined, "panel");
  summary.append(make("h2", "Тойм"), intro);
  if (item.category === "isotope") {
    summary.append(make("p", item.info), make("p", item.safety, "muted"));
  } else {
    summary.append(make("h3", "Хэрэгсэл"), renderList(item.materials), make("h3", "Ерөнхий дараалал"), renderList(item.steps, true), make("h3", "Аюулгүй ажиллагаа"), make("p", item.safety));
  }
  const sources = make("section", undefined, "panel");
  sources.append(make("h2", "Эх сурвалж ба цааш унших"));
  const links = make("ul");
  [
    ["https://www.nndc.bnl.gov/nudat3/", "Brookhaven National Laboratory — NuDat 3 (нуклидын өгөгдөл)"],
    ["https://www-nds.iaea.org/relnsd/vcharthtml/VChartHTML.html", "Олон улсын атомын энергийн агентлаг — LiveChart of Nuclides"],
    ["https://www.iaea.org/topics/radiation-protection", "IAEA — Цацрагийн хамгаалалт"]
  ].forEach(([url, label]) => {
    const li = make("li");
    const link = makeLink(url, label);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    li.append(link);
    links.append(li);
  });
  sources.append(links, make("p", "Хагас задралын хугацаа, задралын салаалал болон хэрэглээ нь ойролцоо танилцуулгын мэдээлэл. Нарийн тооцоо, лабораторийн ажилд тухайн нуклидын сүүлийн үнэлэгдсэн өгөгдөл болон мэргэжлийн зааврыг ашиглана.", "muted"));
  main.append(summary);
  if (item.file === "nuclear chain reaction.html" || item.file === "plutonium239.html") renderNuclearChainReaction(main);
  if (item.category === "isotope" && /β⁻|бета-хасах|бета/i.test(item.decay)) renderBetaDecaySimulation(main, item);
  if (item.category === "isotope" && /альфа/i.test(item.decay)) renderAlphaDecaySimulation(main, item);
  if (item.file === "geiger counter.html") renderGeigerSimulation(main);
  if (item.file === "diy scindariscope.html") renderScintiscopeSimulation(main);
  main.append(sources);
}

const page = document.body.dataset.page || "index";
const main = document.querySelector("main");
main.replaceChildren();
const navPages = ["isotopes.html", "detector%20and%20experment.html", "history.html"];
document.querySelectorAll(".site-nav a").forEach((link, index) => {
  if (navPages[index]) link.href = navPages[index];
});
const themeKey = "site-theme";
const themeButton = make("button", undefined, "theme-toggle");
themeButton.type = "button";
themeButton.setAttribute("aria-label", "Өдөр, шөнийн загварыг солих");
const setTheme = theme => {
  document.documentElement.dataset.theme = theme;
  themeButton.textContent = theme === "dark" ? "☀️ Өдрийн горим" : "🌙 Шөнийн горим";
  themeButton.setAttribute("aria-pressed", String(theme === "dark"));
};
const savedTheme = localStorage.getItem(themeKey);
setTheme(savedTheme === "light" || savedTheme === "dark"
  ? savedTheme
  : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeButton.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem(themeKey, nextTheme);
  setTheme(nextTheme);
});
document.querySelector(".site-nav")?.append(themeButton);
const simulationLink = makeLink("cloud%20chamber%20simulation.html", "Симуляци");
document.querySelector(".site-nav")?.insertBefore(simulationLink, themeButton);
if (page === "index") {
  renderHome(main);
} else if (page === "isotopes") {
  document.title = "Радиоизотопууд | Цөмийн физикийн танин мэдэхүй";
  renderIsotopes(main);
} else if (page === "detector and experment") {
  document.title = "Илрүүлэгч ба туршилт | Цөмийн физикийн танин мэдэхүй";
  renderGuides(main);
} else if (page === "history") {
  document.title = "Цацраг идэвхийн түүх | Цөмийн физикийн танин мэдэхүй";
  renderHistory(main);
} else if (page === "cloud chamber simulation") {
  document.title = "Үүлэн камерын симуляци | Цөмийн физикийн танин мэдэхүй";
  renderCloudChamberSimulation(main);
} else {
  const item = allPages.find(entry => entry.file === page);
  if (item) {
    document.title = `${item.title} | Цөмийн физикийн танин мэдэхүй`;
    renderDetail(main, item);
  }
  else main.append(make("section", "Энэ хуудсыг олсонгүй.", "notice"));
}
