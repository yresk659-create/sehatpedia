
    import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

    const configResponse = await fetch("/api/config");

    if (!configResponse.ok) {
      throw new Error("Gagal mengambil konfigurasi Supabase.");
    }

    const config = await configResponse.json();

    const supabase = createClient(
      config.supabaseUrl.trim(),
      config.supabaseKey.trim()
    );

    const diseaseCatalog = [
      { name: "Influenza", category: "Pernapasan", icon: "ðŸ¤§", risk: "Biasanya ringan", summary: "Nyeri yang bikin hidung mampet, batuk, demam, dan badan pegal-pegal. Umumnya muncul mendadak dan bikin lemas.", symptoms: ["Demam atau menggigil", "Batuk, sakit tenggorokan, atau hidung mampet", "Badan pegal, sakit kepala, dan capek"], care: "Istirahat yang cukup, banyak minum, dan pantau dulu kondisinya. Kalau aman, obat untuk batuk atau demam bisa dipakai sesuai aturan di kemasan atau saran dokter.", seek: "Segera ke dokter kalau susah bernapas, nyeri dada, atau kondisinya terasa makin parah." },
      { name: "Diabetes", category: "Metabolik", icon: "ðŸ©¸", risk: "Perlu pantau rutin", summary: "Diabetes adalah kondisi saat gula darah terlalu tinggi. Penyebab dan penanganannya tergantung jenisnya.", symptoms: ["Sering haus dan sering pipis", "Mudah capek atau penglihatan kabur", "Kadang baru terasa gejalanya setelah lama"], care: "Cek gula darah. Cara merawatnya bisa berbeda tergantung jenis diabetes, jadi ikuti anjuran dokter.", seek: "Segera periksa kalau pusing hebat, kebingungan, atau badan terasa lemas sekali.", types: [{ name: "Tipe 1", description: "Tubuh hampir tidak memproduksi insulin. Penanganannya perlu dibahas dengan dokter." }, { name: "Tipe 2", description: "Tubuh tidak menggunakan insulin dengan baik. Pola hidup dan pengobatan dibahas sesuai kondisi." }, { name: "Diabetes saat hamil", description: "Gula darah tinggi yang muncul saat kehamilan dan perlu dipantau tenaga kesehatan." }] },
      { name: "Hipertensi", category: "Jantung & pembuluh", icon: "ðŸ’“", risk: "Sering nggak terasa", summary: "Tekanan darah tinggi yang lama-lama bisa bikin jantung, otak, dan ginjal jadi berisiko.", symptoms: ["Banyak orang nggak merasa apa-apa", "Baru ketahuan saat cek tensi", "Kadang sakit kepala, tapi nggak selalu"], care: "Cek tekanan darah secara rutin. Gaya hidup yang lebih sehat dan obat kalau perlu bisa membantu menurunkannya.", seek: "Segera ke rumah sakit atau dokter kalau nyeri dada, susah napas, tiba-tiba lemas, atau bicara jadi pelo.", levels: [{ name: "Tahap 1", description: "Tahap ditentukan dari hasil pengukuran tekanan darah berulang oleh tenaga kesehatan." }, { name: "Tahap 2", description: "Tahap ditentukan dari hasil pengukuran tekanan darah berulang oleh tenaga kesehatan." }, { name: "Tahap 3", description: "Tekanan darah sangat tinggi perlu penilaian tenaga kesehatan. Jangan menentukan tahap sendiri." }] },
      { name: "Asma", category: "Pernapasan", icon: "ðŸŒ¬ï¸", risk: "Bisa kambuh", summary: "Saluran napas gampang bengkak dan sesak, jadi sering batuk dan susah bernapas saat ada pemicu.", symptoms: ["Batuk atau mengi", "Dada terasa sesak atau berat", "Gejalanya sering muncul malam hari atau saat ada pemicu"], care: "Tahu pemicu dan ikuti rencana pengobatan dari dokter. Pakai obat sesuai petunjuk, jangan asal pakai.", seek: "Segera cari pertolongan kalau sesak berat, susah ngomong, atau obat yang biasa dipakai nggak membantu.", levels: [{ name: "Ringan", description: "Keluhan biasanya lebih jarang, tetapi tingkat asma tetap perlu dinilai dokter." }, { name: "Sedang", description: "Keluhan bisa lebih sering mengganggu kegiatan. Penilaiannya perlu dokter." }, { name: "Berat", description: "Keluhan dapat sering atau berat. Ikuti pengobatan dari dokter dan segera cari bantuan bila sesak berat." }] },
      { name: "Asam Lambung", category: "Pencernaan", icon: "ðŸµ", risk: "Sering kambuh", summary: "Asam lambung naik ke kerongkongan, bikin dada terasa panas dan mulut rasanya asam.", symptoms: ["Rasa panas di dada setelah makan", "Asam naik ke mulut", "Kadang makin terasa kalau tidur miring"], care: "Catet makanan atau kebiasaan yang memicu. Atur pola makan dan tanyakan obat yang aman ke dokter kalau perlu.", seek: "Periksa ke dokter kalau sering kambuh, susah menelan, muntah darah, atau berat badan turun tanpa sebab." },
      { name: "Migrain", category: "Saraf", icon: "ðŸ§ ", risk: "Bisa kambuh", summary: "Sakit kepala yang berdenyut dan sering bikin sensitif sama cahaya atau suara.", symptoms: ["Sakit kepala sedang sampai berat", "Mual atau muntah", "Sakit bila ada cahaya atau suara terlalu keras"], care: "Istirahat di tempat yang tenang dan catat pemicu. Diskusi soal pengobatan bisa dibicarakan dengan dokter.", seek: "Segera ke dokter atau rumah sakit kalau sakit kepala tiba-tiba parah, disertai lemas, kebingungan, atau susah bicara." },
      { name: "Anemia", category: "Darah", icon: "ðŸ©º", risk: "Perlu cek darah", summary: "Kadar sel darah merah atau hemoglobin rendah, bikin tubuh gampang capek dan pusing.", symptoms: ["Lemas dan gampang capek", "Pusing atau tampak pucat", "Nafas cepat saat beraktivitas"], care: "Penyebabnya bisa beda-beda, jadi perlu cek ke dokter. Jangan minum suplemen zat besi sembarangan tanpa saran tenaga kesehatan.", seek: "Periksa bila gejalanya menetap, terutama kalau sampai pingsan, sesak berat, atau ada perdarahan." },
      { name: "Demam Berdarah Dengue (DBD)", category: "Infeksi", icon: "ðŸ¦Ÿ", risk: "Perlu pantau ketat", summary: "Virus dengue yang masuk lewat gigitan nyamuk Aedes bisa bikin demam tinggi dan berbahaya kalau tidak diwaspadai.", symptoms: ["Demam tinggi", "Sakit kepala, otot, atau belakang mata", "Mual, ruam, atau sedikit berdarah"], care: "Segera cek ke fasilitas kesehatan kalau ada dugaan dengue. Banyak minum dan hindari aspirin atau ibuprofen kalau belum jelas penyebabnya.", seek: "Bawa ke rumah sakit kalau perut sakit banget, muntah terus, berdarah, lemas berat, atau kulit jadi dingin." },
      { name: "Tuberkulosis (TBC)", category: "Infeksi", icon: "ðŸ«", risk: "Perlu pengobatan tuntas", summary: "Infeksi bakteri yang sering menyerang paru-paru dan bisa menular lewat udara.", symptoms: ["Batuk lama", "Demam, berkeringat malam, atau berat badan turun", "Dahak bisa bercampur darah"], care: "Periksa ke dokter untuk diagnosis. Pengobatan TBC harus jalan sampai tuntas dan sesuai jadwal.", seek: "Segera periksa kalau batuk lama atau sering kontak dekat dengan penderita TBC. Pakai masker kalau lagi batuk-batuk.", aliases: ["Tuberkulosis Paru", "Tuberkulosis Kelenjar", "Tuberkulosis Tulang"], types: [{ name: "Paru", description: "TBC yang menyerang paru-paru." }, { name: "Kelenjar", description: "TBC yang menyerang kelenjar getah bening." }, { name: "Tulang", description: "TBC yang menyerang tulang atau sendi." }] },
      { name: "Infeksi Saluran Kemih", category: "Infeksi", icon: "ðŸ’§", risk: "Perlu diperiksa", summary: "Infeksi di bagian saluran kemih, paling sering di kandung kemih, bikin urin terasa nyeri atau sering ingin pipis.", symptoms: ["Nyeri atau panas saat buang air kecil", "Sering ingin pipis", "Urine keruh atau berbau aneh"], care: "Butuh pemeriksaan untuk tahu obat yang tepat. Antibiotik hanya boleh dipakai kalau resep dari dokter.", seek: "Segera ke dokter kalau demam tinggi, nyeri pinggang, muntah, atau sedang hamil." },
      { name: "Eksim / Gatal Kulit", category: "Kulit", icon: "ðŸŒ¿", risk: "Bisa kambuh", summary: "Kulit jadi kering, gatal, dan muncul ruam yang sering datang lagi.", symptoms: ["Kulit kering dan gatal", "Ruam yang datang dan pergi", "Kulit bisa menebal kalau sering digaruk"], care: "Gunakan pelembap yang lembut dan hindari pemicu yang bikin gatal. Dokter bisa kasih perawatan yang cocok dengan kondisi kulit.", seek: "Periksa kalau ruam makin luas, sakit, bernanah, atau tidak membaik." },
      { name: "Osteoartritis", category: "Sendi & tulang", icon: "ðŸ¦´", risk: "Perlu pengelolaan", summary: "Sendi terasa nyeri dan kaku, terutama kalau dipakai lama atau setelah tidur.", symptoms: ["Nyeri saat sendi dipakai", "Kaku setelah lama tidak bergerak", "Gerak sendi jadi terbatas"], care: "Olahraga yang pas dan jaga berat badan bisa membantu. Pilihan pengobatan biasanya dibahas dengan tenaga kesehatan.", seek: "Periksa kalau nyeri sendi berat, bengkak tiba-tiba, atau gerakan jadi sangat terbatas." },
      { name: "Depresi", category: "Kesehatan mental", icon: "ðŸŒ±", risk: "Perlu dukungan", summary: "Perasaan sedih atau down yang lama bisa mengganggu pikiran, tidur, dan cara kita menjalani hari.", symptoms: ["Sedih berkepanjangan atau hilang semangat", "Tidur, nafsu makan, atau energi berubah", "Sulit fokus dan merasa tidak berharga"], care: "Bicara dengan orang yang dipercaya dan cari bantuan profesional. Depresi bisa diatasi dengan dukungan yang tepat.", seek: "Kalau muncul pikiran menyakiti diri, jangan ditahan sendirian. Segera hubungi orang terdekat, tenaga profesional, atau layanan darurat." }
    ];

    const additionalDiseaseGroups = [
      { category: "Infeksi pencernaan", icon: "ðŸ¦ ", names: ["Kolera", "Tifus", "Paratifus", "Salmonelosis", "Shigellosis", "Keracunan Makanan Bakteri", "Amebiasis", "Giardiasis", "Kriptosporidiosis", "Rotavirus", "Norovirus"] },
      { category: "Infeksi", icon: "ðŸ¦ ", names: ["Pes", "Antraks", "Brusellosis", "Leptospirosis", "Tetanus", "Difteri", "Batuk Rejan (Pertusis)", "Demam Scarlet", "Penyakit Meningokokus", "Sepsis", "Aktinomikosis", "Nokardiosis", "Tifus Epidemi", "Demam Berbintik Rocky Mountain", "Demam Q", "Poliomielitis", "Rabies", "Ensefalitis Virus", "Demam Kuning", "Chikungunya", "Penyakit Virus Zika", "Ebola", "Cacar Air", "Herpes Zoster", "Campak", "Rubella", "Cacar Monyet (Mpox)", "Gondongan (Mumps)", "Mononukleosis Infeksiosa", "Sitomegalovirus", "COVID-19", "SARS", "MERS"] },
      { category: "Infeksi menular seksual", icon: "ðŸ§¬", names: ["Sipilis", "Gonore", "Klamidia", "Trikomoniasis", "Herpes Simpleks", "Kutil Kelamin (HPV)", "HIV/AIDS"] },
      { category: "Infeksi jamur", icon: "ðŸ„", names: ["Kandidiasis", "Kriptokokosis", "Aspergillosis", "Histoplasmosis", "Panu", "Kurap", "Kaki Atlet"] },
      { category: "Infeksi parasit", icon: "ðŸª±", names: ["Malaria", "Leishmaniasis", "Tripanosomiasis", "Toksoplasmosis", "Skistosomiasis", "Filariasis (Kaki Gajah)", "Cacing Pita", "Cacing Gelang", "Cacing Tambang", "Cacing Kremi", "Kudis (Skabies)", "Kutu Rambut"] },
      { category: "Pernapasan", icon: "ðŸ«", names: ["Pneumonia", "Bronkitis", "Sinusitis", "Radang Tenggorokan", "Penyakit Paru Obstruktif Kronis (PPOK)"] },
      { category: "Jantung & pembuluh", icon: "ðŸ’“", names: ["Penyakit Jantung Koroner", "Gagal Jantung", "Aritmia Jantung"] },
      { category: "Saraf", icon: "ðŸ§ ", names: ["Epilepsi", "Parkinson", "Alzheimer"] },
      { category: "Ginjal & saluran kemih", icon: "ðŸ’§", names: ["Penyakit Ginjal Kronis", "Batu Ginjal"] },
      { category: "Sendi & tulang", icon: "ðŸ¦´", names: ["Asam Urat", "Osteoporosis"] }
    ];
    const diseaseDescriptions = {
      "Kolera": "Infeksi usus dari bakteri yang bisa menyebar lewat makanan atau air tercemar dan menyebabkan diare berat.",
      "Tifus": "Infeksi bakteri yang biasanya menular lewat makanan atau air tercemar dan dapat menyebabkan demam berkepanjangan.",
      "Paratifus": "Infeksi bakteri yang mirip tifus dan biasanya menular lewat makanan atau air yang tercemar.",
      "Salmonelosis": "Infeksi bakteri Salmonella, sering terkait makanan tercemar, yang dapat menyebabkan diare dan kram perut.",
      "Shigellosis": "Infeksi usus oleh bakteri Shigella yang dapat menyebabkan diare, sakit perut, dan demam.",
      "Keracunan Makanan Bakteri": "Sakit setelah makan makanan yang tercemar bakteri atau racunnya; keluhannya bisa berupa mual, muntah, atau diare.",
      "Amebiasis": "Infeksi parasit ameba yang biasanya menyerang usus dan dapat menimbulkan diare atau sakit perut.",
      "Giardiasis": "Infeksi parasit di usus yang dapat menular lewat air atau makanan tercemar.",
      "Kriptosporidiosis": "Infeksi parasit usus yang dapat menyebabkan diare dan sering menyebar lewat air tercemar.",
      "Rotavirus": "Infeksi virus pada saluran cerna yang sering menyebabkan diare dan muntah, terutama pada anak kecil.",
      "Norovirus": "Virus yang mudah menular dan bisa menyebabkan muntah serta diare.",
      "Pes": "Infeksi bakteri yang biasanya menular melalui kutu hewan pengerat dan dapat menjadi kondisi serius.",
      "Antraks": "Infeksi bakteri dari spora yang bisa masuk lewat kulit, makanan, atau udara; bentuk penyakitnya bergantung pada jalur masuk.",
      "Brusellosis": "Infeksi bakteri yang dapat menular dari hewan ternak atau produk susu yang tidak dipasteurisasi.",
      "Leptospirosis": "Infeksi bakteri dari urine hewan yang mencemari air atau tanah, lalu masuk ke tubuh melalui kulit atau mulut.",
      "Tetanus": "Infeksi bakteri yang racunnya dapat membuat otot kaku dan kejang.",
      "Difteri": "Infeksi bakteri yang biasanya menyerang tenggorokan dan dapat mengganggu pernapasan.",
      "Batuk Rejan (Pertusis)": "Infeksi saluran napas yang menyebabkan batuk panjang dan berulang.",
      "Demam Scarlet": "Infeksi bakteri streptokokus yang dapat disertai sakit tenggorokan, demam, dan ruam.",
      "Penyakit Meningokokus": "Infeksi bakteri yang dapat menyerang selaput otak atau aliran darah dan perlu penanganan cepat.",
      "Sepsis": "Reaksi tubuh yang sangat berat terhadap infeksi dan dapat merusak organ.",
      "Aktinomikosis": "Infeksi bakteri yang dapat menimbulkan benjolan atau kumpulan nanah, biasanya di mulut, dada, atau perut.",
      "Nokardiosis": "Infeksi bakteri yang paling sering menyerang paru-paru, tetapi bisa menyebar ke bagian tubuh lain.",
      "Tifus Epidemi": "Infeksi bakteri yang biasanya menular lewat kutu badan dan menimbulkan demam serta ruam.",
      "Demam Berbintik Rocky Mountain": "Infeksi bakteri yang menular lewat gigitan kutu dan dapat menyebabkan demam serta ruam.",
      "Demam Q": "Infeksi bakteri yang biasanya menular dari hewan ternak ke manusia, terutama melalui udara yang tercemar.",
      "Poliomielitis": "Infeksi virus polio yang dapat menyerang saraf dan pada sebagian kasus menyebabkan kelumpuhan.",
      "Rabies": "Infeksi virus yang biasanya menular lewat gigitan hewan dan menyerang otak serta saraf.",
      "Ensefalitis Virus": "Peradangan otak akibat virus yang dapat menyebabkan demam, sakit kepala, atau perubahan kesadaran.",
      "Demam Kuning": "Infeksi virus yang menular lewat nyamuk dan dapat menyerang hati serta organ lain.",
      "Chikungunya": "Infeksi virus dari nyamuk yang sering menyebabkan demam dan nyeri sendi.",
      "Penyakit Virus Zika": "Infeksi virus yang umumnya menular lewat nyamuk; infeksi saat hamil dapat membahayakan perkembangan janin.",
      "Ebola": "Infeksi virus berat yang dapat menyebabkan demam dan gangguan pada banyak organ tubuh.",
      "Cacar Air": "Infeksi virus yang biasanya menimbulkan demam dan bintil berisi cairan yang gatal.",
      "Herpes Zoster": "Ruam nyeri yang muncul ketika virus cacar air aktif kembali di dalam tubuh.",
      "Campak": "Infeksi virus yang sangat mudah menular dan biasanya menyebabkan demam serta ruam.",
      "Rubella": "Infeksi virus yang sering menyebabkan ruam ringan, tetapi berbahaya bila terjadi saat kehamilan.",
      "Cacar Monyet (Mpox)": "Infeksi virus yang dapat menyebabkan demam, pembengkakan kelenjar, dan ruam atau luka pada kulit.",
      "Gondongan (Mumps)": "Infeksi virus yang dapat membuat kelenjar ludah di dekat rahang membengkak dan terasa nyeri.",
      "Mononukleosis Infeksiosa": "Infeksi virus yang sering menyebabkan badan sangat lelah, demam, sakit tenggorokan, dan kelenjar bengkak.",
      "Sitomegalovirus": "Infeksi virus yang umum; sering tidak terasa, tetapi bisa berat pada bayi dan orang dengan daya tahan tubuh lemah.",
      "COVID-19": "Infeksi virus corona yang terutama menyerang saluran napas dan tingkat beratnya bisa berbeda-beda.",
      "SARS": "Penyakit saluran napas akibat virus corona yang dapat menyebabkan gangguan pernapasan berat.",
      "MERS": "Penyakit saluran napas akibat virus corona yang dapat menjadi berat pada sebagian orang.",
      "Sipilis": "Infeksi yang menular lewat hubungan seksual dan dapat merusak organ bila tidak ditangani.",
      "Gonore": "Infeksi yang menular lewat hubungan seksual dan dapat menyerang saluran kemih atau organ reproduksi.",
      "Klamidia": "Infeksi yang menular lewat hubungan seksual dan sering tidak menimbulkan gejala.",
      "Trikomoniasis": "Infeksi parasit yang menular lewat hubungan seksual dan dapat menyebabkan keluhan pada organ reproduksi.",
      "Herpes Simpleks": "Infeksi virus yang dapat menimbulkan lepuhan atau luka di sekitar mulut atau organ reproduksi dan bisa kambuh.",
      "Kutil Kelamin (HPV)": "Infeksi HPV tertentu yang dapat menyebabkan kutil di sekitar organ reproduksi; jenis HPV lain berisiko menyebabkan kanker.",
      "HIV/AIDS": "HIV menyerang sistem kekebalan tubuh; AIDS adalah tahap lanjut bila infeksi tidak terkendali.",
      "Kandidiasis": "Infeksi jamur Candida yang bisa menyerang mulut, kulit, atau organ reproduksi.",
      "Kriptokokosis": "Infeksi jamur yang paling sering menyerang paru-paru dan pada kondisi tertentu bisa mencapai otak.",
      "Aspergillosis": "Infeksi atau reaksi tubuh terhadap jamur Aspergillus yang biasanya berkaitan dengan paru-paru.",
      "Histoplasmosis": "Infeksi jamur yang biasanya masuk ke tubuh saat spora di udara terhirup dan sering menyerang paru-paru.",
      "Panu": "Infeksi jamur kulit yang menimbulkan bercak dengan warna berbeda dari kulit sekitarnya.",
      "Kurap": "Infeksi jamur kulit yang sering membentuk ruam melingkar dan terasa gatal.",
      "Kaki Atlet": "Infeksi jamur pada kulit kaki yang dapat menyebabkan gatal, bersisik, atau pecah-pecah.",
      "Malaria": "Penyakit parasit yang menular lewat gigitan nyamuk dan dapat menyebabkan demam berulang.",
      "Leishmaniasis": "Infeksi parasit yang menular lewat gigitan lalat pasir dan dapat menyerang kulit atau organ dalam.",
      "Tripanosomiasis": "Kelompok infeksi parasit yang dapat menular melalui serangga dan menyerang darah atau sistem saraf.",
      "Toksoplasmosis": "Infeksi parasit yang sering tidak bergejala, tetapi dapat berbahaya pada kehamilan atau daya tahan tubuh lemah.",
      "Skistosomiasis": "Infeksi cacing parasit yang menular saat kulit terkena air tawar yang tercemar.",
      "Filariasis (Kaki Gajah)": "Infeksi cacing yang ditularkan nyamuk dan dapat menyebabkan pembengkakan pada bagian tubuh.",
      "Cacing Pita": "Infeksi cacing pipih yang biasanya terjadi setelah menelan makanan yang mengandung larva cacing.",
      "Cacing Gelang": "Infeksi cacing usus yang dapat menular lewat telur cacing pada tanah atau makanan tercemar.",
      "Cacing Tambang": "Infeksi cacing yang larvanya dapat masuk melalui kulit dan hidup di usus.",
      "Cacing Kremi": "Infeksi cacing kecil di usus yang sering menyebabkan gatal di sekitar anus, terutama malam hari.",
      "Kudis (Skabies)": "Gangguan kulit menular akibat tungau kecil yang biasanya menyebabkan gatal hebat.",
      "Kutu Rambut": "Serangga kecil yang hidup di rambut kepala dan menyebabkan gatal.",
      "Pneumonia": "Infeksi paru-paru yang dapat membuat batuk, demam, dan napas terasa berat.",
      "Bronkitis": "Peradangan saluran udara di paru-paru yang biasanya menyebabkan batuk.",
      "Sinusitis": "Peradangan rongga di sekitar hidung yang dapat menyebabkan hidung tersumbat dan rasa tertekan di wajah.",
      "Radang Tenggorokan": "Peradangan di tenggorokan yang bisa disebabkan virus atau bakteri dan membuat menelan terasa sakit.",
      "Penyakit Paru Obstruktif Kronis (PPOK)": "Penyakit paru jangka panjang yang membuat aliran udara menyempit dan napas terasa sesak.",
      "Penyakit Jantung Koroner": "Penyempitan pembuluh darah yang memasok darah ke otot jantung.",
      "Gagal Jantung": "Kondisi saat jantung tidak mampu memompa darah sebaik yang dibutuhkan tubuh.",
      "Aritmia Jantung": "Gangguan irama jantung yang membuat detak terlalu cepat, terlalu lambat, atau tidak teratur.",
      "Stroke": "Gangguan aliran darah ke otak atau perdarahan di otak yang perlu ditangani segera.",
      "Epilepsi": "Gangguan saraf yang menyebabkan kejang berulang.",
      "Parkinson": "Penyakit saraf yang dapat menyebabkan gerakan melambat, kaku, atau gemetar.",
      "Alzheimer": "Penyakit otak yang makin lama dapat mengganggu ingatan dan kemampuan menjalani kegiatan sehari-hari.",
      "Penyakit Ginjal Kronis": "Penurunan fungsi ginjal yang berlangsung lama dan biasanya perlu dipantau.",
      "Batu Ginjal": "Endapan keras dari mineral yang terbentuk di ginjal dan kadang menyebabkan nyeri saat keluar.",
      "Kanker Payudara": "Pertumbuhan sel tidak normal di jaringan payudara yang dapat membentuk benjolan atau perubahan lain.",
      "Kanker Paru": "Pertumbuhan sel tidak normal di paru-paru yang dapat mengganggu pernapasan.",
      "Kanker Usus Besar": "Pertumbuhan sel tidak normal di usus besar yang dapat berkembang perlahan.",
      "Asam Urat": "Penumpukan kristal asam urat di sendi yang bisa menyebabkan nyeri dan bengkak mendadak.",
      "Osteoporosis": "Kondisi saat tulang menjadi lebih rapuh sehingga lebih mudah patah."
    };
    const hepatitisTypes = ["A", "B", "C", "D", "E"].map((type) => ({
      name: `Hepatitis ${type}`,
      description: "Jenis hepatitis yang perlu dipastikan lewat pemeriksaan tenaga kesehatan."
    }));
    const additionalDiseases = additionalDiseaseGroups
      .filter((group) => group.names.length > 0)
      .flatMap((group) => group.names.map((name) => ({
        name,
        category: group.category,
        icon: group.icon,
        risk: "Perlu info medis",
        summary: diseaseDescriptions[name] || "Keterangan khusus penyakit ini belum tersedia.",
        symptoms: [],
        care: "",
        seek: "",
        limitedInfo: true
      })));
    additionalDiseases.push({
      name: "Hepatitis",
      category: "Infeksi",
      icon: "ðŸŸ ",
      risk: "Perlu info medis",
      summary: "Hepatitis adalah peradangan hati. Jenis A sampai E punya penyebab dan cara penularan yang berbeda.",
      symptoms: [],
      care: "",
      seek: "",
      limitedInfo: true,
      types: hepatitisTypes
    });
    additionalDiseases.push({
      name: "Kanker",
      category: "Kanker",
      icon: "ðŸŽ—ï¸",
      risk: "Perlu pemeriksaan",
      summary: "Kanker adalah pertumbuhan sel tubuh yang tidak normal. Pilihan ini memuat jenis-jenis utama, bukan semua subtipe kanker; diagnosis dan tahapnya perlu ditentukan lewat pemeriksaan.",
      symptoms: [],
      care: "",
      seek: "",
      limitedInfo: true,
      types: [
        { name: "Payudara", description: "Kanker yang bermula di jaringan payudara." },
        { name: "Paru", description: "Kanker yang bermula di paru-paru." },
        { name: "Usus besar", description: "Kanker yang bermula di usus besar atau rektum." },
        { name: "Prostat", description: "Kanker yang bermula di kelenjar prostat." },
        { name: "Serviks (leher rahim)", description: "Kanker yang bermula di leher rahim." },
        { name: "Ovarium", description: "Kanker yang bermula di indung telur." },
        { name: "Endometrium (rahim)", description: "Kanker yang bermula di lapisan dalam rahim." },
        { name: "Hati", description: "Kanker yang bermula di jaringan hati." },
        { name: "Lambung", description: "Kanker yang bermula di lambung." },
        { name: "Pankreas", description: "Kanker yang bermula di pankreas." },
        { name: "Kerongkongan", description: "Kanker yang bermula di saluran antara tenggorokan dan lambung." },
        { name: "Ginjal", description: "Kanker yang bermula di jaringan ginjal." },
        { name: "Kandung kemih", description: "Kanker yang bermula di lapisan kandung kemih." },
        { name: "Tiroid", description: "Kanker yang bermula di kelenjar tiroid di leher." },
        { name: "Melanoma kulit", description: "Kanker yang bermula dari sel pembuat pigmen kulit." },
        { name: "Kanker kulit lainnya", description: "Kanker yang bermula di sel kulit selain melanoma." },
        { name: "Otak", description: "Kanker yang bermula di jaringan otak." },
        { name: "Tulang", description: "Kanker yang bermula di tulang." },
        { name: "Leukemia", description: "Kanker pada jaringan pembentuk darah, biasanya melibatkan sumsum tulang." },
        { name: "Limfoma Hodgkin", description: "Kanker pada sistem limfatik jenis Hodgkin." },
        { name: "Limfoma Non-Hodgkin", description: "Kelompok kanker pada sistem limfatik selain jenis Hodgkin." },
        { name: "Multiple myeloma", description: "Kanker pada sel plasma, salah satu jenis sel darah putih." },
        { name: "Testis", description: "Kanker yang bermula di salah satu atau kedua testis." },
        { name: "Penis", description: "Kanker yang bermula di jaringan penis." },
        { name: "Vagina", description: "Kanker yang bermula di jaringan vagina." },
        { name: "Vulva", description: "Kanker yang bermula di bagian luar organ reproduksi perempuan." },
        { name: "Mulut", description: "Kanker yang bermula di bagian dalam mulut." },
        { name: "Nasofaring", description: "Kanker yang bermula di bagian atas tenggorokan di belakang hidung." },
        { name: "Laring", description: "Kanker yang bermula di kotak suara." },
        { name: "Kandung empedu", description: "Kanker yang bermula di kandung empedu." },
        { name: "Saluran empedu", description: "Kanker yang bermula di saluran pembawa cairan empedu." },
        { name: "Usus halus", description: "Kanker yang bermula di usus halus." },
        { name: "Kelenjar adrenal", description: "Kanker yang bermula di kelenjar di atas ginjal." },
        { name: "Mesothelioma", description: "Kanker pada selaput yang melapisi paru-paru atau rongga tubuh tertentu." },
        { name: "Sarkoma jaringan lunak", description: "Kelompok kanker yang bermula di otot, lemak, pembuluh, atau jaringan lunak lain." },
        { name: "Neuroblastoma", description: "Kanker yang bermula di sel saraf yang belum matang dan paling sering ditemukan pada anak." },
        { name: "Retinoblastoma", description: "Kanker langka pada retina mata yang biasanya terjadi pada anak." },
        { name: "Timus", description: "Kanker yang bermula di kelenjar timus di bagian dada." },
        { name: "Glioma", description: "Kelompok tumor yang bermula di sel penunjang jaringan otak atau sumsum tulang belakang." },
        { name: "Kanker lain", description: "Ada banyak jenis kanker lain; nama dan jenis pastinya perlu ditentukan lewat pemeriksaan." }
      ],
      levels: [
        { name: "Tahap 1", description: "Tahap awal; arti tepatnya bergantung pada jenis kanker. Penentuan tahap dilakukan dokter." },
        { name: "Tahap 2", description: "Tahap kanker dinilai dari jenis dan luas penyebarannya; penentuan tahap dilakukan dokter." },
        { name: "Tahap 3", description: "Tahap kanker dinilai dari jenis dan luas penyebarannya; penentuan tahap dilakukan dokter." },
        { name: "Tahap 4", description: "Pada banyak kanker, artinya kanker sudah menyebar jauh; arti tepatnya bergantung pada jenis kanker." }
      ]
    });
    additionalDiseases.push({
      name: "Stroke",
      category: "Saraf",
      icon: "ðŸ§ ",
      risk: "Darurat bila bergejala",
      summary: "Stroke terjadi saat aliran darah ke otak tersumbat atau ada pembuluh darah yang pecah. Wajah mencong, lemah sebelah, atau bicara pelo perlu pertolongan darurat segera.",
      symptoms: [],
      care: "",
      seek: "",
      limitedInfo: true,
      types: [
        { name: "Iskemik", description: "Terjadi saat aliran darah ke bagian otak tersumbat." },
        { name: "Hemoragik", description: "Terjadi saat pembuluh darah di otak pecah dan menyebabkan perdarahan." }
      ]
    });

    const diseases = [...diseaseCatalog, ...additionalDiseases];

    const categories = ["Semua", ...new Set(diseases.map((disease) => disease.category))];
    const grid = document.getElementById("disease-grid");
    const filters = document.getElementById("filters");
    const searchInput = document.getElementById("search-input");
    const resultCount = document.getElementById("result-count");
    const dialog = document.getElementById("detail-dialog");
    const dashboardCategories = document.getElementById("dashboard-categories");
    const popularTopics = document.getElementById("popular-topics");
    let activeCategory = "Semua";
    const chatMessages = [];
    const chatLog = document.getElementById("chat-messages");
    const chatInput = document.getElementById("chat-input");
    const chatSend = document.getElementById("chat-send");
    const chatStatus = document.getElementById("chat-status");
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const authDialog = document.getElementById("auth-dialog");
    const authContent = document.getElementById("auth-content");
    const authOpen = document.getElementById("auth-open");
    const logoutAction = document.getElementById("logout-action");
    let currentUser = null;
    let authMode = "login";
    let authServiceError = "";

    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      navLinks.classList.toggle("open", !isExpanded);
    });

    navLinks.addEventListener("click", (event) => {
      if (!event.target.closest("a")) return;
      menuToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("open");
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      menuToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("open");
    });

    function appendChatMessage(role, text, pending = false) {
      const message = document.createElement("div");
      message.className = `chat-message ${role}${pending ? " pending" : ""}`;
      message.textContent = text;
      chatLog.append(message);
      chatLog.scrollTop = chatLog.scrollHeight;
      return message;
    }

    function resetChat() {
      chatMessages.length = 0;
      chatLog.replaceChildren();
      appendChatMessage(
        "assistant",
        currentUser
          ? `Halo, ${(currentUser.user_metadata?.name || currentUser.email)}! Saya bisa membantu menjelaskan informasi kesehatan umum. Apa yang ingin kamu ketahui?`
          : "Masuk atau buat akun untuk menggunakan asisten AI kesehatan."
      );
      chatStatus.textContent = "";
      chatStatus.classList.remove("error");
      updateChatAccess();
    }

    function updateChatAccess() {
      const signedIn = Boolean(currentUser);
      chatInput.disabled = !signedIn;
      chatSend.disabled = !signedIn;
      chatInput.placeholder = signedIn
        ? "Contoh: Apa kebiasaan yang membantu menjaga tekanan darah?"
        : "Masuk terlebih dahulu untuk bertanya kepada asisten AI.";
      if (!signedIn && !chatStatus.classList.contains("error")) {
        chatStatus.textContent = authServiceError || "Asisten AI tersedia setelah masuk ke akun.";
        chatStatus.classList.toggle("error", Boolean(authServiceError));
      } else if (signedIn && !chatStatus.classList.contains("error")) {
        chatStatus.textContent = "";
        chatStatus.classList.remove("error");
      }
    }

    function renderAccountState() {
      if (currentUser) {
        authOpen.textContent = `Halo, ${(currentUser.user_metadata?.name || currentUser.email)}`;
        authOpen.title = `Masuk sebagai ${(currentUser.user_metadata?.name || currentUser.email)}`;
        authOpen.disabled = true;
        logoutAction.hidden = false;
      } else {
        authOpen.textContent = "Masuk";
        authOpen.title = "Masuk atau buat akun";
        authOpen.disabled = false;
        logoutAction.hidden = true;
      }
      updateChatAccess();
    }

    function renderAuthDialog(mode) {
      authMode = mode;
      const registering = mode === "register";
      authContent.innerHTML = `
        <div class="auth-card">
          <div class="auth-card-head">
            <div>
              <h2 id="auth-title">${registering ? "Buat akun Sehatpedia" : "Selamat datang kembali"}</h2>
              <p>${registering ? "Daftar untuk menggunakan asisten kesehatan AI." : "Masuk untuk melanjutkan ke asisten kesehatan AI."}</p>
            </div>
            <button class="close-btn" type="button" aria-label="Tutup">Ã—</button>
          </div>
          <form class="auth-form" id="auth-form" novalidate>
            ${registering ? `<label class="auth-field">Nama
              <input name="name" type="text" autocomplete="name" maxlength="60" required>
            </label>` : ""}
            <label class="auth-field">Email
              <input name="email" type="email" autocomplete="email" maxlength="254" required>
            </label>
            <label class="auth-field">Kata sandi
              <input name="password" type="password" autocomplete="${registering ? "new-password" : "current-password"}" minlength="10" maxlength="128" required>
              ${registering ? "<small>Minimal 10 karakter.</small>" : ""}
            </label>
            <p class="auth-status" id="auth-status" role="status" aria-live="polite"></p>
            <button class="auth-submit" type="submit">${registering ? "Daftar" : "Masuk"}</button>
          </form>
          <p class="auth-switch">
            ${registering ? "Sudah punya akun?" : "Belum punya akun?"}
            <button type="button" data-auth-mode="${registering ? "login" : "register"}">${registering ? "Masuk" : "Daftar"}</button>
          </p>
        </div>`;
    }

    function openAuthDialog(mode = "login") {
      if (currentUser) return;
      renderAuthDialog(mode);
      if (!authDialog.open) authDialog.showModal();
      authContent.querySelector('input[name="email"]').focus();
    }

    authOpen.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      openAuthDialog(currentUser ? "login" : authMode);
    });

    logoutAction.addEventListener("click", async () => {
      logoutAction.disabled = true;

      try {
        const { error } = await supabase.auth.signOut();

        if (error) throw error;

        currentUser = null;
        chatMessages.length = 0;
        authServiceError = "";

        renderAccountState();
        resetChat();

        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");

      } catch (error) {
        chatStatus.textContent = error.message || "Tidak dapat keluar dari akun.";
        chatStatus.classList.add("error");
      } finally {
        logoutAction.disabled = false;
      }
    });

    authContent.addEventListener("click", (event) => {
      if (event.target.closest(".close-btn")) {
        authDialog.close();
        return;
      }
      const modeButton = event.target.closest("[data-auth-mode]");
      if (modeButton) renderAuthDialog(modeButton.dataset.authMode);
    });

    authContent.addEventListener("submit", async (event) => {
      if (event.target.id !== "auth-form") return;

      event.preventDefault();

      const form = event.target;
      const formData = new FormData(form);
      const registering = authMode === "register";

      const email = formData.get("email");
      const password = formData.get("password");
      const name = formData.get("name");

      const status = document.getElementById("auth-status");
      const submit = form.querySelector(".auth-submit");

      status.textContent = "";
      submit.disabled = true;
      submit.textContent = registering ? "Membuat akun..." : "Memeriksa...";

      try {
        let result;

        if (registering) {
          result = await supabase.auth.signUp({
            email,
            password,
            options: {
              data: { name }
            }
          });
        } else {
          result = await supabase.auth.signInWithPassword({
            email,
            password
          });
        }

        if (result.error) throw result.error;

        currentUser = result.data.user;
        authServiceError = "";

        if (registering && !result.data.session) {
          currentUser = null;
          renderAccountState();
          resetChat();

          status.textContent = "Pendaftaran berhasil. Silakan periksa email untuk verifikasi akun."; 
          return;
        }

        authDialog.close();
        renderAccountState();
        resetChat();

      } catch (error) {
        status.textContent = error.message || "Permintaan akun gagal.";
      } finally {
        submit.disabled = false;
        submit.textContent = registering ? "Daftar" : "Masuk";
      }
    });

    authDialog.addEventListener("click", (event) => {
      if (event.target === authDialog) authDialog.close();
    });

    async function loadCurrentUser() {
      try {
        const { data, error } = await supabase.auth.getUser();

        if (error) throw error;

        currentUser = data.user;
        authServiceError = "";

      } catch (error) {
        currentUser = null;
        authServiceError = error.message || "Tidak dapat memeriksa akun.";
      }

      renderAccountState();
      resetChat();
    }
  
  document.getElementById("chat-form").addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!currentUser) {
    openAuthDialog("login");
    return;
  }

  const message = chatInput.value.trim();
  if (!message || chatSend.disabled) return;

  chatMessages.push({ role: "user", content: message });
  appendChatMessage("user", message);
  chatInput.value = "";
  chatSend.disabled = true;
  chatStatus.textContent = "";
  chatStatus.classList.remove("error");

  const pending = appendChatMessage(
    "assistant",
    "Sedang menyiapkan jawabanâ€¦",
    true
  );

  try {
    const { data: sessionData, error: sessionError } =
      await supabase.auth.getSession();

    if (sessionError) throw sessionError;

    const accessToken = sessionData.session?.access_token;

    if (!accessToken) {
      throw new Error("Sesi login tidak ditemukan. Silakan login kembali.");
    }

    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${accessToken}`
      },
      body: JSON.stringify({ messages: chatMessages.slice(-10) })
    });
    
    const result = await response.json();

      if (response.status === 401) {
        currentUser = null;
        renderAccountState();
        openAuthDialog("login");
      }

      if (!response.ok) {
        throw new Error(
          result.error || "Asisten AI belum dapat menjawab. Coba lagi."
        );
      }

      if (typeof result.reply !== "string" || !result.reply.trim()) {
        throw new Error("Jawaban AI kosong. Silakan coba lagi.");
      }

      pending.remove();
      chatMessages.push({ role: "assistant", content: result.reply });
      appendChatMessage("assistant", result.reply);

    } catch (error) {
      pending.remove();
      chatMessages.pop();

      chatStatus.textContent =
        error.message || "Tidak dapat menghubungi asisten AI.";
      chatStatus.classList.add("error");

    } finally {
      chatSend.disabled = !currentUser;

      if (currentUser) {
        chatInput.focus();
      }
    }
});
    document.getElementById("chat-reset").addEventListener("click", resetChat);

    function renderDashboard() {
      document.getElementById("topic-total").textContent = diseases.length;
      document.getElementById("category-total").textContent = categories.length - 1;
      document.getElementById("today-date").textContent = new Intl.DateTimeFormat("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      }).format(new Date());

      dashboardCategories.innerHTML = categories
        .filter((category) => category !== "Semua")
        .slice(0, 6)
        .map((category) => {
          const representative = diseases.find((disease) => disease.category === category);
          return `<button class="category-shortcut" type="button" data-dashboard-category="${category}">
            <span aria-hidden="true">${representative.icon}</span><strong>${category}</strong>
          </button>`;
        }).join("");

      const popularNames = ["Influenza", "Hipertensi", "Diabetes"];
      const featured = popularNames
        .map((name) => diseases.find((disease) => disease.name === name))
        .filter(Boolean);

      popularTopics.innerHTML = featured.map((disease) => {
        const index = diseases.indexOf(disease);
        return `<button class="topic-row" type="button" data-detail="${index}">
          <span class="metric-icon" aria-hidden="true">${disease.icon}</span>
          <span><strong>${disease.name}</strong><small>${disease.category} Â· ${disease.risk}</small></span>
        </button>`;
      }).join("");
    }

    function renderFilters() {
      filters.innerHTML = categories.map((category) =>
        `<button class="filter${category === activeCategory ? " active" : ""}" type="button" aria-pressed="${category === activeCategory}" data-category="${category}">${category}</button>`
      ).join("");
    }

    function renderDiseases() {
      const query = searchInput.value.trim().toLocaleLowerCase("id");
      const filtered = diseases.filter((disease) => {
        const categoryMatches = activeCategory === "Semua" || disease.category === activeCategory;
        const searchable = `${disease.name} ${disease.category} ${disease.summary} ${disease.symptoms.join(" ")} ${(disease.aliases || []).join(" ")} ${(disease.types || []).map((type) => type.name).join(" ")}`.toLocaleLowerCase("id");
        return categoryMatches && (!query || searchable.includes(query));
      });

      resultCount.textContent = `${filtered.length} topik`;
      if (filtered.length === 0) {
        grid.innerHTML = '<div class="empty">Topik belum ditemukan. Coba kata kunci atau kategori lain.</div>';
        return;
      }

      grid.innerHTML = filtered.map((disease) => {
        const index = diseases.indexOf(disease);
        return `<article class="card">
          <div class="card-top"><span class="card-icon" aria-hidden="true">${disease.icon}</span><span class="category">${disease.category}</span></div>
          <h3>${disease.name}</h3>
          <p>${disease.summary}</p>
          <div class="card-bottom"><span class="risk"><span class="risk-dot"></span>${disease.risk}</span><button class="details-btn" type="button" data-detail="${index}">Baca ringkasan â†’</button></div>
        </article>`;
      }).join("");
    }

    function showDetails(disease) {
      const renderChoice = (kind, label, choices) => {
        if (!choices || choices.length === 0) return "";
        return `<label class="disease-choice">${label}
          <select data-disease-choice="${kind}">
            <option value="">Pilih salah satu...</option>
            ${choices.map((choice, index) => `<option value="${index}">${choice.name}</option>`).join("")}
          </select>
          <small data-choice-description="${kind}">Pilih salah satu untuk melihat penjelasan singkat.</small>
        </label>`;
      };

      document.getElementById("modal-content").innerHTML = `
        <div class="modal-head">
          <div class="modal-title"><span class="card-icon" aria-hidden="true">${disease.icon}</span><div><h2 id="modal-name">${disease.name}</h2><span>${disease.category}</span></div></div>
          <button class="close-btn" type="button" aria-label="Tutup">Ã—</button>
        </div>
        <div class="modal-body">
          ${renderChoice("types", "Pilih tipe", disease.types)}
          ${renderChoice("levels", "Pilih tingkatan", disease.levels)}
          ${disease.limitedInfo
            ? `<h3>Gambaran umum</h3><p>${disease.summary}</p><p>Gejala dan penanganan khusus dapat berbeda. Konsultasikan pemeriksaan dan langkah yang sesuai dengan tenaga kesehatan.</p>`
            : `<h3>Gambaran umum</h3><p>${disease.summary}</p>
              <h3>Gejala yang mungkin muncul</h3><ul>${disease.symptoms.map((symptom) => `<li>${symptom}</li>`).join("")}</ul>
              <h3>Langkah awal</h3><p>${disease.care}</p>
              <h3>Kapan perlu mencari bantuan?</h3><p>${disease.seek}</p>`}
          <p class="modal-disclaimer">Gejala dapat memiliki banyak penyebab. Informasi ini bukan diagnosis. Konsultasikan kondisi pribadi dengan dokter atau tenaga kesehatan.</p>
        </div>`;
      dialog.querySelectorAll("[data-disease-choice]").forEach((select) => {
        select.addEventListener("change", () => {
          const description = dialog.querySelector(`[data-choice-description="${select.dataset.diseaseChoice}"]`);
          const choice = select.value === "" ? null : disease[select.dataset.diseaseChoice][Number(select.value)];
          description.textContent = choice
            ? choice.description
            : "Pilih salah satu untuk melihat penjelasan singkat.";
        });
      });
      dialog.showModal();
      dialog.querySelector(".close-btn").focus();
    }

    filters.addEventListener("click", (event) => {
      const button = event.target.closest("[data-category]");
      if (!button) return;
      activeCategory = button.dataset.category;
      renderFilters();
      renderDiseases();
    });

    dashboardCategories.addEventListener("click", (event) => {
      const button = event.target.closest("[data-dashboard-category]");
      if (!button) return;
      activeCategory = button.dataset.dashboardCategory;
      searchInput.value = "";
      renderFilters();
      renderDiseases();
      document.getElementById("penyakit").scrollIntoView({ behavior: "smooth" });
    });

    popularTopics.addEventListener("click", (event) => {
      const button = event.target.closest("[data-detail]");
      if (button) showDetails(diseases[Number(button.dataset.detail)]);
    });

    grid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-detail]");
      if (button) showDetails(diseases[Number(button.dataset.detail)]);
    });

    document.getElementById("search-form").addEventListener("submit", (event) => {
      event.preventDefault();
      renderDiseases();
      document.getElementById("penyakit").scrollIntoView({ behavior: "smooth" });
    });

    searchInput.addEventListener("input", renderDiseases);
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog || event.target.closest(".close-btn")) dialog.close();
    });

    loadCurrentUser();
    renderDashboard();
    renderFilters();
    renderDiseases();
  
