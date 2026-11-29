// Sticker Sound Studio — idiomas del panel.
// Copyright (c) 2026 dev.luna.pe (https://dev.luna.pe). Todos los derechos reservados. Licencia doble: ver LICENSE.md.
// El panel se escribe en español; aquí se traduce lo que se muestra (textos y atributos) al idioma elegido.
// El idioma inicial es el del navegador; la persona puede cambiarlo con el selector de la cabecera.
(() => {
  const Creador = (window.Creador = window.Creador || {});

  // Orden de las columnas de cada traducción.
  const COLS = ["en", "pt", "fr", "de", "it", "ru", "tr", "ar", "hi", "id"];
  const LANGS = [
    { code: "es", name: "Español", flag: "es" },
    { code: "en", name: "English", flag: "gb" },
    { code: "pt", name: "Português", flag: "br" },
    { code: "fr", name: "Français", flag: "fr" },
    { code: "de", name: "Deutsch", flag: "de" },
    { code: "it", name: "Italiano", flag: "it" },
    { code: "ru", name: "Русский", flag: "ru" },
    { code: "tr", name: "Türkçe", flag: "tr" },
    { code: "ar", name: "العربية", flag: "sa", rtl: true },
    { code: "hi", name: "हिन्दी", flag: "in" },
    { code: "id", name: "Bahasa Indonesia", flag: "id" },
  ];

  // ------------------------------------------------------------------ textos fijos
  // "español": [en, pt, fr, de, it, ru, tr, ar, hi, id]
  const T = {
    "Inicio (arrastra)": ["Start (drag)", "Início (arraste)", "Début (faites glisser)", "Anfang (ziehen)", "Inizio (trascina)", "Начало (перетащите)", "Başlangıç (sürükleyin)", "البداية (اسحب)", "शुरुआत (खींचें)", "Awal (seret)"],
    "Fin (arrastra)": ["End (drag)", "Fim (arraste)", "Fin (faites glisser)", "Ende (ziehen)", "Fine (trascina)", "Конец (перетащите)", "Bitiş (sürükleyin)", "النهاية (اسحب)", "अंत (खींचें)", "Akhir (seret)"],
    "Reproduce el tramo elegido": ["Play the selected part", "Reproduz o trecho escolhido", "Lit le passage choisi", "Spielt den gewählten Abschnitt ab", "Riproduce il tratto scelto", "Воспроизвести выбранный фрагмент", "Seçilen bölümü oynatır", "تشغيل الجزء المحدد", "चुना हुआ हिस्सा चलाएँ", "Putar bagian yang dipilih"],
    "Reproducir tramo": ["Play part", "Reproduzir trecho", "Lire le passage", "Abschnitt abspielen", "Riproduci tratto", "Воспроизвести фрагмент", "Bölümü oynat", "تشغيل الجزء", "हिस्सा चलाएँ", "Putar bagian"],
    "▶ Final": ["▶ End", "▶ Final", "▶ Fin", "▶ Ende", "▶ Finale", "▶ Конец", "▶ Son", "▶ النهاية", "▶ अंत", "▶ Akhir"],
    "Final": ["End", "Final", "Fin", "Ende", "Finale", "Конец", "Son", "النهاية", "अंत", "Akhir"],
    "Reproduce los últimos 2 segundos del tramo": ["Play the last 2 seconds of the part", "Reproduz os últimos 2 segundos do trecho", "Lit les 2 dernières secondes du passage", "Spielt die letzten 2 Sekunden ab", "Riproduce gli ultimi 2 secondi del tratto", "Воспроизвести последние 2 секунды", "Bölümün son 2 saniyesini oynatır", "تشغيل آخر ثانيتين من الجزء", "हिस्से के आखिरी 2 सेकंड चलाएँ", "Putar 2 detik terakhir"],
    "Haz clic para escuchar desde ahí": ["Click to listen from there", "Clique para ouvir a partir daí", "Cliquez pour écouter à partir d'ici", "Klicken, um ab hier zu hören", "Clicca per ascoltare da lì", "Нажмите, чтобы слушать с этого места", "Oradan dinlemek için tıklayın", "انقر للاستماع من هنا", "वहाँ से सुनने के लिए क्लिक करें", "Klik untuk mendengar dari situ"],
    "Un cuadro antes": ["One frame earlier", "Um quadro antes", "Une image avant", "Ein Bild früher", "Un fotogramma prima", "На кадр раньше", "Bir kare önce", "إطار واحد قبل", "एक फ़्रेम पहले", "Satu bingkai sebelumnya"],
    "Un cuadro después": ["One frame later", "Um quadro depois", "Une image après", "Ein Bild später", "Un fotogramma dopo", "На кадр позже", "Bir kare sonra", "إطار واحد بعد", "एक फ़्रेम बाद", "Satu bingkai sesudahnya"],
    "Un poco antes": ["A bit earlier", "Um pouco antes", "Un peu avant", "Etwas früher", "Un po' prima", "Чуть раньше", "Biraz önce", "قبل قليلًا", "थोड़ा पहले", "Sedikit lebih awal"],
    "Un poco después": ["A bit later", "Um pouco depois", "Un peu après", "Etwas später", "Un po' dopo", "Чуть позже", "Biraz sonra", "بعد قليلًا", "थोड़ा बाद", "Sedikit lebih lambat"],
    "Inicio": ["Start", "Início", "Début", "Anfang", "Inizio", "Начало", "Başlangıç", "البداية", "शुरुआत", "Awal"],
    "Fin": ["End", "Fim", "Fin", "Ende", "Fine", "Конец", "Bitiş", "النهاية", "अंत", "Akhir"],
    "Elegir video, GIF o imagen": ["Choose a video, GIF or image", "Escolher vídeo, GIF ou imagem", "Choisir une vidéo, un GIF ou une image", "Video, GIF oder Bild wählen", "Scegli video, GIF o immagine", "Выбрать видео, GIF или изображение", "Video, GIF veya görsel seçin", "اختر فيديو أو GIF أو صورة", "वीडियो, GIF या इमेज चुनें", "Pilih video, GIF, atau gambar"],
    "Clic, soltar aquí o pegar con ⌘V / Ctrl+V": ["Click, drop here or paste with ⌘V / Ctrl+V", "Clique, solte aqui ou cole com ⌘V / Ctrl+V", "Cliquez, déposez ici ou collez avec ⌘V / Ctrl+V", "Klicken, hier ablegen oder mit ⌘V / Strg+V einfügen", "Clicca, trascina qui o incolla con ⌘V / Ctrl+V", "Нажмите, перетащите сюда или вставьте ⌘V / Ctrl+V", "Tıklayın, buraya bırakın veya ⌘V / Ctrl+V ile yapıştırın", "انقر أو أفلت هنا أو الصق بـ ⌘V / Ctrl+V", "क्लिक करें, यहाँ छोड़ें या ⌘V / Ctrl+V से चिपकाएँ", "Klik, jatuhkan di sini, atau tempel dengan ⌘V / Ctrl+V"],
    "Reproduce la vista previa del sticker con su sonido": ["Play the sticker preview with its sound", "Reproduz a prévia da figurinha com o som", "Lit l'aperçu du sticker avec son son", "Spielt die Sticker-Vorschau mit Ton ab", "Riproduce l'anteprima dello sticker con il suono", "Воспроизвести превью стикера со звуком", "Çıkartma önizlemesini sesiyle oynatır", "تشغيل معاينة الملصق مع صوته", "स्टिकर का पूर्वावलोकन आवाज़ के साथ चलाएँ", "Putar pratinjau stiker dengan suaranya"],
    "Reproducir vista previa": ["Play preview", "Reproduzir prévia", "Lire l'aperçu", "Vorschau abspielen", "Riproduci anteprima", "Воспроизвести превью", "Önizlemeyi oynat", "تشغيل المعاينة", "पूर्वावलोकन चलाएँ", "Putar pratinjau"],
    "Imagen o video": ["Image or video", "Imagem ou vídeo", "Image ou vidéo", "Bild oder Video", "Immagine o video", "Изображение или видео", "Görsel veya video", "صورة أو فيديو", "इमेज या वीडियो", "Gambar atau video"],
    "Sonido del video": ["Video sound", "Som do vídeo", "Son de la vidéo", "Ton des Videos", "Audio del video", "Звук видео", "Videonun sesi", "صوت الفيديو", "वीडियो की आवाज़", "Suara video"],
    "Otro audio": ["Other audio", "Outro áudio", "Autre audio", "Anderes Audio", "Altro audio", "Другой звук", "Başka ses", "صوت آخر", "दूसरा ऑडियो", "Audio lain"],
    "Elegir audio": ["Choose audio", "Escolher áudio", "Choisir un audio", "Audio wählen", "Scegli audio", "Выбрать звук", "Ses seçin", "اختر صوتًا", "ऑडियो चुनें", "Pilih audio"],
    "MP3, M4A, WAV, OGG… o un video del que tomar el sonido": ["MP3, M4A, WAV, OGG… or a video to take the sound from", "MP3, M4A, WAV, OGG… ou um vídeo para usar o som", "MP3, M4A, WAV, OGG… ou une vidéo dont prendre le son", "MP3, M4A, WAV, OGG… oder ein Video als Tonquelle", "MP3, M4A, WAV, OGG… o un video da cui prendere l'audio", "MP3, M4A, WAV, OGG… или видео, из которого взять звук", "MP3, M4A, WAV, OGG… veya sesi alınacak bir video", "MP3 أو M4A أو WAV أو OGG… أو فيديو لأخذ صوته", "MP3, M4A, WAV, OGG… या कोई वीडियो जिसकी आवाज़ लेनी है", "MP3, M4A, WAV, OGG… atau video yang suaranya diambil"],
    "Volumen": ["Volume", "Volume", "Volume", "Lautstärke", "Volume", "Громкость", "Ses düzeyi", "مستوى الصوت", "आवाज़", "Volume"],
    "Entrada suave": ["Fade in", "Entrada suave", "Fondu d'entrée", "Einblenden", "Dissolvenza in entrata", "Плавное начало", "Yumuşak giriş", "تلاشي الدخول", "धीरे शुरू", "Fade in"],
    "Salida suave": ["Fade out", "Saída suave", "Fondu de sortie", "Ausblenden", "Dissolvenza in uscita", "Плавный конец", "Yumuşak çıkış", "تلاشي الخروج", "धीरे खत्म", "Fade out"],
    "Escucha el sonido tal como quedará (con volumen y desvanecido)": ["Hear the sound as it will be (with volume and fades)", "Ouça o som como vai ficar (com volume e transições)", "Écoutez le son tel qu'il sera (volume et fondus)", "So klingt der Ton am Ende (mit Lautstärke und Blenden)", "Ascolta l'audio come sarà (con volume e dissolvenze)", "Послушайте звук таким, каким он будет (с громкостью и затуханием)", "Sesi son hâliyle dinleyin (ses düzeyi ve geçişlerle)", "استمع إلى الصوت كما سيكون (مع مستوى الصوت والتلاشي)", "आवाज़ वैसे सुनें जैसी बनेगी (वॉल्यूम और फ़ेड के साथ)", "Dengar suara seperti hasil akhirnya (dengan volume dan fade)"],
    "Reproducir audio": ["Play audio", "Reproduzir áudio", "Lire l'audio", "Audio abspielen", "Riproduci audio", "Воспроизвести звук", "Sesi oynat", "تشغيل الصوت", "ऑडियो चलाएँ", "Putar audio"],
    "Sonido": ["Sound", "Som", "Son", "Ton", "Audio", "Звук", "Ses", "الصوت", "आवाज़", "Suara"],
    "Volumen y desvanecido": ["Volume and fades", "Volume e transições", "Volume et fondus", "Lautstärke und Blenden", "Volume e dissolvenze", "Громкость и затухание", "Ses düzeyi ve geçişler", "مستوى الصوت والتلاشي", "वॉल्यूम और फ़ेड", "Volume dan fade"],
    "Aquí verás tu sticker mientras lo editas.": ["Your sticker will appear here while you edit it.", "Aqui você verá sua figurinha enquanto edita.", "Votre sticker s'affichera ici pendant que vous le modifiez.", "Hier siehst du deinen Sticker beim Bearbeiten.", "Qui vedrai il tuo sticker mentre lo modifichi.", "Здесь вы увидите стикер во время редактирования.", "Düzenlerken çıkartmanızı burada göreceksiniz.", "سترى ملصقك هنا أثناء تعديله.", "एडिट करते समय आपका स्टिकर यहाँ दिखेगा।", "Stikermu akan tampil di sini saat diedit."],
    "Volver a centrar la imagen": ["Re-center the image", "Centralizar a imagem de novo", "Recentrer l'image", "Bild wieder zentrieren", "Ricentra l'immagine", "Снова отцентрировать изображение", "Görseli yeniden ortala", "إعادة توسيط الصورة", "इमेज को फिर से बीच में करें", "Tengahkan lagi gambar"],
    "Centrar": ["Center", "Centralizar", "Centrer", "Zentrieren", "Centra", "По центру", "Ortala", "توسيط", "बीच में", "Tengahkan"],
    "Arrastra para mover la imagen o el texto.": ["Drag to move the image or the text.", "Arraste para mover a imagem ou o texto.", "Faites glisser pour déplacer l'image ou le texte.", "Ziehen, um Bild oder Text zu verschieben.", "Trascina per spostare l'immagine o il testo.", "Перетаскивайте, чтобы двигать изображение или текст.", "Görseli veya metni taşımak için sürükleyin.", "اسحب لتحريك الصورة أو النص.", "इमेज या टेक्स्ट हिलाने के लिए खींचें।", "Seret untuk memindahkan gambar atau teks."],
    "Agrega un texto con los botones de arriba y escríbelo aquí. Enter = otra línea.": ["Add a text with the buttons above and type it here. Enter = new line.", "Adicione um texto com os botões acima e escreva aqui. Enter = nova linha.", "Ajoutez un texte avec les boutons ci-dessus et tapez-le ici. Entrée = nouvelle ligne.", "Füge oben einen Text hinzu und schreibe ihn hier. Enter = neue Zeile.", "Aggiungi un testo con i pulsanti sopra e scrivilo qui. Invio = nuova riga.", "Добавьте текст кнопками выше и введите его здесь. Enter — новая строка.", "Yukarıdaki düğmelerle metin ekleyip buraya yazın. Enter = yeni satır.", "أضف نصًا بالأزرار أعلاه واكتبه هنا. Enter = سطر جديد.", "ऊपर के बटन से टेक्स्ट जोड़ें और यहाँ लिखें। Enter = नई लाइन।", "Tambahkan teks dengan tombol di atas lalu ketik di sini. Enter = baris baru."],
    "+ Arriba": ["+ Top", "+ Em cima", "+ Haut", "+ Oben", "+ Sopra", "+ Сверху", "+ Üst", "+ أعلى", "+ ऊपर", "+ Atas"],
    "+ Centro": ["+ Middle", "+ Centro", "+ Centre", "+ Mitte", "+ Centro", "+ По центру", "+ Orta", "+ وسط", "+ बीच", "+ Tengah"],
    "+ Abajo": ["+ Bottom", "+ Embaixo", "+ Bas", "+ Unten", "+ Sotto", "+ Снизу", "+ Alt", "+ أسفل", "+ नीचे", "+ Bawah"],
    "Meme (Impact)": ["Meme (Impact)", "Meme (Impact)", "Mème (Impact)", "Meme (Impact)", "Meme (Impact)", "Мем (Impact)", "Mizah (Impact)", "ميم (Impact)", "मीम (Impact)", "Meme (Impact)"],
    "Redondeada": ["Rounded", "Arredondada", "Arrondie", "Abgerundet", "Arrotondato", "Округлый", "Yuvarlak", "مستديرة", "गोल", "Bulat"],
    "A mano": ["Handwritten", "À mão", "Manuscrite", "Handschrift", "A mano", "Рукописный", "El yazısı", "بخط اليد", "हाथ से लिखा", "Tulisan tangan"],
    "Elegante": ["Elegant", "Elegante", "Élégante", "Elegant", "Elegante", "Элегантный", "Zarif", "أنيقة", "सुंदर", "Elegan"],
    "Máquina de escribir": ["Typewriter", "Máquina de escrever", "Machine à écrire", "Schreibmaschine", "Macchina da scrivere", "Печатная машинка", "Daktilo", "آلة كاتبة", "टाइपराइटर", "Mesin ketik"],
    "Moderna": ["Modern", "Moderna", "Moderne", "Modern", "Moderno", "Современный", "Modern", "حديثة", "आधुनिक", "Modern"],
    "Tamaño": ["Size", "Tamanho", "Taille", "Größe", "Dimensione", "Размер", "Boyut", "الحجم", "आकार", "Ukuran"],
    "Sin borde": ["No outline", "Sem borda", "Sans contour", "Ohne Rand", "Senza bordo", "Без обводки", "Kenarlıksız", "بلا حدود", "बिना बॉर्डर", "Tanpa garis tepi"],
    "Borde negro": ["Black outline", "Borda preta", "Contour noir", "Schwarzer Rand", "Bordo nero", "Чёрная обводка", "Siyah kenarlık", "حدود سوداء", "काला बॉर्डर", "Garis tepi hitam"],
    "Borde blanco": ["White outline", "Borda branca", "Contour blanc", "Weißer Rand", "Bordo bianco", "Белая обводка", "Beyaz kenarlık", "حدود بيضاء", "सफ़ेद बॉर्डर", "Garis tepi putih"],
    "Grosor borde": ["Outline width", "Espessura da borda", "Épaisseur du contour", "Randstärke", "Spessore bordo", "Толщина обводки", "Kenarlık kalınlığı", "سُمك الحدود", "बॉर्डर की मोटाई", "Tebal garis tepi"],
    "Giro": ["Rotation", "Rotação", "Rotation", "Drehung", "Rotazione", "Поворот", "Döndürme", "التدوير", "घुमाव", "Rotasi"],
    "Letra": ["Font", "Fonte", "Police", "Schrift", "Carattere", "Шрифт", "Yazı tipi", "الخط", "फ़ॉन्ट", "Huruf"],
    "Color": ["Color", "Cor", "Couleur", "Farbe", "Colore", "Цвет", "Renk", "اللون", "रंग", "Warna"],
    "Contorno": ["Outline", "Contorno", "Contour", "Kontur", "Contorno", "Обводка", "Kontur", "الإطار", "आउटलाइन", "Garis luar"],
    "Sombra": ["Shadow", "Sombra", "Ombre", "Schatten", "Ombra", "Тень", "Gölge", "ظل", "छाया", "Bayangan"],
    "Nuevo texto:": ["New text:", "Novo texto:", "Nouveau texte :", "Neuer Text:", "Nuovo testo:", "Новый текст:", "Yeni metin:", "نص جديد:", "नया टेक्स्ट:", "Teks baru:"],
    "Ajustar": ["Fit", "Ajustar", "Ajuster", "Einpassen", "Adatta", "Вписать", "Sığdır", "ملاءمة", "फ़िट करें", "Sesuaikan"],
    "Se ve toda la imagen; sobra borde transparente": ["The whole image shows; extra transparent border", "A imagem aparece inteira; sobra borda transparente", "Toute l'image est visible ; bord transparent en trop", "Ganzes Bild sichtbar; transparenter Rand bleibt", "Si vede tutta l'immagine; resta un bordo trasparente", "Видно всё изображение; остаются прозрачные поля", "Görselin tamamı görünür; şeffaf kenar kalır", "تظهر الصورة كاملة مع حواف شفافة زائدة", "पूरी इमेज दिखती है; पारदर्शी किनारा बचता है", "Seluruh gambar terlihat; ada sisa tepi transparan"],
    "Recortar": ["Crop", "Cortar", "Recadrer", "Zuschneiden", "Ritaglia", "Обрезать", "Kırp", "قص", "क्रॉप करें", "Pangkas"],
    "Llena el cuadro recortando los bordes": ["Fills the square by cropping the edges", "Preenche o quadro cortando as bordas", "Remplit le carré en rognant les bords", "Füllt das Quadrat, Ränder werden abgeschnitten", "Riempie il riquadro tagliando i bordi", "Заполняет квадрат, обрезая края", "Kenarları kırparak kareyi doldurur", "يملأ المربع بقص الحواف", "किनारे काटकर चौकोर भरता है", "Memenuhi kotak dengan memangkas tepi"],
    "Normal": ["Normal", "Normal", "Normal", "Normal", "Normale", "Обычный", "Normal", "عادي", "सामान्य", "Normal"],
    "Círculo": ["Circle", "Círculo", "Cercle", "Kreis", "Cerchio", "Круг", "Daire", "دائرة", "गोला", "Lingkaran"],
    "Redondo": ["Rounded", "Arredondado", "Arrondi", "Abgerundet", "Arrotondato", "Скруглённый", "Yuvarlatılmış", "مستدير", "गोल कोने", "Membulat"],
    "Corazón": ["Heart", "Coração", "Cœur", "Herz", "Cuore", "Сердце", "Kalp", "قلب", "दिल", "Hati"],
    "Estrella": ["Star", "Estrela", "Étoile", "Stern", "Stella", "Звезда", "Yıldız", "نجمة", "तारा", "Bintang"],
    "Borde": ["Outline", "Borda", "Contour", "Rand", "Bordo", "Обводка", "Kenarlık", "الحدود", "बॉर्डर", "Garis tepi"],
    "no": ["no", "não", "non", "nein", "no", "нет", "yok", "لا", "नहीं", "tidak"],
    "Zoom": ["Zoom", "Zoom", "Zoom", "Zoom", "Zoom", "Масштаб", "Yakınlaştırma", "تكبير", "ज़ूम", "Zoom"],
    "Encuadre": ["Framing", "Enquadramento", "Cadrage", "Bildausschnitt", "Inquadratura", "Кадрирование", "Çerçeveleme", "التأطير", "फ़्रेमिंग", "Pembingkaian"],
    "Forma": ["Shape", "Forma", "Forme", "Form", "Forma", "Форма", "Şekil", "الشكل", "आकृति", "Bentuk"],
    "Borde tipo sticker": ["Sticker-style outline", "Borda de figurinha", "Contour style sticker", "Sticker-Rand", "Bordo stile sticker", "Обводка как у стикера", "Çıkartma tarzı kenarlık", "حدود بنمط الملصقات", "स्टिकर जैसा बॉर्डर", "Garis tepi gaya stiker"],
    "Color del borde": ["Outline color", "Cor da borda", "Couleur du contour", "Randfarbe", "Colore del bordo", "Цвет обводки", "Kenarlık rengi", "لون الحدود", "बॉर्डर का रंग", "Warna garis tepi"],
    "Acercar": ["Zoom in", "Aproximar", "Agrandir", "Vergrößern", "Ingrandisci", "Приблизить", "Yakınlaştır", "تقريب", "पास लाएँ", "Perbesar"],
    "Con zoom, arrastra la vista previa para elegir qué parte se ve.": ["With zoom, drag the preview to choose which part shows.", "Com zoom, arraste a prévia para escolher a parte visível.", "Avec le zoom, faites glisser l'aperçu pour choisir la partie visible.", "Mit Zoom die Vorschau ziehen, um den Ausschnitt zu wählen.", "Con lo zoom, trascina l'anteprima per scegliere la parte visibile.", "При увеличении перетаскивайте превью, чтобы выбрать видимую часть.", "Yakınlaştırınca, görünen kısmı seçmek için önizlemeyi sürükleyin.", "مع التكبير، اسحب المعاينة لاختيار الجزء الظاهر.", "ज़ूम में, दिखने वाला हिस्सा चुनने के लिए पूर्वावलोकन खींचें।", "Saat diperbesar, seret pratinjau untuk memilih bagian yang terlihat."],
    "Ninguno": ["None", "Nenhum", "Aucun", "Keiner", "Nessuno", "Нет", "Yok", "بدون", "कोई नहीं", "Tidak ada"],
    "B/N": ["B&W", "P&B", "N&B", "S/W", "B/N", "Ч/Б", "S/B", "أبيض وأسود", "ब्लैक एंड व्हाइट", "H/P"],
    "Vintage": ["Vintage", "Vintage", "Vintage", "Vintage", "Vintage", "Винтаж", "Vintage", "عتيق", "विंटेज", "Vintage"],
    "Vívido": ["Vivid", "Vívido", "Vif", "Lebhaft", "Vivido", "Яркий", "Canlı", "زاهٍ", "चटक", "Cerah"],
    "Frío": ["Cool", "Frio", "Froid", "Kühl", "Freddo", "Холодный", "Soğuk", "بارد", "ठंडा", "Dingin"],
    "Cálido": ["Warm", "Quente", "Chaud", "Warm", "Caldo", "Тёплый", "Sıcak", "دافئ", "गरम", "Hangat"],
    "Brillo": ["Brightness", "Brilho", "Luminosité", "Helligkeit", "Luminosità", "Яркость", "Parlaklık", "السطوع", "चमक", "Kecerahan"],
    "Contraste": ["Contrast", "Contraste", "Contraste", "Kontrast", "Contrasto", "Контраст", "Kontrast", "التباين", "कंट्रास्ट", "Kontras"],
    "Saturación": ["Saturation", "Saturação", "Saturation", "Sättigung", "Saturazione", "Насыщенность", "Doygunluk", "التشبع", "सैचुरेशन", "Saturasi"],
    "Al revés": ["Reverse", "Ao contrário", "À l'envers", "Rückwärts", "Al contrario", "Наоборот", "Tersine", "عكسي", "उल्टा", "Terbalik"],
    "Ida y vuelta": ["Boomerang", "Ida e volta", "Aller-retour", "Hin und zurück", "Andata e ritorno", "Туда-обратно", "Git-gel", "ذهابًا وإيابًا", "आगे-पीछे", "Bolak-balik"],
    "Velocidad": ["Speed", "Velocidade", "Vitesse", "Geschwindigkeit", "Velocità", "Скорость", "Hız", "السرعة", "गति", "Kecepatan"],
    "Movimiento": ["Motion", "Movimento", "Mouvement", "Bewegung", "Movimento", "Движение", "Hareket", "الحركة", "गति का प्रकार", "Gerakan"],
    "Quitar efectos": ["Remove effects", "Remover efeitos", "Retirer les effets", "Effekte entfernen", "Rimuovi effetti", "Убрать эффекты", "Efektleri kaldır", "إزالة التأثيرات", "इफ़ेक्ट हटाएँ", "Hapus efek"],
    "Filtro": ["Filter", "Filtro", "Filtre", "Filter", "Filtro", "Фильтр", "Filtre", "الفلتر", "फ़िल्टर", "Filter"],
    "Otro emoji…": ["Other emoji…", "Outro emoji…", "Autre emoji…", "Anderes Emoji…", "Altra emoji…", "Другой эмодзи…", "Başka emoji…", "رمز تعبيري آخر…", "दूसरा इमोजी…", "Emoji lain…"],
    "Agregar": ["Add", "Adicionar", "Ajouter", "Hinzufügen", "Aggiungi", "Добавить", "Ekle", "إضافة", "जोड़ें", "Tambah"],
    "Texto": ["Text", "Texto", "Texte", "Text", "Testo", "Текст", "Metin", "النص", "टेक्स्ट", "Teks"],
    "Efectos": ["Effects", "Efeitos", "Effets", "Effekte", "Effetti", "Эффекты", "Efektler", "التأثيرات", "इफ़ेक्ट", "Efek"],
    "Emojis": ["Emojis", "Emojis", "Emojis", "Emojis", "Emoji", "Эмодзи", "Emojiler", "رموز تعبيرية", "इमोजी", "Emoji"],
    "Editar": ["Edit", "Editar", "Modifier", "Bearbeiten", "Modifica", "Редактировать", "Düzenle", "تعديل", "एडिट करें", "Edit"],
    "texto, forma y efectos": ["text, shape and effects", "texto, forma e efeitos", "texte, forme et effets", "Text, Form und Effekte", "testo, forma ed effetti", "текст, форма и эффекты", "metin, şekil ve efektler", "النص والشكل والتأثيرات", "टेक्स्ट, आकृति और इफ़ेक्ट", "teks, bentuk, dan efek"],
    "Que cada uno dure lo suyo": ["Let each one last its own length", "Cada um dura o seu tempo", "Chacun dure sa propre durée", "Jedes läuft seine eigene Länge", "Ognuno dura il suo tempo", "Пусть каждый длится сколько есть", "Her biri kendi süresince sürsün", "كلٌّ بمدته الخاصة", "हर एक अपनी लंबाई तक चले", "Masing-masing sesuai durasinya"],
    "Repetir la animación hasta que acabe el audio": ["Loop the animation until the audio ends", "Repetir a animação até o áudio acabar", "Répéter l'animation jusqu'à la fin de l'audio", "Animation wiederholen, bis das Audio endet", "Ripeti l'animazione finché finisce l'audio", "Повторять анимацию до конца звука", "Ses bitene kadar animasyonu tekrarla", "تكرار الحركة حتى ينتهي الصوت", "ऑडियो खत्म होने तक एनिमेशन दोहराएँ", "Ulangi animasi sampai audio selesai"],
    "Dejar quieto el último cuadro hasta que acabe el audio": ["Hold the last frame until the audio ends", "Manter o último quadro até o áudio acabar", "Figer la dernière image jusqu'à la fin de l'audio", "Letztes Bild halten, bis das Audio endet", "Ferma l'ultimo fotogramma finché finisce l'audio", "Держать последний кадр до конца звука", "Ses bitene kadar son kareyi dondur", "تثبيت الإطار الأخير حتى ينتهي الصوت", "ऑडियो खत्म होने तक आखिरी फ़्रेम रोकें", "Tahan bingkai terakhir sampai audio selesai"],
    "Si duran distinto": ["If lengths differ", "Se durarem diferente", "Si les durées diffèrent", "Bei unterschiedlicher Länge", "Se durano diversamente", "Если длительность разная", "Süreler farklıysa", "إذا اختلفت المدة", "अगर लंबाई अलग हो", "Jika durasinya berbeda"],
    "Calcular opciones": ["Calculate options", "Calcular opções", "Calculer les options", "Optionen berechnen", "Calcola opzioni", "Рассчитать варианты", "Seçenekleri hesapla", "حساب الخيارات", "विकल्प गिनें", "Hitung opsi"],
    "Estima el peso de cada resolución y fps.": ["Estimates the size for each resolution and fps.", "Estima o tamanho de cada resolução e fps.", "Estime le poids de chaque résolution et fps.", "Schätzt die Größe je Auflösung und fps.", "Stima il peso per ogni risoluzione e fps.", "Оценивает размер для каждого разрешения и fps.", "Her çözünürlük ve fps için boyutu tahmin eder.", "يقدّر الحجم لكل دقة ومعدل إطارات.", "हर रेज़ोल्यूशन और fps का साइज़ अनुमान लगाता है।", "Memperkirakan ukuran tiap resolusi dan fps."],
    "cabe": ["fits", "cabe", "tient", "passt", "ci sta", "помещается", "sığar", "مناسب", "फ़िट", "muat"],
    "cabe bajando calidad": ["fits with lower quality", "cabe com menos qualidade", "tient en baissant la qualité", "passt mit weniger Qualität", "ci sta con meno qualità", "помещается со сниженным качеством", "kalite düşürülerek sığar", "مناسب مع جودة أقل", "कम क्वालिटी में फ़िट", "muat dengan kualitas lebih rendah"],
    "✕ supera 1 MB": ["✕ over 1 MB", "✕ passa de 1 MB", "✕ dépasse 1 Mo", "✕ über 1 MB", "✕ supera 1 MB", "✕ больше 1 МБ", "✕ 1 MB'ı aşar", "✕ يتجاوز 1 م.ب", "✕ 1 MB से ज़्यादा", "✕ lebih dari 1 MB"],
    "★ recomendada · KB aprox.": ["★ recommended · approx. KB", "★ recomendada · KB aprox.", "★ recommandée · Ko approx.", "★ empfohlen · ca. KB", "★ consigliata · KB circa", "★ рекомендуется · ≈ КБ", "★ önerilen · yaklaşık KB", "★ موصى به · ك.ب تقريبًا", "★ सुझाया गया · लगभग KB", "★ disarankan · perkiraan KB"],
    "Enviar la imagen como sticker fijo (experimental)": ["Send the image as a still sticker (experimental)", "Enviar a imagem como figurinha estática (experimental)", "Envoyer l'image comme sticker fixe (expérimental)", "Bild als statischen Sticker senden (experimentell)", "Invia l'immagine come sticker statico (sperimentale)", "Отправить изображение как статичный стикер (экспериментально)", "Görseli sabit çıkartma olarak gönder (deneysel)", "إرسال الصورة كملصق ثابت (تجريبي)", "इमेज को स्थिर स्टिकर के रूप में भेजें (प्रायोगिक)", "Kirim gambar sebagai stiker diam (eksperimental)"],
    "Por defecto una imagen se envía como sticker animado de un solo cuadro, que es lo que mejor funciona con sonido.": ["By default an image is sent as a one-frame animated sticker, which works best with sound.", "Por padrão, uma imagem é enviada como figurinha animada de um quadro, o que funciona melhor com som.", "Par défaut, une image est envoyée comme sticker animé d'une seule image, ce qui marche le mieux avec le son.", "Standardmäßig wird ein Bild als animierter Sticker mit einem Bild gesendet; das klappt mit Ton am besten.", "Di default un'immagine viene inviata come sticker animato di un solo fotogramma, che funziona meglio con il suono.", "По умолчанию изображение отправляется как анимированный стикер из одного кадра — так лучше всего работает звук.", "Varsayılan olarak görsel tek kareli hareketli çıkartma olarak gönderilir; sesle en iyi böyle çalışır.", "افتراضيًا تُرسل الصورة كملصق متحرك بإطار واحد، وهذا أفضل ما يعمل مع الصوت.", "डिफ़ॉल्ट रूप से इमेज एक फ़्रेम वाले एनिमेटेड स्टिकर के रूप में जाती है, जो आवाज़ के साथ सबसे अच्छा चलता है।", "Secara bawaan gambar dikirim sebagai stiker animasi satu bingkai, yang paling cocok dengan suara."],
    "Avanzado": ["Advanced", "Avançado", "Avancé", "Erweitert", "Avanzate", "Дополнительно", "Gelişmiş", "متقدم", "एडवांस", "Lanjutan"],
    "Retraso (ms)": ["Delay (ms)", "Atraso (ms)", "Délai (ms)", "Verzögerung (ms)", "Ritardo (ms)", "Задержка (мс)", "Gecikme (ms)", "التأخير (م.ث)", "देरी (ms)", "Jeda (ms)"],
    "Normalmente 0. Si en algún celular el audio va atrasado, la imagen espera este tiempo.": ["Usually 0. If the audio lags on some phone, the image waits this long.", "Normalmente 0. Se em algum celular o áudio atrasar, a imagem espera esse tempo.", "Normalement 0. Si le son est en retard sur un téléphone, l'image attend ce délai.", "Normalerweise 0. Hinkt der Ton auf einem Handy hinterher, wartet das Bild so lange.", "Di solito 0. Se su qualche telefono l'audio è in ritardo, l'immagine aspetta questo tempo.", "Обычно 0. Если на телефоне звук отстаёт, изображение ждёт это время.", "Genelde 0. Bir telefonda ses gecikirse görüntü bu kadar bekler.", "عادةً 0. إذا تأخر الصوت على هاتف ما، تنتظر الصورة هذه المدة.", "आम तौर पर 0। अगर किसी फ़ोन पर आवाज़ पीछे रहे, तो इमेज इतना इंतज़ार करती है।", "Biasanya 0. Jika audio terlambat di suatu ponsel, gambar menunggu selama ini."],
    "Formato": ["Format", "Formato", "Format", "Format", "Formato", "Формат", "Biçim", "التنسيق", "फ़ॉर्मैट", "Format"],
    "Ej.: Mis memes": ["E.g.: My memes", "Ex.: Meus memes", "Ex. : Mes mèmes", "Z. B.: Meine Memes", "Es.: I miei meme", "Напр.: Мои мемы", "Örn.: Mizahlarım", "مثال: ميماتي", "जैसे: मेरे मीम", "Mis.: Meme saya"],
    "Ej.: tu nombre": ["E.g.: your name", "Ex.: seu nome", "Ex. : votre nom", "Z. B.: dein Name", "Es.: il tuo nome", "Напр.: ваше имя", "Örn.: adınız", "مثال: اسمك", "जैसे: आपका नाम", "Mis.: nama kamu"],
    "Crear sticker": ["Create sticker", "Criar figurinha", "Créer le sticker", "Sticker erstellen", "Crea sticker", "Создать стикер", "Çıkartma oluştur", "إنشاء الملصق", "स्टिकर बनाएँ", "Buat stiker"],
    "Cancelar": ["Cancel", "Cancelar", "Annuler", "Abbrechen", "Annulla", "Отмена", "İptal", "إلغاء", "रद्द करें", "Batal"],
    "Vista previa": ["Preview", "Prévia", "Aperçu", "Vorschau", "Anteprima", "Превью", "Önizleme", "المعاينة", "पूर्वावलोकन", "Pratinjau"],
    "▶ Ver y oír juntos": ["▶ See and hear together", "▶ Ver e ouvir juntos", "▶ Voir et écouter ensemble", "▶ Zusammen sehen und hören", "▶ Guarda e ascolta insieme", "▶ Смотреть и слушать вместе", "▶ Birlikte izle ve dinle", "▶ شاهد واستمع معًا", "▶ साथ में देखें और सुनें", "▶ Lihat dan dengar bersama"],
    "Guardar en mi chat (Tú) y abrir Reenviar": ["Save to my chat (You) and open Forward", "Salvar no meu chat (Você) e abrir Encaminhar", "Enregistrer dans ma discussion (Vous) et ouvrir Transférer", "In meinem Chat (Du) speichern und Weiterleiten öffnen", "Salva nella mia chat (Tu) e apri Inoltra", "Сохранить в мой чат (Вы) и открыть «Переслать»", "Sohbetime (Siz) kaydet ve İlet'i aç", "الحفظ في دردشتي (أنت) وفتح إعادة التوجيه", "मेरी चैट (आप) में सेव करें और फ़ॉरवर्ड खोलें", "Simpan ke chat saya (Anda) dan buka Teruskan"],
    "Enviar al chat abierto y abrir Reenviar": ["Send to the open chat and open Forward", "Enviar ao chat aberto e abrir Encaminhar", "Envoyer à la discussion ouverte et ouvrir Transférer", "An den offenen Chat senden und Weiterleiten öffnen", "Invia alla chat aperta e apri Inoltra", "Отправить в открытый чат и открыть «Переслать»", "Açık sohbete gönder ve İlet'i aç", "الإرسال إلى الدردشة المفتوحة وفتح إعادة التوجيه", "खुली चैट में भेजें और फ़ॉरवर्ड खोलें", "Kirim ke chat yang terbuka dan buka Teruskan"],
    "Enviar solo al chat abierto": ["Send only to the open chat", "Enviar só ao chat aberto", "Envoyer seulement à la discussion ouverte", "Nur an den offenen Chat senden", "Invia solo alla chat aperta", "Отправить только в открытый чат", "Yalnızca açık sohbete gönder", "الإرسال إلى الدردشة المفتوحة فقط", "सिर्फ़ खुली चैट में भेजें", "Kirim hanya ke chat yang terbuka"],
    "Enviar": ["Send", "Enviar", "Envoyer", "Senden", "Invia", "Отправить", "Gönder", "إرسال", "भेजें", "Kirim"],
    "Descargar .webp y .ogg": ["Download .webp and .ogg", "Baixar .webp e .ogg", "Télécharger .webp et .ogg", ".webp und .ogg herunterladen", "Scarica .webp e .ogg", "Скачать .webp и .ogg", ".webp ve .ogg indir", "تنزيل ‎.webp و‎.ogg", ".webp और .ogg डाउनलोड करें", "Unduh .webp dan .ogg"],
    "Crear y enviar": ["Create and send", "Criar e enviar", "Créer et envoyer", "Erstellen und senden", "Crea e invia", "Создать и отправить", "Oluştur ve gönder", "إنشاء وإرسال", "बनाएँ और भेजें", "Buat dan kirim"],
    "Paquete": ["Pack", "Pacote", "Pack", "Paket", "Pacchetto", "Набор", "Paket", "الحزمة", "पैक", "Paket"],
    "Autor": ["Author", "Autor", "Auteur", "Autor", "Autore", "Автор", "Yazar", "المؤلف", "लेखक", "Pembuat"],
    "Opcional: WhatsApp los muestra al tocar el sticker. Se recuerdan.": ["Optional: WhatsApp shows them when the sticker is tapped. They are remembered.", "Opcional: o WhatsApp mostra ao tocar na figurinha. Ficam salvos.", "Facultatif : WhatsApp les affiche quand on touche le sticker. Ils sont mémorisés.", "Optional: WhatsApp zeigt sie beim Antippen des Stickers. Sie werden gespeichert.", "Facoltativo: WhatsApp li mostra toccando lo sticker. Vengono ricordati.", "Необязательно: WhatsApp показывает их при нажатии на стикер. Они запоминаются.", "İsteğe bağlı: WhatsApp bunları çıkartmaya dokununca gösterir. Hatırlanır.", "اختياري: يعرضها واتساب عند لمس الملصق. ويتم تذكّرها.", "वैकल्पिक: स्टिकर छूने पर WhatsApp इन्हें दिखाता है। ये याद रखे जाते हैं।", "Opsional: WhatsApp menampilkannya saat stiker diketuk. Akan diingat."],
    "Ocultar el panel": ["Hide the panel", "Ocultar o painel", "Masquer le panneau", "Bereich ausblenden", "Nascondi il pannello", "Скрыть панель", "Paneli gizle", "إخفاء اللوحة", "पैनल छिपाएँ", "Sembunyikan panel"],
    "Limpiar": ["Clear", "Limpar", "Effacer", "Leeren", "Pulisci", "Очистить", "Temizle", "مسح", "साफ़ करें", "Bersihkan"],
    "Borra todo y empieza un sticker nuevo": ["Clear everything and start a new sticker", "Apaga tudo e começa uma nova figurinha", "Efface tout et commence un nouveau sticker", "Alles löschen und einen neuen Sticker beginnen", "Cancella tutto e inizia un nuovo sticker", "Стереть всё и начать новый стикер", "Her şeyi sil ve yeni bir çıkartmaya başla", "امسح كل شيء وابدأ ملصقًا جديدًا", "सब मिटाएँ और नया स्टिकर शुरू करें", "Hapus semua dan mulai stiker baru"],
    "Hecho por dev.luna.pe": ["Made by dev.luna.pe", "Feito por dev.luna.pe", "Créé par dev.luna.pe", "Erstellt von dev.luna.pe", "Creato da dev.luna.pe", "Сделано dev.luna.pe", "dev.luna.pe tarafından", "من صنع dev.luna.pe", "dev.luna.pe द्वारा बनाया गया", "Dibuat oleh dev.luna.pe"],
    "Visitar dev.luna.pe": ["Visit dev.luna.pe", "Visitar dev.luna.pe", "Visiter dev.luna.pe", "dev.luna.pe besuchen", "Visita dev.luna.pe", "Перейти на dev.luna.pe", "dev.luna.pe'yi ziyaret et", "زيارة dev.luna.pe", "dev.luna.pe पर जाएँ", "Kunjungi dev.luna.pe"],
    "Más herramientas": ["More tools", "Mais ferramentas", "Plus d'outils", "Weitere Tools", "Altri strumenti", "Другие инструменты", "Diğer araçlar", "أدوات أخرى", "और टूल", "Alat lainnya"],
    "Más herramientas gratis de dev.luna.pe": ["More free tools from dev.luna.pe", "Mais ferramentas grátis da dev.luna.pe", "Plus d'outils gratuits de dev.luna.pe", "Weitere kostenlose Tools von dev.luna.pe", "Altri strumenti gratuiti di dev.luna.pe", "Другие бесплатные инструменты от dev.luna.pe", "dev.luna.pe'den diğer ücretsiz araçlar", "أدوات مجانية أخرى من dev.luna.pe", "dev.luna.pe के और मुफ़्त टूल", "Alat gratis lainnya dari dev.luna.pe"],
    "Empezar de nuevo": ["Start over", "Começar de novo", "Recommencer", "Neu beginnen", "Ricomincia", "Начать заново", "Baştan başla", "البدء من جديد", "फिर से शुरू करें", "Mulai lagi"],
    "Borra la imagen, el sonido y el texto para empezar otro sticker": ["Clears the image, sound and text to start another sticker", "Apaga a imagem, o som e o texto para começar outra figurinha", "Efface l'image, le son et le texte pour commencer un autre sticker", "Löscht Bild, Ton und Text, um einen neuen Sticker zu beginnen", "Cancella immagine, suono e testo per iniziare un altro sticker", "Стирает картинку, звук и текст, чтобы начать новый стикер", "Başka bir çıkartmaya başlamak için resmi, sesi ve metni siler", "يمسح الصورة والصوت والنص لبدء ملصق آخر", "दूसरा स्टिकर शुरू करने के लिए इमेज, आवाज़ और टेक्स्ट मिटाता है", "Menghapus gambar, suara, dan teks untuk memulai stiker lain"],
    "¿Borrar este sticker?": ["Delete this sticker?", "Apagar esta figurinha?", "Effacer ce sticker ?", "Diesen Sticker löschen?", "Eliminare questo sticker?", "Удалить этот стикер?", "Bu çıkartma silinsin mi?", "حذف هذا الملصق؟", "यह स्टिकर मिटाएँ?", "Hapus stiker ini?"],
    "Sí, borrar": ["Yes, delete", "Sim, apagar", "Oui, effacer", "Ja, löschen", "Sì, elimina", "Да, удалить", "Evet, sil", "نعم، احذف", "हाँ, मिटाएँ", "Ya, hapus"],
    "Crear otro sticker": ["Make another sticker", "Criar outra figurinha", "Créer un autre sticker", "Weiteren Sticker erstellen", "Crea un altro sticker", "Создать ещё стикер", "Başka çıkartma oluştur", "إنشاء ملصق آخر", "एक और स्टिकर बनाएँ", "Buat stiker lain"],
    "Sin sonido": ["No sound", "Sem som", "Sans son", "Ohne Ton", "Senza suono", "Без звука", "Sessiz", "بدون صوت", "बिना आवाज़", "Tanpa suara"],
    "Se crea un sticker normal, sin sonido.": ["A regular sticker is made, without sound.", "Cria-se uma figurinha normal, sem som.", "Un sticker normal est créé, sans son.", "Es wird ein normaler Sticker ohne Ton erstellt.", "Si crea uno sticker normale, senza suono.", "Создаётся обычный стикер без звука.", "Sessiz, normal bir çıkartma oluşturulur.", "يُنشأ ملصق عادي بدون صوت.", "बिना आवाज़ वाला सामान्य स्टिकर बनेगा।", "Stiker biasa dibuat, tanpa suara."],
    "Imagen fija, sin sonido.": ["Still image, no sound.", "Imagem fixa, sem som.", "Image fixe, sans son.", "Standbild, ohne Ton.", "Immagine fissa, senza suono.", "Неподвижное изображение, без звука.", "Sabit görsel, sessiz.", "صورة ثابتة، بدون صوت.", "स्थिर इमेज, बिना आवाज़।", "Gambar diam, tanpa suara."],
    "Descargar .webp": ["Download .webp", "Baixar .webp", "Télécharger .webp", ".webp herunterladen", "Scarica .webp", "Скачать .webp", ".webp indir", "تنزيل ‎.webp", ".webp डाउनलोड करें", "Unduh .webp"],
    "Contraer": ["Collapse", "Recolher", "Réduire", "Einklappen", "Comprimi", "Свернуть", "Daralt", "طي", "छोटा करें", "Ciutkan"],
    "Diagnóstico": ["Diagnostics", "Diagnóstico", "Diagnostic", "Diagnose", "Diagnostica", "Диагностика", "Tanılama", "التشخيص", "जाँच", "Diagnostik"],
    "para WhatsApp · todo se procesa en tu navegador": ["for WhatsApp · everything is processed in your browser", "para WhatsApp · tudo é processado no seu navegador", "pour WhatsApp · tout est traité dans votre navigateur", "für WhatsApp · alles wird in deinem Browser verarbeitet", "per WhatsApp · tutto viene elaborato nel tuo browser", "для WhatsApp · всё обрабатывается в вашем браузере", "WhatsApp için · her şey tarayıcınızda işlenir", "لواتساب · تتم المعالجة كلها في متصفحك", "WhatsApp के लिए · सब कुछ आपके ब्राउज़र में होता है", "untuk WhatsApp · semua diproses di browser Anda"],
    "© 2026 dev.luna.pe · Gratis para uso no comercial; uso comercial con licencia de dev.luna.pe · Extensión no oficial, sin afiliación con WhatsApp ni Meta.": [
      "© 2026 dev.luna.pe · Free for non-commercial use; commercial use requires a license from dev.luna.pe · Unofficial extension, not affiliated with WhatsApp or Meta.",
      "© 2026 dev.luna.pe · Grátis para uso não comercial; uso comercial com licença de dev.luna.pe · Extensão não oficial, sem afiliação com WhatsApp ou Meta.",
      "© 2026 dev.luna.pe · Gratuit pour un usage non commercial ; usage commercial sous licence de dev.luna.pe · Extension non officielle, sans lien avec WhatsApp ni Meta.",
      "© 2026 dev.luna.pe · Kostenlos für nicht-kommerzielle Nutzung; kommerzielle Nutzung mit Lizenz von dev.luna.pe · Inoffizielle Erweiterung, nicht mit WhatsApp oder Meta verbunden.",
      "© 2026 dev.luna.pe · Gratis per uso non commerciale; uso commerciale con licenza di dev.luna.pe · Estensione non ufficiale, non affiliata a WhatsApp né a Meta.",
      "© 2026 dev.luna.pe · Бесплатно для некоммерческого использования; коммерческое — по лицензии dev.luna.pe · Неофициальное расширение, не связано с WhatsApp и Meta.",
      "© 2026 dev.luna.pe · Ticari olmayan kullanım için ücretsiz; ticari kullanım dev.luna.pe lisansıyla · Resmî olmayan uzantı; WhatsApp veya Meta ile bağlantısı yoktur.",
      "© 2026 dev.luna.pe · مجاني للاستخدام غير التجاري؛ الاستخدام التجاري بترخيص من dev.luna.pe · إضافة غير رسمية ولا ترتبط بواتساب أو Meta.",
      "© 2026 dev.luna.pe · गैर-व्यावसायिक उपयोग के लिए मुफ़्त; व्यावसायिक उपयोग dev.luna.pe के लाइसेंस से · अनौपचारिक एक्सटेंशन, WhatsApp या Meta से संबद्ध नहीं।",
      "© 2026 dev.luna.pe · Gratis untuk penggunaan nonkomersial; penggunaan komersial dengan lisensi dev.luna.pe · Ekstensi tidak resmi, tidak berafiliasi dengan WhatsApp atau Meta."],
    "Sticker Sound Studio – para WhatsApp": ["Sticker Sound Studio – for WhatsApp", "Sticker Sound Studio – para WhatsApp", "Sticker Sound Studio – pour WhatsApp", "Sticker Sound Studio – für WhatsApp", "Sticker Sound Studio – per WhatsApp", "Sticker Sound Studio – для WhatsApp", "Sticker Sound Studio – WhatsApp için", "Sticker Sound Studio – لواتساب", "Sticker Sound Studio – WhatsApp के लिए", "Sticker Sound Studio – untuk WhatsApp"],
    "Stickers": ["Stickers", "Figurinhas", "Stickers", "Sticker", "Sticker", "Стикеры", "Çıkartmalar", "ملصقات", "स्टिकर", "Stiker"],
    "Quitar": ["Remove", "Remover", "Retirer", "Entfernen", "Rimuovi", "Убрать", "Kaldır", "إزالة", "हटाएँ", "Hapus"],
    "TU TEXTO": ["YOUR TEXT", "SEU TEXTO", "VOTRE TEXTE", "DEIN TEXT", "IL TUO TESTO", "ВАШ ТЕКСТ", "METNİNİZ", "نصّك", "आपका टेक्स्ट", "TEKSMU"],
    "Elige la imagen o el video y el sonido.": ["Choose the image or video and the sound.", "Escolha a imagem ou o vídeo e o som.", "Choisissez l'image ou la vidéo et le son.", "Wähle Bild oder Video und den Ton.", "Scegli l'immagine o il video e l'audio.", "Выберите изображение или видео и звук.", "Görseli veya videoyu ve sesi seçin.", "اختر الصورة أو الفيديو والصوت.", "इमेज या वीडियो और आवाज़ चुनें।", "Pilih gambar atau video dan suaranya."],
    "Falta el sonido.": ["The sound is missing.", "Falta o som.", "Il manque le son.", "Der Ton fehlt.", "Manca l'audio.", "Не выбран звук.", "Ses eksik.", "الصوت غير موجود.", "आवाज़ नहीं चुनी गई।", "Suara belum ada."],
    "Empiezan juntos y cada uno termina a su tiempo.": ["They start together and each ends on its own.", "Começam juntos e cada um termina no seu tempo.", "Ils commencent ensemble et chacun finit à son rythme.", "Sie starten zusammen, jedes endet für sich.", "Iniziano insieme e ognuno finisce a suo tempo.", "Начинаются вместе, каждый заканчивается в своё время.", "Birlikte başlar, her biri kendi zamanında biter.", "يبدآن معًا وينتهي كل منهما في وقته.", "दोनों साथ शुरू होते हैं और अपने समय पर खत्म होते हैं।", "Mulai bersamaan dan selesai masing-masing."],
    "Automático: 512 px · 15 fps, con la mejor calidad que quepa.": ["Automatic: 512 px · 15 fps, at the best quality that fits.", "Automático: 512 px · 15 fps, com a melhor qualidade que couber.", "Automatique : 512 px · 15 fps, avec la meilleure qualité possible.", "Automatisch: 512 px · 15 fps, mit der besten passenden Qualität.", "Automatico: 512 px · 15 fps, con la migliore qualità che ci sta.", "Авто: 512 px · 15 fps, с лучшим подходящим качеством.", "Otomatik: 512 px · 15 fps, sığan en iyi kaliteyle.", "تلقائي: 512 بكسل · 15 إطارًا/ث، بأفضل جودة ممكنة.", "अपने-आप: 512 px · 15 fps, फ़िट होने वाली सबसे अच्छी क्वालिटी में।", "Otomatis: 512 px · 15 fps, dengan kualitas terbaik yang muat."],
    "peso": ["size", "tamanho", "poids", "Größe", "peso", "размер", "boyut", "الحجم", "साइज़", "ukuran"],
    "Ninguna combinación cabe en 1 MB: acorta el tramo.": ["No combination fits in 1 MB: shorten the part.", "Nenhuma combinação cabe em 1 MB: encurte o trecho.", "Aucune combinaison ne tient dans 1 Mo : raccourcissez le passage.", "Keine Kombination passt in 1 MB: Abschnitt kürzen.", "Nessuna combinazione sta in 1 MB: accorcia il tratto.", "Ни один вариант не помещается в 1 МБ: сократите фрагмент.", "Hiçbir seçenek 1 MB'a sığmıyor: bölümü kısaltın.", "لا يوجد خيار يتسع في 1 م.ب: قصّر الجزء.", "कोई विकल्प 1 MB में फ़िट नहीं: हिस्सा छोटा करें।", "Tidak ada kombinasi yang muat 1 MB: perpendek bagian."],
    "Primero elige la imagen o el video.": ["First choose the image or video.", "Primeiro escolha a imagem ou o vídeo.", "Choisissez d'abord l'image ou la vidéo.", "Wähle zuerst Bild oder Video.", "Prima scegli l'immagine o il video.", "Сначала выберите изображение или видео.", "Önce görseli veya videoyu seçin.", "اختر الصورة أو الفيديو أولًا.", "पहले इमेज या वीडियो चुनें।", "Pilih gambar atau video dulu."],
    "Se usa el sonido del mismo tramo del video.": ["The sound from the same part of the video is used.", "Usa o som do mesmo trecho do vídeo.", "Le son du même passage de la vidéo est utilisé.", "Es wird der Ton desselben Videoabschnitts verwendet.", "Si usa l'audio dello stesso tratto del video.", "Используется звук того же фрагмента видео.", "Videonun aynı bölümünün sesi kullanılır.", "يُستخدم صوت الجزء نفسه من الفيديو.", "वीडियो के उसी हिस्से की आवाज़ इस्तेमाल होती है।", "Suara dari bagian video yang sama digunakan."],
    "Este video no tiene sonido: elige un audio.": ["This video has no sound: choose an audio file.", "Este vídeo não tem som: escolha um áudio.", "Cette vidéo n'a pas de son : choisissez un audio.", "Dieses Video hat keinen Ton: Wähle ein Audio.", "Questo video non ha audio: scegli un file audio.", "В этом видео нет звука: выберите аудио.", "Bu videoda ses yok: bir ses seçin.", "هذا الفيديو بلا صوت: اختر ملفًا صوتيًا.", "इस वीडियो में आवाज़ नहीं है: कोई ऑडियो चुनें।", "Video ini tidak bersuara: pilih audio."],
    "El sonido del video también cambia de velocidad (y de tono).": ["The video's sound also changes speed (and pitch).", "O som do vídeo também muda de velocidade (e de tom).", "Le son de la vidéo change aussi de vitesse (et de hauteur).", "Der Videoton ändert auch Tempo (und Tonhöhe).", "Anche l'audio del video cambia velocità (e tono).", "Звук видео тоже меняет скорость (и высоту).", "Videonun sesinin de hızı (ve perdesi) değişir.", "تتغير سرعة صوت الفيديو أيضًا (وطبقته).", "वीडियो की आवाज़ की गति (और पिच) भी बदलती है।", "Suara video juga berubah kecepatan (dan nadanya)."],
    "Algo cambió: vuelve a calcular.": ["Something changed: calculate again.", "Algo mudou: calcule de novo.", "Quelque chose a changé : recalculez.", "Etwas hat sich geändert: neu berechnen.", "Qualcosa è cambiato: ricalcola.", "Что-то изменилось: пересчитайте.", "Bir şey değişti: yeniden hesaplayın.", "تغيّر شيء ما: احسب مجددًا.", "कुछ बदला है: फिर से गिनें।", "Ada yang berubah: hitung ulang."],
    "✓ Sticker creado": ["✓ Sticker created", "✓ Figurinha criada", "✓ Sticker créé", "✓ Sticker erstellt", "✓ Sticker creato", "✓ Стикер создан", "✓ Çıkartma oluşturuldu", "✓ تم إنشاء الملصق", "✓ स्टिकर बन गया", "✓ Stiker dibuat"],
    "Crear de nuevo con los cambios": ["Create again with the changes", "Criar de novo com as mudanças", "Recréer avec les modifications", "Mit den Änderungen neu erstellen", "Ricrea con le modifiche", "Создать заново с изменениями", "Değişikliklerle yeniden oluştur", "أعد الإنشاء بالتغييرات", "बदलावों के साथ फिर बनाएँ", "Buat ulang dengan perubahan"],
    "Cambiaste algo: vuelve a crear el sticker antes de enviarlo.": ["You changed something: create the sticker again before sending it.", "Você mudou algo: crie a figurinha de novo antes de enviar.", "Vous avez modifié quelque chose : recréez le sticker avant de l'envoyer.", "Du hast etwas geändert: Erstelle den Sticker vor dem Senden neu.", "Hai cambiato qualcosa: ricrea lo sticker prima di inviarlo.", "Вы что-то изменили: создайте стикер заново перед отправкой.", "Bir şeyi değiştirdiniz: göndermeden önce çıkartmayı yeniden oluşturun.", "غيّرت شيئًا: أعد إنشاء الملصق قبل إرساله.", "आपने कुछ बदला है: भेजने से पहले स्टिकर फिर से बनाएँ।", "Kamu mengubah sesuatu: buat ulang stiker sebelum mengirim."],
    "WhatsApp Web aún está cargando…": ["WhatsApp Web is still loading…", "O WhatsApp Web ainda está carregando…", "WhatsApp Web est encore en cours de chargement…", "WhatsApp Web lädt noch…", "WhatsApp Web si sta ancora caricando…", "WhatsApp Web ещё загружается…", "WhatsApp Web hâlâ yükleniyor…", "لا يزال واتساب ويب قيد التحميل…", "WhatsApp Web अभी लोड हो रहा है…", "WhatsApp Web masih memuat…"],
    "Abre un chat o elige «Guardar en mi chat».": ["Open a chat or choose “Save to my chat”.", "Abra um chat ou escolha “Salvar no meu chat”.", "Ouvrez une discussion ou choisissez « Enregistrer dans ma discussion ».", "Öffne einen Chat oder wähle „In meinem Chat speichern“.", "Apri una chat o scegli «Salva nella mia chat».", "Откройте чат или выберите «Сохранить в мой чат».", "Bir sohbet açın veya “Sohbetime kaydet”i seçin.", "افتح دردشة أو اختر «الحفظ في دردشتي».", "कोई चैट खोलें या “मेरी चैट में सेव करें” चुनें।", "Buka chat atau pilih “Simpan ke chat saya”."],
    "Se guarda en tu chat y eliges a quién reenviarlo.": ["It's saved to your chat and you choose who to forward it to.", "Fica salva no seu chat e você escolhe para quem encaminhar.", "Il est enregistré dans votre discussion et vous choisissez à qui le transférer.", "Er wird in deinem Chat gespeichert, und du wählst, an wen du ihn weiterleitest.", "Viene salvato nella tua chat e scegli a chi inoltrarlo.", "Сохраняется в ваш чат, и вы выбираете, кому переслать.", "Sohbetinize kaydedilir ve kime ileteceğinizi seçersiniz.", "يُحفظ في دردشتك وتختار لمن تعيد توجيهه.", "यह आपकी चैट में सेव होता है और आप चुनते हैं किसे फ़ॉरवर्ड करना है।", "Disimpan di chat Anda dan Anda memilih ke siapa diteruskan."],
    "Sticker con sonido del iPhone · listo para enviar": ["Sticker with sound from iPhone · ready to send", "Figurinha com som do iPhone · pronta para enviar", "Sticker avec son depuis l'iPhone · prêt à envoyer", "Sticker mit Ton vom iPhone · bereit zum Senden", "Sticker con audio dall'iPhone · pronto da inviare", "Стикер со звуком с iPhone · готов к отправке", "iPhone'dan sesli çıkartma · gönderilmeye hazır", "ملصق بصوت من iPhone · جاهز للإرسال", "iPhone से आवाज़ वाला स्टिकर · भेजने के लिए तैयार", "Stiker bersuara dari iPhone · siap dikirim"],
    "Listo: revisa la vista previa y envíalo.": ["Done: check the preview and send it.", "Pronto: confira a prévia e envie.", "C'est prêt : vérifiez l'aperçu et envoyez-le.", "Fertig: Vorschau prüfen und senden.", "Fatto: controlla l'anteprima e invialo.", "Готово: проверьте превью и отправьте.", "Hazır: önizlemeye bakıp gönderin.", "تم: راجع المعاينة وأرسله.", "तैयार: पूर्वावलोकन देखें और भेजें।", "Selesai: cek pratinjau lalu kirim."],
    "Leyendo…": ["Reading…", "Lendo…", "Lecture…", "Wird gelesen…", "Lettura…", "Чтение…", "Okunuyor…", "جارٍ القراءة…", "पढ़ा जा रहा है…", "Membaca…"],
    "Pausar": ["Pause", "Pausar", "Pause", "Pause", "Pausa", "Пауза", "Duraklat", "إيقاف مؤقت", "रोकें", "Jeda"],
    "Reproducir video": ["Play video", "Reproduzir vídeo", "Lire la vidéo", "Video abspielen", "Riproduci video", "Воспроизвести видео", "Videoyu oynat", "تشغيل الفيديو", "वीडियो चलाएँ", "Putar video"],
    "Cancelado.": ["Canceled.", "Cancelado.", "Annulé.", "Abgebrochen.", "Annullato.", "Отменено.", "İptal edildi.", "تم الإلغاء.", "रद्द किया गया।", "Dibatalkan."],
    "Guardado. Elige en el diálogo a quién reenviarlo.": ["Saved. Choose in the dialog who to forward it to.", "Salvo. Escolha na janela para quem encaminhar.", "Enregistré. Choisissez dans la fenêtre à qui le transférer.", "Gespeichert. Wähle im Dialog, an wen du ihn weiterleitest.", "Salvato. Scegli nella finestra a chi inoltrarlo.", "Сохранено. Выберите в окне, кому переслать.", "Kaydedildi. Pencerede kime ileteceğinizi seçin.", "تم الحفظ. اختر في النافذة لمن تعيد توجيهه.", "सेव हो गया। डायलॉग में चुनें किसे फ़ॉरवर्ड करना है।", "Tersimpan. Pilih di dialog ke siapa diteruskan."],
    "No se cargó la conexión con WhatsApp.": ["The connection with WhatsApp didn't load.", "A conexão com o WhatsApp não carregou.", "La connexion avec WhatsApp n'a pas été chargée.", "Die Verbindung zu WhatsApp wurde nicht geladen.", "La connessione con WhatsApp non è stata caricata.", "Не удалось загрузить связь с WhatsApp.", "WhatsApp bağlantısı yüklenmedi.", "لم يتم تحميل الاتصال بواتساب.", "WhatsApp से कनेक्शन लोड नहीं हुआ।", "Koneksi dengan WhatsApp tidak dimuat."],

    // Mensajes del motor (media.js) y de WhatsApp (whatsapp.js)
    "El navegador no devolvió un WebP válido": ["The browser didn't return a valid WebP", "O navegador não devolveu um WebP válido", "Le navigateur n'a pas renvoyé un WebP valide", "Der Browser hat kein gültiges WebP geliefert", "Il browser non ha restituito un WebP valido", "Браузер не вернул корректный WebP", "Tarayıcı geçerli bir WebP döndürmedi", "لم يُرجع المتصفح ملف WebP صالحًا", "ब्राउज़र ने सही WebP नहीं दिया", "Browser tidak menghasilkan WebP yang valid"],
    "Chrome no puede leer este video": ["Chrome can't read this video", "O Chrome não consegue ler este vídeo", "Chrome ne peut pas lire cette vidéo", "Chrome kann dieses Video nicht lesen", "Chrome non riesce a leggere questo video", "Chrome не может прочитать это видео", "Chrome bu videoyu okuyamıyor", "لا يستطيع Chrome قراءة هذا الفيديو", "Chrome यह वीडियो नहीं पढ़ सकता", "Chrome tidak bisa membaca video ini"],
    "Firefox no puede leer este video (prueba con MP4 o WebM)": ["Firefox can't read this video (try MP4 or WebM)", "O Firefox não consegue ler este vídeo (tente MP4 ou WebM)", "Firefox ne peut pas lire cette vidéo (essayez MP4 ou WebM)", "Firefox kann dieses Video nicht lesen (MP4 oder WebM versuchen)", "Firefox non riesce a leggere questo video (prova MP4 o WebM)", "Firefox не может прочитать это видео (попробуйте MP4 или WebM)", "Firefox bu videoyu okuyamıyor (MP4 veya WebM deneyin)", "لا يستطيع Firefox قراءة هذا الفيديو (جرّب MP4 أو WebM)", "Firefox यह वीडियो नहीं पढ़ सकता (MP4 या WebM आज़माएँ)", "Firefox tidak bisa membaca video ini (coba MP4 atau WebM)"],
    "El navegador no puede leer este video (prueba con MP4 o WebM)": ["The browser can't read this video (try MP4 or WebM)", "O navegador não consegue ler este vídeo (tente MP4 ou WebM)", "Le navigateur ne peut pas lire cette vidéo (essayez MP4 ou WebM)", "Der Browser kann dieses Video nicht lesen (MP4 oder WebM versuchen)", "Il browser non riesce a leggere questo video (prova MP4 o WebM)", "Браузер не может прочитать это видео (попробуйте MP4 или WebM)", "Tarayıcı bu videoyu okuyamıyor (MP4 veya WebM deneyin)", "لا يستطيع المتصفح قراءة هذا الفيديو (جرّب MP4 أو WebM)", "ब्राउज़र यह वीडियो नहीं पढ़ सकता (MP4 या WebM आज़माएँ)", "Browser tidak bisa membaca video ini (coba MP4 atau WebM)"],
    "Este navegador no puede leer animaciones (falta ImageDecoder)": ["This browser can't read animations (ImageDecoder is missing)", "Este navegador não consegue ler animações (falta ImageDecoder)", "Ce navigateur ne peut pas lire les animations (ImageDecoder manquant)", "Dieser Browser kann keine Animationen lesen (ImageDecoder fehlt)", "Questo browser non legge le animazioni (manca ImageDecoder)", "Этот браузер не читает анимации (нет ImageDecoder)", "Bu tarayıcı animasyonları okuyamıyor (ImageDecoder yok)", "هذا المتصفح لا يقرأ الرسوم المتحركة (ImageDecoder غير موجود)", "यह ब्राउज़र एनिमेशन नहीं पढ़ सकता (ImageDecoder नहीं है)", "Browser ini tidak bisa membaca animasi (ImageDecoder tidak ada)"],
    "Formato no reconocido": ["Unrecognized format", "Formato não reconhecido", "Format non reconnu", "Unbekanntes Format", "Formato non riconosciuto", "Неизвестный формат", "Tanınmayan biçim", "تنسيق غير معروف", "फ़ॉर्मैट पहचाना नहीं गया", "Format tidak dikenali"],
    "Chrome no pudo codificar el cuadro como WebP": ["Chrome couldn't encode the frame as WebP", "O Chrome não conseguiu codificar o quadro como WebP", "Chrome n'a pas pu encoder l'image en WebP", "Chrome konnte das Bild nicht als WebP kodieren", "Chrome non è riuscito a codificare il fotogramma in WebP", "Chrome не смог закодировать кадр в WebP", "Chrome kareyi WebP olarak kodlayamadı", "تعذّر على Chrome ترميز الإطار بصيغة WebP", "Chrome फ़्रेम को WebP में नहीं बदल सका", "Chrome gagal mengodekan bingkai sebagai WebP"],
    "Firefox no pudo codificar el cuadro como WebP": ["Firefox couldn't encode the frame as WebP", "O Firefox não conseguiu codificar o quadro como WebP", "Firefox n'a pas pu encoder l'image en WebP", "Firefox konnte das Bild nicht als WebP kodieren", "Firefox non è riuscito a codificare il fotogramma in WebP", "Firefox не смог закодировать кадр в WebP", "Firefox kareyi WebP olarak kodlayamadı", "تعذّر على Firefox ترميز الإطار بصيغة WebP", "Firefox फ़्रेम को WebP में नहीं बदल सका", "Firefox gagal mengodekan bingkai sebagai WebP"],
    "El navegador no pudo codificar el cuadro como WebP": ["The browser couldn't encode the frame as WebP", "O navegador não conseguiu codificar o quadro como WebP", "Le navigateur n'a pas pu encoder l'image en WebP", "Der Browser konnte das Bild nicht als WebP kodieren", "Il browser non è riuscito a codificare il fotogramma in WebP", "Браузер не смог закодировать кадр в WebP", "Tarayıcı kareyi WebP olarak kodlayamadı", "تعذّر على المتصفح ترميز الإطار بصيغة WebP", "ब्राउज़र फ़्रेम को WebP में नहीं बदल सका", "Browser gagal mengodekan bingkai sebagai WebP"],
    "Este navegador no puede crear imágenes WebP. Actualiza Firefox.": ["This browser can't create WebP images. Update Firefox.", "Este navegador não consegue criar imagens WebP. Atualize o Firefox.", "Ce navigateur ne peut pas créer d'images WebP. Mettez Firefox à jour.", "Dieser Browser kann keine WebP-Bilder erstellen. Aktualisiere Firefox.", "Questo browser non può creare immagini WebP. Aggiorna Firefox.", "Этот браузер не может создавать WebP. Обновите Firefox.", "Bu tarayıcı WebP oluşturamıyor. Firefox'u güncelleyin.", "هذا المتصفح لا ينشئ صور WebP. حدّث Firefox.", "यह ब्राउज़र WebP इमेज नहीं बना सकता। Firefox अपडेट करें।", "Browser ini tidak bisa membuat gambar WebP. Perbarui Firefox."],
    "Este navegador no puede crear imágenes WebP. Actualiza Edge.": ["This browser can't create WebP images. Update Edge.", "Este navegador não consegue criar imagens WebP. Atualize o Edge.", "Ce navigateur ne peut pas créer d'images WebP. Mettez Edge à jour.", "Dieser Browser kann keine WebP-Bilder erstellen. Aktualisiere Edge.", "Questo browser non può creare immagini WebP. Aggiorna Edge.", "Этот браузер не может создавать WebP. Обновите Edge.", "Bu tarayıcı WebP oluşturamıyor. Edge'u güncelleyin.", "هذا المتصفح لا ينشئ صور WebP. حدّث Edge.", "यह ब्राउज़र WebP इमेज नहीं बना सकता। Edge अपडेट करें।", "Browser ini tidak bisa membuat gambar WebP. Perbarui Edge."],
    "La imagen supera 1 MB incluso con la calidad mínima.": ["The image is over 1 MB even at minimum quality.", "A imagem passa de 1 MB mesmo com a qualidade mínima.", "L'image dépasse 1 Mo même en qualité minimale.", "Das Bild ist selbst bei minimaler Qualität über 1 MB.", "L'immagine supera 1 MB anche con la qualità minima.", "Изображение больше 1 МБ даже при минимальном качестве.", "Görsel en düşük kalitede bile 1 MB'ı aşıyor.", "تتجاوز الصورة 1 م.ب حتى بأقل جودة.", "सबसे कम क्वालिटी में भी इमेज 1 MB से ज़्यादा है।", "Gambar lebih dari 1 MB bahkan dengan kualitas terendah."],
    "Calculando el peso…": ["Calculating the size…", "Calculando o tamanho…", "Calcul du poids…", "Größe wird berechnet…", "Calcolo del peso…", "Расчёт размера…", "Boyut hesaplanıyor…", "جارٍ حساب الحجم…", "साइज़ गिना जा रहा है…", "Menghitung ukuran…"],
    "El sticker supera 1 MB incluso con la calidad mínima. Acorta el tramo o usa algo más simple.": ["The sticker is over 1 MB even at minimum quality. Shorten the part or use something simpler.", "A figurinha passa de 1 MB mesmo com a qualidade mínima. Encurte o trecho ou use algo mais simples.", "Le sticker dépasse 1 Mo même en qualité minimale. Raccourcissez le passage ou utilisez quelque chose de plus simple.", "Der Sticker ist selbst bei minimaler Qualität über 1 MB. Kürze den Abschnitt oder nimm etwas Einfacheres.", "Lo sticker supera 1 MB anche con la qualità minima. Accorcia il tratto o usa qualcosa di più semplice.", "Стикер больше 1 МБ даже при минимальном качестве. Сократите фрагмент или выберите что-то проще.", "Çıkartma en düşük kalitede bile 1 MB'ı aşıyor. Bölümü kısaltın veya daha sade bir şey kullanın.", "يتجاوز الملصق 1 م.ب حتى بأقل جودة. قصّر الجزء أو استخدم شيئًا أبسط.", "सबसे कम क्वालिटी में भी स्टिकर 1 MB से ज़्यादा है। हिस्सा छोटा करें या कुछ सरल इस्तेमाल करें।", "Stiker lebih dari 1 MB bahkan dengan kualitas terendah. Perpendek bagian atau gunakan yang lebih sederhana."],
    "El audio quedó vacío": ["The audio ended up empty", "O áudio ficou vazio", "L'audio est vide", "Das Audio ist leer", "L'audio è vuoto", "Звук получился пустым", "Ses boş kaldı", "أصبح الصوت فارغًا", "ऑडियो खाली रह गया", "Audio kosong"],
    "Tomando muestras…": ["Taking samples…", "Coletando amostras…", "Prise d'échantillons…", "Proben werden genommen…", "Raccolta campioni…", "Сбор образцов…", "Örnekler alınıyor…", "جارٍ أخذ عينات…", "सैंपल लिए जा रहे हैं…", "Mengambil sampel…"],
    "Calculando pesos…": ["Calculating sizes…", "Calculando tamanhos…", "Calcul des poids…", "Größen werden berechnet…", "Calcolo dei pesi…", "Расчёт размеров…", "Boyutlar hesaplanıyor…", "جارٍ حساب الأحجام…", "साइज़ गिने जा रहे हैं…", "Menghitung ukuran…"],
    "Leyendo cuadros…": ["Reading frames…", "Lendo quadros…", "Lecture des images…", "Bilder werden gelesen…", "Lettura dei fotogrammi…", "Чтение кадров…", "Kareler okunuyor…", "جارٍ قراءة الإطارات…", "फ़्रेम पढ़े जा रहे हैं…", "Membaca bingkai…"],
    "Preparando el audio…": ["Preparing the audio…", "Preparando o áudio…", "Préparation de l'audio…", "Audio wird vorbereitet…", "Preparazione dell'audio…", "Подготовка звука…", "Ses hazırlanıyor…", "جارٍ تجهيز الصوت…", "ऑडियो तैयार हो रहा है…", "Menyiapkan audio…"],
    "Listo": ["Done", "Pronto", "Terminé", "Fertig", "Fatto", "Готово", "Hazır", "تم", "तैयार", "Selesai"],
    "No se pudo identificar tu número": ["Your number couldn't be identified", "Não foi possível identificar seu número", "Impossible d'identifier votre numéro", "Deine Nummer konnte nicht ermittelt werden", "Impossibile identificare il tuo numero", "Не удалось определить ваш номер", "Numaranız belirlenemedi", "تعذّر التعرف على رقمك", "आपका नंबर पहचाना नहीं जा सका", "Nomor Anda tidak dapat dikenali"],
    "La subida del audio no devolvió una ruta válida": ["The audio upload didn't return a valid path", "O envio do áudio não retornou um caminho válido", "L'envoi de l'audio n'a pas renvoyé de chemin valide", "Der Audio-Upload lieferte keinen gültigen Pfad", "Il caricamento dell'audio non ha restituito un percorso valido", "Загрузка звука не вернула корректный путь", "Ses yüklemesi geçerli bir yol döndürmedi", "لم يُرجع رفع الصوت مسارًا صالحًا", "ऑडियो अपलोड से सही पाथ नहीं मिला", "Unggahan audio tidak menghasilkan jalur yang valid"],
    "WhatsApp no aceptó los datos del audio subido": ["WhatsApp didn't accept the uploaded audio data", "O WhatsApp não aceitou os dados do áudio enviado", "WhatsApp n'a pas accepté les données de l'audio envoyé", "WhatsApp hat die hochgeladenen Audiodaten nicht akzeptiert", "WhatsApp non ha accettato i dati dell'audio caricato", "WhatsApp не принял данные загруженного звука", "WhatsApp yüklenen ses verisini kabul etmedi", "لم يقبل واتساب بيانات الصوت المرفوع", "WhatsApp ने अपलोड किए गए ऑडियो का डेटा स्वीकार नहीं किया", "WhatsApp tidak menerima data audio yang diunggah"],
    "El mensaje quedó con error": ["The message failed", "A mensagem ficou com erro", "Le message est en erreur", "Die Nachricht ist fehlgeschlagen", "Il messaggio ha avuto un errore", "Сообщение не отправилось", "Mesaj hata verdi", "حدث خطأ في الرسالة", "मैसेज में गड़बड़ी हुई", "Pesan gagal"],
    "Buscando el chat…": ["Finding the chat…", "Procurando o chat…", "Recherche de la discussion…", "Chat wird gesucht…", "Ricerca della chat…", "Поиск чата…", "Sohbet aranıyor…", "جارٍ البحث عن الدردشة…", "चैट ढूँढी जा रही है…", "Mencari chat…"],
    "No se encontró tu chat propio": ["Your own chat wasn't found", "Seu próprio chat não foi encontrado", "Votre propre discussion est introuvable", "Dein eigener Chat wurde nicht gefunden", "La tua chat personale non è stata trovata", "Ваш личный чат не найден", "Kendi sohbetiniz bulunamadı", "لم يتم العثور على دردشتك الخاصة", "आपकी अपनी चैट नहीं मिली", "Chat pribadi Anda tidak ditemukan"],
    "Abre primero el chat al que quieres enviarlo": ["First open the chat you want to send it to", "Abra primeiro o chat para onde quer enviar", "Ouvrez d'abord la discussion où l'envoyer", "Öffne zuerst den Chat, an den du ihn senden willst", "Apri prima la chat a cui vuoi inviarlo", "Сначала откройте чат, куда хотите отправить", "Önce göndermek istediğiniz sohbeti açın", "افتح أولًا الدردشة التي تريد الإرسال إليها", "पहले वह चैट खोलें जिसमें भेजना है", "Buka dulu chat yang ingin dikirimi"],
    "Subiendo el audio…": ["Uploading the audio…", "Enviando o áudio…", "Envoi de l'audio…", "Audio wird hochgeladen…", "Caricamento dell'audio…", "Загрузка звука…", "Ses yükleniyor…", "جارٍ رفع الصوت…", "ऑडियो अपलोड हो रहा है…", "Mengunggah audio…"],
    "Enviando el sticker…": ["Sending the sticker…", "Enviando a figurinha…", "Envoi du sticker…", "Sticker wird gesendet…", "Invio dello sticker…", "Отправка стикера…", "Çıkartma gönderiliyor…", "جارٍ إرسال الملصق…", "स्टिकर भेजा जा रहा है…", "Mengirim stiker…"],
    "Esperando confirmación…": ["Waiting for confirmation…", "Aguardando confirmação…", "En attente de confirmation…", "Warte auf Bestätigung…", "In attesa di conferma…", "Ожидание подтверждения…", "Onay bekleniyor…", "في انتظار التأكيد…", "पुष्टि का इंतज़ार…", "Menunggu konfirmasi…"],
    "Abriendo Reenviar…": ["Opening Forward…", "Abrindo Encaminhar…", "Ouverture de Transférer…", "Weiterleiten wird geöffnet…", "Apertura di Inoltra…", "Открытие «Переслать»…", "İlet açılıyor…", "جارٍ فتح إعادة التوجيه…", "फ़ॉरवर्ड खुल रहा है…", "Membuka Teruskan…"],
  };

  // ------------------------------------------------------------------ textos con datos
  // $1 = se copia tal cual; @1 = se traduce también (para mensajes compuestos).
  const R = [
    [/^dura (.+) \(máx\.\)$/, ["lasts $1 (max.)", "dura $1 (máx.)", "dure $1 (max.)", "dauert $1 (max.)", "dura $1 (max.)", "длится $1 (макс.)", "süre $1 (en fazla)", "المدة $1 (الحد الأقصى)", "अवधि $1 (अधिकतम)", "durasi $1 (maks.)"]],
    [/^dura (.+)$/, ["lasts $1", "dura $1", "dure $1", "dauert $1", "dura $1", "длится $1", "süre $1", "المدة $1", "अवधि $1", "durasi $1"]],
    [/^máx\. 1 MB · (.+)$/, ["max. 1 MB · $1", "máx. 1 MB · $1", "max. 1 Mo · $1", "max. 1 MB · $1", "max 1 MB · $1", "макс. 1 МБ · $1", "en fazla 1 MB · $1", "الحد 1 م.ب · $1", "अधिकतम 1 MB · $1", "maks. 1 MB · $1"]],
    [/^Imagen fija con (.+) de sonido\.$/, ["Still image with $1 of sound.", "Imagem fixa com $1 de som.", "Image fixe avec $1 de son.", "Standbild mit $1 Ton.", "Immagine fissa con $1 di audio.", "Статичное изображение и $1 звука.", "$1 sesli sabit görsel.", "صورة ثابتة مع $1 من الصوت.", "$1 आवाज़ के साथ स्थिर इमेज।", "Gambar diam dengan suara $1."]],
    [/^Animación de (.+), sin sonido\.$/, ["$1 animation, no sound.", "Animação de $1, sem som.", "Animation de $1, sans son.", "Animation von $1, ohne Ton.", "Animazione di $1, senza suono.", "Анимация $1, без звука.", "$1 animasyon, sessiz.", "رسوم متحركة مدتها $1، بدون صوت.", "$1 का एनिमेशन, बिना आवाज़।", "Animasi $1, tanpa suara."]],
    [/^Animación y sonido duran (.+)\.$/, ["Animation and sound last $1.", "Animação e som duram $1.", "Animation et son durent $1.", "Animation und Ton dauern $1.", "Animazione e audio durano $1.", "Анимация и звук длятся $1.", "Animasyon ve ses $1 sürer.", "تستمر الحركة والصوت $1.", "एनिमेशन और आवाज़ $1 चलते हैं।", "Animasi dan suara berdurasi $1."]],
    [/^Animación (\S+(?: s)?) · sonido (\S+(?: s)?)\. (.+)$/, ["Animation $1 · sound $2. @3", "Animação $1 · som $2. @3", "Animation $1 · son $2. @3", "Animation $1 · Ton $2. @3", "Animazione $1 · audio $2. @3", "Анимация $1 · звук $2. @3", "Animasyon $1 · ses $2. @3", "الحركة $1 · الصوت $2. @3", "एनिमेशन $1 · आवाज़ $2। @3", "Animasi $1 · suara $2. @3"]],
    [/^La animación se corta a (.+)\.$/, ["The animation is cut at $1.", "A animação é cortada em $1.", "L'animation est coupée à $1.", "Die Animation wird bei $1 abgeschnitten.", "L'animazione viene tagliata a $1.", "Анимация обрезается до $1.", "Animasyon $1'de kesilir.", "تُقص الحركة عند $1.", "एनिमेशन $1 पर कट जाता है।", "Animasi dipotong pada $1."]],
    [/^La animación se repite (.+) veces\.$/, ["The animation repeats $1 times.", "A animação se repete $1 vezes.", "L'animation se répète $1 fois.", "Die Animation wiederholt sich $1-mal.", "L'animazione si ripete $1 volte.", "Анимация повторяется $1 раза.", "Animasyon $1 kez tekrarlanır.", "تتكرر الحركة $1 مرة.", "एनिमेशन $1 बार दोहराया जाता है।", "Animasi diulang $1 kali."]],
    [/^La animación se queda quieta desde los (.+)\.$/, ["The animation holds still from $1.", "A animação fica parada a partir de $1.", "L'animation reste figée à partir de $1.", "Die Animation steht ab $1 still.", "L'animazione resta ferma da $1.", "Анимация замирает с $1.", "Animasyon $1'den itibaren durur.", "تتوقف الحركة بدءًا من $1.", "एनिमेशन $1 से रुका रहता है।", "Animasi diam mulai $1."]],
    [/^≈ (.+) con calidad normal; se bajará la calidad para que quepa$/, ["≈ $1 at normal quality; quality will be lowered to fit", "≈ $1 com qualidade normal; a qualidade será reduzida para caber", "≈ $1 en qualité normale ; la qualité sera réduite pour tenir", "≈ $1 bei normaler Qualität; die Qualität wird gesenkt, damit es passt", "≈ $1 con qualità normale; la qualità sarà ridotta per starci", "≈ $1 при обычном качестве; качество снизится, чтобы поместилось", "≈ $1 normal kalitede; sığması için kalite düşürülecek", "≈ $1 بجودة عادية؛ ستُخفض الجودة ليتسع", "≈ $1 सामान्य क्वालिटी में; फ़िट करने के लिए क्वालिटी घटेगी", "≈ $1 dengan kualitas normal; kualitas akan diturunkan agar muat"]],
    [/^≈ (.+) aun con la calidad mínima$/, ["≈ $1 even at minimum quality", "≈ $1 mesmo com a qualidade mínima", "≈ $1 même en qualité minimale", "≈ $1 selbst bei minimaler Qualität", "≈ $1 anche con la qualità minima", "≈ $1 даже при минимальном качестве", "≈ $1 en düşük kalitede bile", "≈ $1 حتى بأقل جودة", "≈ $1 सबसे कम क्वालिटी में भी", "≈ $1 bahkan dengan kualitas terendah"]],
    [/^Elegido: (.+) \(con menos calidad\)$/, ["Chosen: $1 (lower quality)", "Escolhido: $1 (com menos qualidade)", "Choisi : $1 (qualité réduite)", "Gewählt: $1 (geringere Qualität)", "Scelto: $1 (qualità ridotta)", "Выбрано: $1 (качество ниже)", "Seçilen: $1 (daha düşük kalite)", "المختار: $1 (بجودة أقل)", "चुना गया: $1 (कम क्वालिटी)", "Dipilih: $1 (kualitas lebih rendah)"]],
    [/^Elegido: (.+)$/, ["Chosen: $1", "Escolhido: $1", "Choisi : $1", "Gewählt: $1", "Scelto: $1", "Выбрано: $1", "Seçilen: $1", "المختار: $1", "चुना गया: $1", "Dipilih: $1"]],
    [/^Hecho en el iPhone · (.+)$/, ["Made on iPhone · $1", "Feito no iPhone · $1", "Créé sur iPhone · $1", "Auf dem iPhone erstellt · $1", "Creato su iPhone · $1", "Сделано на iPhone · $1", "iPhone'da yapıldı · $1", "صُنع على iPhone · $1", "iPhone पर बना · $1", "Dibuat di iPhone · $1"]],
    [/^Animación · (\d+) cuadros · (.+) · se usa completa$/, ["Animation · $1 frames · $2 · used in full", "Animação · $1 quadros · $2 · usada inteira", "Animation · $1 images · $2 · utilisée en entier", "Animation · $1 Bilder · $2 · wird ganz verwendet", "Animazione · $1 fotogrammi · $2 · usata per intero", "Анимация · $1 кадров · $2 · используется целиком", "Animasyon · $1 kare · $2 · tamamı kullanılır", "رسم متحرك · $1 إطارًا · $2 · يُستخدم كاملًا", "एनिमेशन · $1 फ़्रेम · $2 · पूरा इस्तेमाल होगा", "Animasi · $1 bingkai · $2 · dipakai utuh"]],
    [/^Imagen · (.+)$/, ["Image · $1", "Imagem · $1", "Image · $1", "Bild · $1", "Immagine · $1", "Изображение · $1", "Görsel · $1", "صورة · $1", "इमेज · $1", "Gambar · $1"]],
    [/^Video · (.+)$/, ["Video · $1", "Vídeo · $1", "Vidéo · $1", "Video · $1", "Video · $1", "Видео · $1", "Video · $1", "فيديو · $1", "वीडियो · $1", "Video · $1"]],
    [/^(.+) · parece no tener sonido$/, ["$1 · seems to have no sound", "$1 · parece não ter som", "$1 · semble sans son", "$1 · scheint keinen Ton zu haben", "$1 · sembra senza audio", "$1 · похоже, без звука", "$1 · sessiz görünüyor", "$1 · يبدو بلا صوت", "$1 · इसमें आवाज़ नहीं लगती", "$1 · sepertinya tanpa suara"]],
    [/^Listo en (.+) s\. Elige una casilla \(★ = recomendada\)\.$/, ["Done in $1 s. Pick a cell (★ = recommended).", "Pronto em $1 s. Escolha uma opção (★ = recomendada).", "Terminé en $1 s. Choisissez une case (★ = recommandée).", "Fertig in $1 s. Wähle ein Feld (★ = empfohlen).", "Fatto in $1 s. Scegli una casella (★ = consigliata).", "Готово за $1 с. Выберите ячейку (★ — рекомендуется).", "$1 sn'de hazır. Bir hücre seçin (★ = önerilen).", "تم خلال $1 ث. اختر خانة (★ = موصى بها).", "$1 सेकंड में तैयार। एक खाना चुनें (★ = सुझाया गया)।", "Selesai dalam $1 dtk. Pilih kotak (★ = disarankan)."]],
    [/^Listo en (.+) s\. Revisa la vista previa y envíalo\.$/, ["Done in $1 s. Check the preview and send it.", "Pronto em $1 s. Confira a prévia e envie.", "Terminé en $1 s. Vérifiez l'aperçu et envoyez-le.", "Fertig in $1 s. Vorschau prüfen und senden.", "Fatto in $1 s. Controlla l'anteprima e invialo.", "Готово за $1 с. Проверьте превью и отправьте.", "$1 sn'de hazır. Önizlemeye bakıp gönderin.", "تم خلال $1 ث. راجع المعاينة وأرسله.", "$1 सेकंड में तैयार। पूर्वावलोकन देखें और भेजें।", "Selesai dalam $1 dtk. Cek pratinjau lalu kirim."]],
    [/^Codificando \(calidad (\d+)\)…$/, ["Encoding (quality $1)…", "Codificando (qualidade $1)…", "Encodage (qualité $1)…", "Kodierung (Qualität $1)…", "Codifica (qualità $1)…", "Кодирование (качество $1)…", "Kodlanıyor (kalite $1)…", "جارٍ الترميز (الجودة $1)…", "एन्कोडिंग (क्वालिटी $1)…", "Mengodekan (kualitas $1)…"]],
    [/^Este navegador no puede codificar Opus \(falta WebCodecs\)\. Actualiza (\S+)\.$/, ["This browser can't encode Opus (WebCodecs is missing). Update $1.", "Este navegador não codifica Opus (falta WebCodecs). Atualize o $1.", "Ce navigateur ne peut pas encoder l'Opus (WebCodecs manquant). Mettez $1 à jour.", "Dieser Browser kann kein Opus kodieren (WebCodecs fehlt). Aktualisiere $1.", "Questo browser non codifica Opus (manca WebCodecs). Aggiorna $1.", "Браузер не кодирует Opus (нет WebCodecs). Обновите $1.", "Bu tarayıcı Opus kodlayamıyor (WebCodecs yok). $1'u güncelleyin.", "هذا المتصفح لا يرمّز Opus (WebCodecs غير موجود). حدّث $1.", "यह ब्राउज़र Opus एन्कोड नहीं कर सकता (WebCodecs नहीं है)। $1 अपडेट करें।", "Browser ini tidak bisa mengodekan Opus (WebCodecs tidak ada). Perbarui $1."]],
    [/^No se pudo leer el sonido de (.+)$/, ["Couldn't read the sound of $1", "Não foi possível ler o som de $1", "Impossible de lire le son de $1", "Der Ton von $1 konnte nicht gelesen werden", "Impossibile leggere l'audio di $1", "Не удалось прочитать звук из $1", "$1 dosyasının sesi okunamadı", "تعذّرت قراءة صوت $1", "$1 की आवाज़ पढ़ी नहीं जा सकी", "Tidak bisa membaca suara dari $1"]],
    [/^WhatsApp Web cambió o no terminó de cargar: falta «(.+)»$/, ["WhatsApp Web changed or hasn't finished loading: “$1” is missing", "O WhatsApp Web mudou ou não terminou de carregar: falta “$1”", "WhatsApp Web a changé ou n'a pas fini de charger : « $1 » manque", "WhatsApp Web hat sich geändert oder lädt noch: „$1“ fehlt", "WhatsApp Web è cambiato o non ha finito di caricare: manca «$1»", "WhatsApp Web изменился или не загрузился: нет «$1»", "WhatsApp Web değişti veya yüklenmedi: “$1” eksik", "تغيّر واتساب ويب أو لم يكتمل تحميله: «$1» مفقود", "WhatsApp Web बदल गया या पूरा लोड नहीं हुआ: “$1” नहीं मिला", "WhatsApp Web berubah atau belum selesai dimuat: “$1” tidak ada"]],
    [/^No se pudo cargar «(.+)»$/, ["Couldn't load “$1”", "Não foi possível carregar “$1”", "Impossible de charger « $1 »", "„$1“ konnte nicht geladen werden", "Impossibile caricare «$1»", "Не удалось загрузить «$1»", "“$1” yüklenemedi", "تعذّر تحميل «$1»", "“$1” लोड नहीं हो सका", "Tidak bisa memuat “$1”"]],
    [/^Tiempo agotado cargando «(.+)»$/, ["Timed out loading “$1”", "Tempo esgotado ao carregar “$1”", "Délai dépassé en chargeant « $1 »", "Zeitüberschreitung beim Laden von „$1“", "Tempo scaduto caricando «$1»", "Время ожидания загрузки «$1» истекло", "“$1” yüklenirken zaman aşımı", "انتهت المهلة أثناء تحميل «$1»", "“$1” लोड करते समय समय खत्म", "Waktu habis saat memuat “$1”"]],
    [/^WhatsApp no pudo enviarlo \((.*)\)$/, ["WhatsApp couldn't send it ($1)", "O WhatsApp não conseguiu enviar ($1)", "WhatsApp n'a pas pu l'envoyer ($1)", "WhatsApp konnte es nicht senden ($1)", "WhatsApp non è riuscito a inviarlo ($1)", "WhatsApp не смог отправить ($1)", "WhatsApp gönderemedi ($1)", "تعذّر على واتساب إرساله ($1)", "WhatsApp इसे भेज नहीं सका ($1)", "WhatsApp gagal mengirimnya ($1)"]],
    [/^Enviado a (.+)\.$/, ["Sent to $1.", "Enviado para $1.", "Envoyé à $1.", "An $1 gesendet.", "Inviato a $1.", "Отправлено: $1.", "$1 kişisine gönderildi.", "أُرسل إلى $1.", "$1 को भेजा गया।", "Terkirim ke $1."]],
    [/^Para: (.+)$/, ["To: $1", "Para: $1", "À : $1", "An: $1", "A: $1", "Кому: $1", "Alıcı: $1", "إلى: $1", "किसे: $1", "Ke: $1"]],
    [/^Agregar (.+)$/, ["Add $1", "Adicionar $1", "Ajouter $1", "$1 hinzufügen", "Aggiungi $1", "Добавить $1", "$1 ekle", "إضافة $1", "$1 जोड़ें", "Tambah $1"]],
    [/^No se pudo usar (.+)$/, ["Couldn't use $1", "Não foi possível usar $1", "Impossible d'utiliser $1", "$1 konnte nicht verwendet werden", "Impossibile usare $1", "Не удалось использовать $1", "$1 kullanılamadı", "تعذّر استخدام $1", "$1 इस्तेमाल नहीं हो सका", "Tidak bisa memakai $1"]],
    [/^(.*) · Detalle: (.*)$/, ["@1 · Detail: $2", "@1 · Detalhe: $2", "@1 · Détail : $2", "@1 · Detail: $2", "@1 · Dettaglio: $2", "@1 · Подробности: $2", "@1 · Ayrıntı: $2", "@1 · التفاصيل: $2", "@1 · विवरण: $2", "@1 · Detail: $2"]],
    [/^No se pudo enviar: (.+)$/, ["Couldn't send: @1", "Não foi possível enviar: @1", "Envoi impossible : @1", "Senden fehlgeschlagen: @1", "Invio non riuscito: @1", "Не удалось отправить: @1", "Gönderilemedi: @1", "تعذّر الإرسال: @1", "भेजा नहीं जा सका: @1", "Gagal mengirim: @1"]],
    [/^Error: (.+)$/, ["Error: @1", "Erro: @1", "Erreur : @1", "Fehler: @1", "Errore: @1", "Ошибка: @1", "Hata: @1", "خطأ: @1", "गड़बड़ी: @1", "Kesalahan: @1"]],
  ];
  // Trozos dentro de textos largos (la ficha técnica del sticker creado).
  const F = [
    [/ · sin sonido\b/g, [" · no sound", " · sem som", " · sans son", " · ohne Ton", " · senza suono", " · без звука", " · sessiz", " · بدون صوت", " · बिना आवाज़", " · tanpa suara"]],
    [/ · fijo\b/g, [" · still", " · estática", " · fixe", " · statisch", " · statico", " · статичный", " · sabit", " · ثابت", " · स्थिर", " · diam"]],
    [/ · calidad (\d+)/g, [" · quality $1", " · qualidade $1", " · qualité $1", " · Qualität $1", " · qualità $1", " · качество $1", " · kalite $1", " · الجودة $1", " · क्वालिटी $1", " · kualitas $1"]],
  ];

  // ------------------------------------------------------------------ motor
  const KEY = "creador:lang";
  const idx = (code) => COLS.indexOf(code);
  function detect() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (LANGS.some((l) => l.code === s)) return s; } catch (e) { /* sin preferencia */ }
    const list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"]);
    for (const l of list) { const c = String(l).toLowerCase().split(/[-_]/)[0]; if (LANGS.some((x) => x.code === c)) return c; }
    return "en";
  }
  let lang = detect();

  function core(s, L) {
    const i = idx(L);
    const d = T[s];
    if (d && d[i]) return d[i];
    for (const [re, out] of R) {
      const m = s.match(re);
      if (!m || !out[i]) continue;
      return out[i].replace(/([$@])(\d)/g, (_, k, n) => (k === "$" ? (m[n] || "") : (m[n] ? tr(m[n], L) : "")));
    }
    let x = s;
    for (const [re, out] of F) if (out[i]) x = x.replace(re, out[i]);
    return x === s ? null : x;
  }
  // Traduce un texto en español; conserva los espacios de los extremos.
  function tr(s, L = lang) {
    if (L === "es" || !s) return s;
    const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(String(s));
    if (!m[2]) return s;
    const out = core(m[2], L);
    return out == null ? s : m[1] + out + m[3];
  }

  // ------------------------------------------------------------------ traducción del panel en vivo
  const ATTRS = ["title", "placeholder", "aria-label"];
  let roots = [];
  const textSrc = new WeakMap();   // nodo de texto → { s: original, o: mostrado }
  const attrSrc = new WeakMap();   // elemento → { atributo: { s, o } }
  const listeners = [];

  function doText(n) {
    const p = n.parentNode;
    if (!p || p.nodeName === "STYLE" || p.nodeName === "TEXTAREA" || (p.closest && p.closest("[data-notr]"))) return;
    const rec = textSrc.get(n);
    if (rec && n.data === rec.o) return;
    const s = n.data;
    const o = tr(s);
    textSrc.set(n, { s, o });
    if (o !== s) n.data = o;
  }
  function doAttr(e, a) {
    if (!e.hasAttribute(a) || (e.closest && e.closest("[data-notr]"))) return;
    const map = attrSrc.get(e) || {};
    const v = e.getAttribute(a);
    const rec = map[a];
    if (rec && v === rec.o) return;
    const o = tr(v);
    map[a] = { s: v, o };
    attrSrc.set(e, map);
    if (o !== v) e.setAttribute(a, o);
  }
  function walk(node) {
    if (node.nodeType === 3) return doText(node);
    if (node.nodeType !== 1 && node.nodeType !== 11) return;
    if (node.nodeType === 1) {
      if (node.nodeName === "STYLE") return;
      for (const a of ATTRS) doAttr(node, a);
    }
    for (const c of node.childNodes) walk(c);
  }
  function rewalk(node) {
    if (node.nodeType === 3) { const r = textSrc.get(node); if (r) { r.o = tr(r.s); node.data = r.o; } return; }
    if (node.nodeType === 1) {
      const map = attrSrc.get(node);
      if (map) for (const a of Object.keys(map)) { map[a].o = tr(map[a].s); node.setAttribute(a, map[a].o); }
    }
    for (const c of node.childNodes) rewalk(c);
  }
  function attach(root) {
    roots.push(root);
    walk(root);
    new MutationObserver((muts) => {
      for (const m of muts) {
        if (m.type === "characterData") doText(m.target);
        else if (m.type === "attributes") doAttr(m.target, m.attributeName);
        else m.addedNodes.forEach(walk);
      }
    }).observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  function set(code) {
    if (!LANGS.some((l) => l.code === code) || code === lang) return;
    lang = code;
    try { localStorage.setItem(KEY, JSON.stringify(code)); } catch (e) { /* sin almacenamiento */ }
    roots = roots.filter((r) => !r.host || r.host.isConnected);
    roots.forEach(rewalk);
    listeners.forEach((f) => f(code));
  }

  // ------------------------------------------------------------------ banderas (SVG simples, 30 × 20)
  const FLAGS = {
    es: [["rect", { width: 30, height: 20, fill: "#c60b1e" }], ["rect", { y: 5, width: 30, height: 10, fill: "#ffc400" }]],
    gb: [["rect", { width: 30, height: 20, fill: "#012169" }], ["path", { d: "M0 0L30 20M30 0L0 20", stroke: "#fff", "stroke-width": 4 }],
      ["path", { d: "M0 0L30 20M30 0L0 20", stroke: "#c8102e", "stroke-width": 1.6 }], ["path", { d: "M15 0v20M0 10h30", stroke: "#fff", "stroke-width": 6 }],
      ["path", { d: "M15 0v20M0 10h30", stroke: "#c8102e", "stroke-width": 3.4 }]],
    br: [["rect", { width: 30, height: 20, fill: "#009c3b" }], ["path", { d: "M15 2.5L27 10 15 17.5 3 10z", fill: "#ffdf00" }], ["circle", { cx: 15, cy: 10, r: 4.2, fill: "#002776" }]],
    fr: [["rect", { width: 30, height: 20, fill: "#fff" }], ["rect", { width: 10, height: 20, fill: "#0055a4" }], ["rect", { x: 20, width: 10, height: 20, fill: "#ef4135" }]],
    de: [["rect", { width: 30, height: 20, fill: "#ffce00" }], ["rect", { width: 30, height: 6.67, fill: "#000" }], ["rect", { y: 6.67, width: 30, height: 6.67, fill: "#dd0000" }]],
    it: [["rect", { width: 30, height: 20, fill: "#fff" }], ["rect", { width: 10, height: 20, fill: "#009246" }], ["rect", { x: 20, width: 10, height: 20, fill: "#ce2b37" }]],
    ru: [["rect", { width: 30, height: 20, fill: "#d52b1e" }], ["rect", { width: 30, height: 13.33, fill: "#0039a6" }], ["rect", { width: 30, height: 6.67, fill: "#fff" }]],
    tr: [["rect", { width: 30, height: 20, fill: "#e30a17" }], ["circle", { cx: 11, cy: 10, r: 5, fill: "#fff" }], ["circle", { cx: 12.3, cy: 10, r: 4, fill: "#e30a17" }],
      ["path", { d: "M16.2 10l3.9-1.3-2.4 3.3V8l2.4 3.3z", fill: "#fff" }]],
    sa: [["rect", { width: 30, height: 20, fill: "#006c35" }], ["rect", { x: 7, y: 6, width: 16, height: 3, rx: 1.5, fill: "#fff" }], ["rect", { x: 8, y: 13, width: 14, height: 1.4, fill: "#fff" }]],
    in: [["rect", { width: 30, height: 20, fill: "#fff" }], ["rect", { width: 30, height: 6.67, fill: "#ff9933" }], ["rect", { y: 13.33, width: 30, height: 6.67, fill: "#138808" }],
      ["circle", { cx: 15, cy: 10, r: 2.4, fill: "none", stroke: "#000080", "stroke-width": 0.8 }]],
    id: [["rect", { width: 30, height: 20, fill: "#fff" }], ["rect", { width: 30, height: 10, fill: "#ce1126" }]],
  };
  function flag(code) {
    const NS = "http://www.w3.org/2000/svg";
    const s = document.createElementNS(NS, "svg");
    s.setAttribute("viewBox", "0 0 30 20");
    s.setAttribute("class", "flag");
    s.setAttribute("aria-hidden", "true");
    for (const [tag, attrs] of FLAGS[code] || []) {
      const e = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
      s.append(e);
    }
    return s;
  }

  // ------------------------------------------------------------------ selector de idioma (botón con bandera + lista)
  function picker() {
    const cur = () => LANGS.find((l) => l.code === lang);
    const btn = document.createElement("button");
    btn.className = "langbtn";
    btn.type = "button";
    btn.setAttribute("aria-haspopup", "listbox");
    btn.setAttribute("aria-expanded", "false");
    const list = document.createElement("ul");
    list.className = "langlist";
    list.setAttribute("role", "listbox");
    list.hidden = true;
    const root = document.createElement("div");
    root.className = "lang";
    root.setAttribute("data-notr", "");
    root.append(btn, list);

    const paintBtn = () => {
      const l = cur();
      btn.replaceChildren(flag(l.flag), document.createTextNode(l.code.toUpperCase()));
      btn.title = l.name;
      btn.setAttribute("aria-label", "Idioma / Language: " + l.name);
    };
    const items = LANGS.map((l) => {
      const li = document.createElement("li");
      li.setAttribute("role", "option");
      li.tabIndex = -1;
      li.dataset.code = l.code;
      li.lang = l.code;
      if (l.rtl) li.dir = "rtl";
      const name = document.createElement("span");
      name.textContent = l.name;
      const ok = document.createElement("b");
      ok.textContent = "✓";
      li.append(flag(l.flag), name, ok);
      li.addEventListener("click", () => { set(l.code); close(); btn.focus(); });
      li.addEventListener("keydown", (e) => {
        const i = items.indexOf(li);
        if (e.key === "ArrowDown") { e.preventDefault(); (items[i + 1] || items[0]).focus(); }
        else if (e.key === "ArrowUp") { e.preventDefault(); (items[i - 1] || items[items.length - 1]).focus(); }
        else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); li.click(); }
        else if (e.key === "Escape" || e.key === "Tab") { close(); btn.focus(); }
      });
      list.append(li);
      return li;
    });
    const mark = () => items.forEach((li) => { const on = li.dataset.code === lang; li.classList.toggle("on", on); li.setAttribute("aria-selected", on); });
    function open() {
      mark();
      list.hidden = false;
      btn.setAttribute("aria-expanded", "true");
      (items.find((li) => li.dataset.code === lang) || items[0]).focus();
    }
    function close() { list.hidden = true; btn.setAttribute("aria-expanded", "false"); }
    btn.addEventListener("click", () => (list.hidden ? open() : close()));
    btn.addEventListener("keydown", (e) => { if (e.key === "ArrowDown") { e.preventDefault(); open(); } });
    // Clic fuera: se cierra (el panel vive en un Shadow DOM, por eso composedPath).
    document.addEventListener("pointerdown", (e) => { if (!list.hidden && !e.composedPath().includes(root)) close(); }, true);
    listeners.push(() => { paintBtn(); mark(); });
    paintBtn();
    return root;
  }

  const CSS = `
  .lang { position: relative; }
  .langbtn { display: inline-flex; align-items: center; gap: 7px; height: 32px; padding: 0 11px 0 9px; border-radius: 16px; border: 1px solid var(--edge2);
             background: var(--bg); color: var(--fg); font-weight: 700; font-size: 12px; letter-spacing: .3px; cursor: pointer; }
  .langbtn:hover, .langbtn[aria-expanded="true"] { border-color: var(--g); }
  .langbtn::after { content: ""; width: 6px; height: 6px; margin-left: 1px; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor; transform: translateY(-2px) rotate(45deg); opacity: .6; }
  .lang .flag { width: 21px; height: 14px; flex: none; border-radius: 3px; box-shadow: 0 0 0 1px rgba(0,0,0,.14); }
  .langlist { position: absolute; right: 0; top: 38px; z-index: 10; margin: 0; padding: 6px; list-style: none; min-width: 210px; max-height: min(420px, 70vh); overflow: auto;
              background: var(--soft); border: 1px solid var(--edge); border-radius: 14px; box-shadow: 0 14px 40px rgba(0,0,0,.25); }
  .langlist li { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 9px; cursor: pointer; font-size: 13px; color: var(--fg); }
  .langlist li:hover, .langlist li:focus { background: var(--gs); outline: none; }
  .langlist li b { margin-left: auto; color: var(--g); visibility: hidden; }
  .langlist li.on { font-weight: 700; }
  .langlist li.on b { visibility: visible; }
  .langlist li[dir="rtl"] b { margin-left: 0; margin-right: auto; }
  .ln[lang="ar"] .card, .ln[lang="ar"] .hint, .ln[lang="ar"] .msg, .ln[lang="ar"] .note, .ln[lang="ar"] .top p { unicode-bidi: plaintext; }
  `;

  Creador.i18n = {
    LANGS, CSS,
    get lang() { return lang; },
    t: (s) => tr(s),
    set, attach, picker,
    onChange: (f) => listeners.push(f),
  };
  Creador.t = (s) => tr(s);
})();
