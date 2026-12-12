import React, { useMemo, useState } from 'react';
import { Activity, ArrowRight, ArrowUpRight, BookOpen, CalendarDays, CheckCircle2, ChevronRight, CircleHelp, ClipboardCheck, ClipboardList, ExternalLink, HeartHandshake, Info, LockKeyhole, MapPin, Menu, Search, ShieldCheck, Stethoscope, Users, X, Globe, FileText, LogIn, LayoutDashboard, LogOut, HandHeart, Building2, GraduationCap, CheckSquare, Target, BookMarked } from 'lucide-react';

const areas = ['Gempolsari','Cijerah','Caringin','Cibuntu','Warung Muncang','Cigondewah Rahayu','Cigondewah Kaler','Cigondewah Kidul'];
const education = [
  {category:'Dasar',title:'Mengenal HIV dan AIDS',summary:'Memahami perbedaan HIV dan AIDS, serta pentingnya informasi yang tepat.',body:'HIV adalah virus yang menyerang sistem kekebalan tubuh. AIDS merupakan tahap lanjut infeksi HIV yang dapat dicegah melalui diagnosis dan perawatan yang tepat. Informasi ini bersifat edukatif dan tidak menggantikan konsultasi tenaga kesehatan.'},
  {category:'Pencegahan',title:'Cara penularan dan pencegahan',summary:'Kenali cara penularan HIV dan langkah pencegahan yang tepat.',body:'HIV tidak menular melalui berjabat tangan, berpelukan, berbagi makanan, menggunakan toilet bersama, atau gigitan nyamuk. Untuk informasi tentang pencegahan dan pemeriksaan, konsultasikan dengan tenaga kesehatan atau fasilitas layanan resmi.'},
  {category:'Anti-stigma',title:'Mengurangi stigma dan diskriminasi',summary:'Kepedulian dimulai dengan menghormati privasi dan martabat setiap orang.',body:'Jangan menyebarkan dugaan atau status kesehatan seseorang. Gunakan bahasa yang menghormati martabat, minta izin sebelum membantu, dan dukung akses layanan tanpa diskriminasi.'},
  {category:'Layanan',title:'Tes, pengobatan, dan dukungan',summary:'Ketahui langkah awal untuk bertanya tentang layanan kesehatan.',body:'Informasi tes, pengobatan, dan rujukan harus dikonfirmasi ke Puskesmas atau fasilitas kesehatan berwenang. Materi daring bukan alat diagnosis. Petugas kesehatan dapat menjelaskan pilihan layanan sesuai kebutuhan.'},
  {category:'Komunitas',title:'Peran Warga Peduli AIDS',summary:'WPA mendukung edukasi, kepedulian warga, dan hubungan dengan layanan.',body:'WPA dapat mendukung edukasi, menghubungkan warga dengan layanan, membantu kegiatan pencegahan, serta membangun lingkungan yang inklusif bersama mitra. Kader tidak menggantikan peran tenaga kesehatan.'},
  {category:'Privasi',title:'Membantu dengan aman',summary:'Dengarkan tanpa menghakimi dan jaga kerahasiaan informasi pribadi.',body:'Jangan meminta atau membagikan informasi kesehatan pribadi melalui kolom komentar, grup publik, atau perangkat bersama. Untuk kebutuhan bantuan, gunakan kanal resmi yang sudah diverifikasi dan prosedur yang menjaga persetujuan serta kerahasiaan.'},
  {category:'Strategi KPA',title:'Strategi penanggulangan HIV: Suluh, Temukan, Obati, Pertahankan',summary:'Empat langkah utama yang ditampilkan dalam leaflet KPA Kota Bandung TA 2026.',body:'SULUH — Pahami HIV-AIDS, jauhi penyakitnya bukan pengidapnya.\n\nTEMUKAN — Segera lakukan tes HIV untuk mengetahui status. Pemeriksaan dan interpretasi hasil dilakukan melalui layanan kesehatan yang berwenang.\n\nOBATI — Obati HIV agar kualitas hidup lebih baik. Terapi antiretroviral (ARV) digunakan sesuai penilaian dan pendampingan tenaga kesehatan.\n\nPERTAHANKAN — Tetap minum obat ARV sesuai petunjuk tenaga kesehatan dan lakukan kontrol berkala. Jangan mengubah atau menghentikan terapi tanpa berkonsultasi.'},
  {category:'Pencegahan',title:'Strategi ABCDE pencegahan HIV',summary:'Ringkasan pendekatan pencegahan yang tercantum dalam leaflet KPA.',body:'A — Abstinence: leaflet menjelaskan abstinensi sebagai tidak melakukan hubungan seksual.\n\nB — Be Faithful: saling setia pada satu pasangan seksual.\n\nC — Use Condom: penggunaan kondom dapat mengurangi risiko penularan HIV saat hubungan seksual.\n\nD — Don’t Use Drugs: hindari penggunaan narkoba, khususnya praktik berbagi jarum suntik.\n\nE — Education: berikan edukasi HIV-AIDS yang komprehensif kepada masyarakat.\n\nCatatan: strategi pencegahan perlu disampaikan secara tidak menghakimi dan disesuaikan dengan informasi kesehatan terkini serta konsultasi tenaga kesehatan.'},
  {category:'Tes & diagnosis',title:'Tes HIV dan konsultasi',summary:'Diagnosis HIV memerlukan pemeriksaan melalui layanan kesehatan, bukan penilaian gejala sendiri.',body:'Leaflet KPA Kota Bandung menyebut layanan testing dan konseling HIV tersedia melalui seluruh Puskesmas, 31 rumah sakit, serta 8 lapas/klinik/rutan di Kota Bandung.\n\nTes HIV harus dilakukan melalui layanan pemeriksaan yang berwenang. Jenis tes, waktu pemeriksaan, periode jendela, dan interpretasi hasil perlu dijelaskan oleh petugas kesehatan. Jangan menggunakan gejala atau ilustrasi tahapan penyakit untuk menyimpulkan status HIV seseorang.'},
  {category:'Pengobatan',title:'Terapi antiretroviral (ARV)',summary:'Informasi dasar mengenai tujuan pengobatan HIV sebagaimana dirangkum dalam leaflet.',body:'Leaflet KPA menjelaskan tujuan terapi antiretroviral (ARV), yaitu menekan replikasi virus dalam tubuh, meningkatkan kualitas hidup ODHIV, dan mencegah penularan HIV kepada orang lain.\n\nPengobatan dan pemantauan harus mengikuti arahan tenaga kesehatan. Informasi pada halaman ini bukan pengganti konsultasi, resep, atau instruksi klinis.'},
  // {category:'Layanan Kota Bandung',title:'Akses layanan pengobatan ODHIV',summary:'Daftar fasilitas yang dicantumkan pada leaflet KPA Kota Bandung, per Maret 2026.',body:'Terdapat akses layanan di 12 Puskesmas: \n• Caringin, Cibiru, Cipamokolan, Garuda, Kopo, Ibrahim Adjie, Padasuka, Pasundan, Salam, Talaga Bodas, Puter, dan Cibuntu.\n\nLeaflet juga mencantumkan 19 rumah sakit/klinik: Klinik Utama Cibadak; Klinik Mawar PKBI; RS Advent; RS Al Islam; RSU Bungsu; RS Immanuel; RS Kebon Jati; RS Muhammadiyah; RS Paru Rotinsulu; RS Bhayangkara Sartika Asih; RS Santosa Bandung Central; RS Pindad; RS Santo Borromeus; RS Santo Yusuf; RSAU dr. Salamun; RSUP dr. Hasan Sadikin; RSUD Kota Bandung; RSUD Bandung Kiwari; dan RSU Hermina Pasteur.\n\nDaftar ini disalin dari leaflet KPA Kota Bandung TA 2026 (per Maret 2026). Konfirmasi terlebih dahulu alamat, ketersediaan layanan, jadwal, dan mekanisme rujukan sebelum berkunjung.'}
  // {category:'Layanan Kota Bandung',
  //   title:'Akses layanan pengobatan ODHIV',
  //   summary:'Daftar fasilitas yang dicantumkan pada leaflet KPA Kota Bandung, per Maret 2026.',
  //   body:'Terdapat akses layanan di 12 Puskesmas: \n• Caringin - <a   href={`https://maps.app.goo.gl/UR4P6YCiDAuya4RV9}`} target="_blank" Jl. Caringin No. 103, Kel. Babakan Ciparay, Kec. Babakan Ciparay, Kota Bandung 40223.>\n• Cibiru - Jl. Manisi No. 87, Kel. Cipadung, Kec. Cibiru, Kota Bandung 40615.\n• Cipamokolan - Jl. Cipamokolan No. 71, Kel. Cipamokolan, Kec. Rancasari, Kota Bandung 40292.\n• Garuda - Jl. Dadali No. 81, Kel. Garuda, Kec. Andir, Kota Bandung 40184.\n• Kopo - Jl. Raya Kopo No. 367, Kel. Kebon Lega, Kec. Bojongloa Kidul, Kota Bandung 40233.\n• Ibrahim Adjie - Jl. Ibrahim Adjie No. 88, Kel. Kebonwaru, Kec. Batununggal, Kota Bandung 40272.\n• Padasuka - Jl. Padasuka No. 3, Kel. Padasuka, Kec. Cibeunying Kidul, Kota Bandung 40125.\n• Pasundan - Jl. Pasundan No. 99, Kel. Balonggede, Kec. Regol, Kota Bandung 40251.\n• Salam - Jl. Salam No. 27, Kel. Cihapit, Kec. Bandung Wetan, Kota Bandung 40114.\n• Talaga Bodas - Jl. Talaga Bodas No. 35, Kel. Malabar, Kec. Lengkong, Kota Bandung 40262.\n• Puter - Jl. Puter No. 3, Kel. Sadang Serang, Kec. Coblong, Kota Bandung 40133.\n• Cibuntu - Jl. Syahbandar No. 1, Kel. Caringin, Kec. Bandung Kulon, Kota Bandung 40212.\n\nTerdapat akses juga di 19 rumah sakit/klinik: \n• Klinik Utama Cibadak\n• Klinik Mawar PKBI\n• RS Advent\n• RS Al Islam\n• RSU Bungsu\n• RS Immanuel\n• RS Kebon Jati\n• RS Muhammadiyah\n• RS Paru Rotinsulu\n• RS Bhayangkara Sartika Asih\n• RS Santosa Bandung Central\n• RS Pindad\n• RS Santo Borromeus\n• RS Santo Yusuf\n• RSAU dr. Salamun\n• RSUP dr. Hasan Sadikin\n• RSUD Kota Bandung\n• RSUD Bandung Kiwari\n• RSU Hermina Pasteur.\n\nDaftar ini bersumber dari leaflet KPA Kota Bandung TA 2026 (per Maret 2026). Konfirmasi terlebih dahulu alamat, ketersediaan layanan, jadwal, dan mekanisme rujukan sebelum berkunjung.'
  // }
  {
    category: 'Layanan Kota Bandung',
    title: 'Akses layanan pengobatan ODHIV',
    summary: 'Daftar fasilitas yang dicantumkan pada leaflet KPA Kota Bandung, per Maret 2026.',
    body: `
  <strong>12 Puskesmas</strong>

  • Puskesmas Caringin
  <a href="https://www.google.com/maps/search/?api=1&query=Puskesmas+Caringin+Bandung" target="_blank" rel="noopener noreferrer">Jl. Caringin No. 103, Babakan Ciparay  ↗</a>

  • Puskesmas Cibiru
  <a href="https://www.google.com/maps/search/?api=1&query=Puskesmas+Cibiru+Bandung" target="_blank" rel="noopener noreferrer">Jl. Manisi No. 87, Cipadung ↗</a>

  • Puskesmas Cipamokolan
  <a href="https://www.google.com/maps/search/?api=1&query=Puskesmas+Cipamokolan+Bandung" target="_blank" rel="noopener noreferrer">Jl. Cipamokolan No. 71, Rancasari ↗</a>

  • Puskesmas Garuda
  <a href="https://www.google.com/maps/search/?api=1&query=Puskesmas+Garuda+Bandung" target="_blank" rel="noopener noreferrer">Jl. Dadali No. 81, Andir ↗</a>

  • Puskesmas Kopo
  <a href="https://www.google.com/maps/search/?api=1&query=Puskesmas+Kopo+Bandung" target="_blank" rel="noopener noreferrer">Jl. Raya Kopo No. 367, Bojongloa Kidul ↗</a>

  • Puskesmas Ibrahim Adjie
  <a href="https://www.google.com/maps/search/?api=1&query=Puskesmas+Ibrahim+Adjie+Bandung" target="_blank" rel="noopener noreferrer">Jl. Ibrahim Adjie No. 88, Batununggal ↗</a>

  • Puskesmas Padasuka
  <a href="https://www.google.com/maps/search/?api=1&query=Puskesmas+Padasuka+Bandung" target="_blank" rel="noopener noreferrer">Jl. Padasuka No. 3, Cibeunying Kidul ↗</a>

  • Puskesmas Pasundan
  <a href="https://www.google.com/maps/search/?api=1&query=Puskesmas+Pasundan+Bandung" target="_blank" rel="noopener noreferrer">Jl. Pasundan No. 99, Regol ↗</a>

  • Puskesmas Salam
  <a href="https://www.google.com/maps/search/?api=1&query=Puskesmas+Salam+Bandung" target="_blank" rel="noopener noreferrer">Jl. Salam No. 27, Bandung Wetan ↗</a>

  • Puskesmas Talaga Bodas
  <a href="https://www.google.com/maps/search/?api=1&query=Puskesmas+Talaga+Bodas+Bandung" target="_blank" rel="noopener noreferrer">Jl. Talaga Bodas No. 35, Lengkong ↗</a>

  • Puskesmas Puter
  <a href="https://www.google.com/maps/search/?api=1&query=Puskesmas+Puter+Bandung" target="_blank" rel="noopener noreferrer">Jl. Puter No. 3, Coblong ↗</a>

  • Puskesmas Cibuntu
  <a href="https://www.google.com/maps/search/?api=1&query=Puskesmas+Cibuntu+Bandung" target="_blank" rel="noopener noreferrer">Jl. Syahbandar No. 1, Bandung Kulon ↗</a>



  <strong>19 Rumah Sakit / Klinik</strong>

  • Klinik Utama Cibadak
  <a href="https://www.google.com/maps/search/?api=1&query=Klinik+Utama+Dr+HA+Rotinsulu+Cibadak+Bandung" target="_blank" rel="noopener noreferrer">Jl. Cibadak No. 214, Cibadak, Kec. Astanaanyar ↗</a>

  • Klinik Mawar PKBI
  <a href="https://www.google.com/maps/search/?api=1&query=Klinik+Mawar+PKBI+Bandung" target="_blank" rel="noopener noreferrer">Jl. Pasir Kaliki No. 26, Kb. Jeruk, Kec. Andir ↗</a>

  • RS Advent
  <a href="https://www.google.com/maps/search/?api=1&query=RS+Advent+Bandung" target="_blank" rel="noopener noreferrer">Jl. Cihampelas No. 161, Cipaganti, Kec. Coblong ↗</a>

  • RS Al Islam
  <a href="https://www.google.com/maps/search/?api=1&query=RS+Al+Islam+Bandung" target="_blank" rel="noopener noreferrer">Jl. Soekarno-Hatta No. 644 ↗</a>

  • RSU Bungsu
  <a href="https://www.google.com/maps/search/?api=1&query=RSU+Bungsu+Bandung" target="_blank" rel="noopener noreferrer">Jl. Veteran No. 6, Kb. Pisang, Kec. Sumur Bandung ↗</a>

  • RS Immanuel
  <a href="https://www.google.com/maps/search/?api=1&query=RS+Immanuel+Bandung" target="_blank" rel="noopener noreferrer">Jl. Raya Kopo No. 161, Situsaeur, Kec. Bojongloa Kidul ↗</a>

  • RS Kebon Jati
  <a href="https://www.google.com/maps/search/?api=1&query=RS+Kebon+Jati+Bandung" target="_blank" rel="noopener noreferrer">Jl. Kebon Jati No. 152, Ciroyom, Kec. Andir ↗</a>

  • RS Muhammadiyah
  <a href="https://www.google.com/maps/search/?api=1&query=RS+Muhammadiyah+Bandung" target="_blank" rel="noopener noreferrer">Jl. K.H. Ahmad Dahlan No. 53 ↗</a>

  • RS Paru Rotinsulu
  <a href="https://www.google.com/maps/search/?api=1&query=RS+Paru+Dr+HA+Rotinsulu+Bandung" target="_blank" rel="noopener noreferrer">Jl. Bukit Jarian No. 40, Hegarmanah, Kec. Cidadap ↗</a>

  • RS Bhayangkara Sartika Asih
  <a href="https://www.google.com/maps/search/?api=1&query=RS+Bhayangkara+Sartika+Asih+Bandung" target="_blank" rel="noopener noreferrer">Jl. Moch. Toha No. 369, Ciseureuh, Kec. Regol ↗</a>

  • RS Santosa Bandung Central
  <a href="https://www.google.com/maps/search/?api=1&query=RS+Santosa+Bandung+Central" target="_blank" rel="noopener noreferrer">Jl. Kebon Jati No. 38, Kb. Jeruk, Kec. Andir ↗</a>

  • RS Pindad
  <a href="https://www.google.com/maps/search/?api=1&query=RSU+Pindad+Bandung" target="_blank" rel="noopener noreferrer">Jl. Jend. Gatot Subroto No. 517, Kec. Kiaracondong ↗</a>

  • RS Santo Borromeus
  <a href="https://www.google.com/maps/search/?api=1&query=RS+Santo+Borromeus+Bandung" target="_blank" rel="noopener noreferrer">Jl. Ir. H. Juanda No. 100, Lebakgede, Kec. Coblong ↗</a>

  • RS Santo Yusuf
  <a href="https://www.google.com/maps/search/?api=1&query=RS+Santo+Yusuf+Bandung" target="_blank" rel="noopener noreferrer">Jl. Cikutra No. 7, Kec. Cibeunying Kidul ↗</a>

  • RSAU dr. Salamun
  <a href="https://www.google.com/maps/search/?api=1&query=RSAU+dr+Moch+Salamun+Bandung" target="_blank" rel="noopener noreferrer">Jl. Ciumbuleuit No. 203, Kec. Cidadap ↗</a>

  • RSUP dr. Hasan Sadikin
  <a href="https://www.google.com/maps/search/?api=1&query=RSUP+Dr+Hasan+Sadikin+Bandung" target="_blank" rel="noopener noreferrer">Jl. Pasteur No. 38, Kec. Sukajadi ↗</a>

  • RSUD Kota Bandung
  <a href="https://www.google.com/maps/search/?api=1&query=RSUD+Kota+Bandung+Ujung+Berung" target="_blank" rel="noopener noreferrer">Jl. Rumah Sakit No. 22, Pakemitan, Kec. Cinambo ↗</a>

  • RSUD Bandung Kiwari
  <a href="https://www.google.com/maps/search/?api=1&query=RSUD+Bandung+Kiwari" target="_blank" rel="noopener noreferrer">Jl. Raya Kopo No. 311, Situsaeur, Kec. Bojongloa Kidul ↗</a>

  • RSU Hermina Pasteur
  <a href="https://www.google.com/maps/search/?api=1&query=RSU+Hermina+Pasteur+Bandung" target="_blank" rel="noopener noreferrer">Jl. Dr. Djunjunan No. 107, Pasteur ↗</a>



  <em>Sumber: Leaflet KPA Kota Bandung TA 2026, per Maret 2026. Konfirmasi ketersediaan layanan, jadwal, dan mekanisme rujukan sebelum berkunjung.</em>
    `
  }
];

const kaderModules = [
{id:'orientasi',letter:'A',category:'Orientasi',title:'Peran dan batas tugas Kader WPA',level:'Dasar',time:'10 menit',summary:'Memahami fungsi kader sebagai edukator, penghubung warga, dan pendukung program.',goals:['Menjelaskan peran WPA di lingkungan masyarakat.','Membedakan tugas kader dan kewenangan tenaga kesehatan.','Mengetahui kapan harus berkonsultasi dengan CO atau petugas.'],content:['Kader membantu meningkatkan pengetahuan masyarakat, mengurangi stigma, menggerakkan kegiatan, dan menghubungkan warga dengan layanan resmi.','Kader tidak mendiagnosis HIV, tidak menetapkan status seseorang, tidak menjanjikan hasil pemeriksaan, dan tidak menggantikan tenaga kesehatan.','Jika ragu, hentikan asumsi dan konsultasikan pertanyaan kepada pembina atau fasilitas kesehatan yang berwenang.'],practice:'Tuliskan tiga hal yang dapat dilakukan kader dan dua hal yang berada di luar kewenangannya.'},
{id:'hiv-dasar',letter:'B',category:'Pengetahuan dasar',title:'Mengenal HIV, AIDS, dan IMS',level:'Dasar',time:'15 menit',summary:'Mengenali konsep dasar, cara penularan, pencegahan, tes, dan pengobatan.',goals:['Membedakan HIV dan AIDS.','Menyebutkan contoh penularan dan nonpenularan HIV.','Mengarahkan pertanyaan klinis kepada tenaga kesehatan.'],content:['HIV adalah virus yang menyerang sistem kekebalan tubuh. AIDS merupakan kondisi tahap lanjut yang dapat dicegah melalui diagnosis dan perawatan yang tepat.','HIV tidak menular melalui berjabat tangan, berpelukan, berbagi makanan, atau menggunakan toilet bersama.','Informasi tes, pencegahan, IMS, ARV, dan U=U harus disampaikan berdasarkan materi resmi terkini. Pertanyaan pribadi tentang risiko atau terapi perlu dibahas dengan tenaga kesehatan.'],practice:'Latih penjelasan dua kalimat tentang perbedaan HIV dan AIDS tanpa menggunakan istilah yang menghakimi.'},
{id:'kie',letter:'C',category:'Komunikasi & KIE',title:'Komunikasi, edukasi, dan KIE',level:'Dasar',time:'15 menit',summary:'Menyiapkan penyuluhan yang jelas, ramah, dan sesuai audiens.',goals:['Menentukan tujuan edukasi.','Menyampaikan pesan dengan bahasa sederhana.','Membuka dan menutup sesi edukasi dengan baik.'],content:['Mulai dengan mengenali audiens, tujuan, durasi, tempat, dan kebutuhan aksesibilitas.','Gunakan pesan utama yang sedikit, jelas, dan tidak menakut-nakuti. Beri ruang untuk bertanya tanpa memaksa peserta berbagi pengalaman pribadi.','Akhiri dengan rangkuman, sumber informasi resmi, serta cara menghubungi layanan yang telah diverifikasi.'],practice:'Buat rancangan edukasi 10 menit: pembukaan, tiga pesan utama, sesi tanya jawab, dan penutup.'},
{id:'anti-stigma',letter:'D',category:'Etika & anti-stigma',title:'Mengurangi stigma dan diskriminasi',level:'Dasar',time:'10 menit',summary:'Berkomunikasi dengan menghormati martabat dan hak setiap orang.',goals:['Menghindari bahasa yang menyalahkan.','Menanggapi mitos dengan informasi yang tepat.','Tidak membuka informasi kesehatan orang lain.'],content:['Gunakan bahasa yang menghormati orang, bukan label yang merendahkan.','Jangan menyebarkan dugaan, status HIV, cerita, foto, atau identitas seseorang tanpa dasar dan persetujuan yang sesuai.','Jika terjadi diskriminasi, dengarkan pihak terdampak, jangan memperbesar penyebaran cerita, dan konsultasikan tindak lanjut melalui jalur yang disepakati.'],practice:'Ubah satu kalimat yang menghakimi menjadi kalimat yang netral dan suportif.'},
{id:'privasi',letter:'E',category:'Privasi & keselamatan',title:'Kerahasiaan, persetujuan, dan keamanan data',level:'Wajib',time:'15 menit',summary:'Melindungi informasi warga saat berkomunikasi dan mendokumentasikan kegiatan.',goals:['Memahami prinsip data minimal.','Meminta izin sebelum membantu atau mendokumentasikan.','Menghindari pencatatan data kesehatan sensitif di perangkat atau kanal yang tidak aman.'],content:['Kumpulkan hanya informasi yang benar-benar diperlukan untuk tugas resmi dan sesuai prosedur yang disetujui.','Jangan mencatat atau mengirim nama, status HIV, hasil tes, foto dokumen medis, atau kontak pribadi ke aplikasi demo, grup publik, atau perangkat bersama.','Jelaskan tujuan bantuan dan minta persetujuan. Jika ada risiko keselamatan atau kewajiban eskalasi, ikuti SOP resmi dan minta arahan petugas berwenang.'],practice:'Periksa formulir kegiatan: hapus kolom identitas atau kesehatan pribadi yang tidak dibutuhkan.'},
{id:'rujukan',letter:'F',category:'Layanan & rujukan',title:'Menghubungkan warga dengan layanan',level:'Dasar',time:'12 menit',summary:'Membantu warga menemukan layanan resmi tanpa melakukan diagnosis.',goals:['Mengetahui batas peran kader dalam rujukan.','Memeriksa apakah direktori layanan sudah terverifikasi.','Menghormati keputusan dan persetujuan warga.'],content:['Tanyakan kebutuhan secara terbuka dan tidak menghakimi; jangan meminta rincian medis yang tidak diperlukan.','Gunakan direktori yang telah dikonfirmasi kepada fasilitas atau pengelola resmi. Periksa alamat, jam layanan, jenis layanan, dan cara menghubungi.','Jelaskan pilihan yang diketahui, minta izin sebelum menghubungkan warga, dan jangan menjanjikan layanan yang belum dikonfirmasi.'],practice:'Simulasikan percakapan ketika warga bertanya di mana dapat berkonsultasi secara rahasia.'},
{id:'pendampingan',letter:'G',category:'Dukungan warga',title:'Mendengarkan dan memberi dukungan dasar',level:'Menengah',time:'12 menit',summary:'Memberi ruang aman, mendengarkan aktif, dan mengetahui kapan perlu meminta bantuan.',goals:['Menggunakan pertanyaan terbuka.','Tidak memaksa warga bercerita atau mengambil keputusan.','Mengenali situasi yang perlu dieskalasikan.'],content:['Dengarkan dengan tenang, rangkum apa yang dipahami, dan tanyakan bentuk bantuan yang diinginkan.','Hindari menyalahkan, menginterogasi, menjanjikan kerahasiaan mutlak di luar SOP, atau memaksa rujukan.','Untuk kebutuhan klinis, ancaman keselamatan, atau kondisi di luar pelatihan, segera minta bantuan melalui jalur resmi yang telah disepakati.'],practice:'Latih respons: “Terima kasih sudah bercerita. Bantuan seperti apa yang paling nyaman untuk Anda saat ini?”'},
{id:'kegiatan',letter:'H',category:'Perencanaan kegiatan',title:'Merencanakan kegiatan WPA',level:'Menengah',time:'12 menit',summary:'Mengubah kebutuhan wilayah menjadi kegiatan yang terencana dan bisa dievaluasi.',goals:['Menetapkan tujuan dan sasaran kegiatan.','Menyusun kebutuhan logistik dan koordinasi.','Menyiapkan bukti kegiatan secara proporsional.'],content:['Tentukan tujuan, sasaran, pesan utama, penanggung jawab, jadwal, tempat, mitra, kebutuhan, dan rencana cadangan.','Koordinasikan kegiatan dengan pengelola wilayah, CO, Puskesmas, sekolah, atau mitra sesuai kebutuhan dan prosedur.','Pastikan dokumentasi menghormati privasi; foto peserta memerlukan izin dan tidak boleh mengungkap informasi kesehatan sensitif.'],practice:'Gunakan checklist sebelum kegiatan: tujuan, audiens, materi yang ditinjau, PIC, tempat, dan dokumentasi.'},
{id:'laporan',letter:'I',category:'Administrasi & laporan',title:'Pencatatan dan pelaporan kegiatan',level:'Menengah',time:'15 menit',summary:'Membuat laporan yang ringkas, konsisten, dan bisa diverifikasi.',goals:['Mengisi tanggal, lokasi, jenis kegiatan, dan jumlah peserta agregat.','Menyimpan bukti yang relevan dan aman.','Membedakan laporan draf dengan laporan yang sudah diverifikasi.'],content:['Catat fakta kegiatan, tujuan, mitra, jumlah peserta secara agregat, hasil, kendala, dan tindak lanjut.','Jangan memasukkan nama peserta atau status HIV ke laporan umum. Gunakan format resmi yang ditetapkan pengelola program.','Pastikan bukti dapat diverifikasi dan disimpan pada tempat yang telah disepakati. Form demo di website belum tersinkronisasi antarperangkat.'],practice:'Periksa sebuah laporan contoh dan pastikan tidak ada data pribadi yang tidak diperlukan.'},
{id:'indikator',letter:'J',category:'Monitoring & evaluasi',title:'Memahami indikator dan capaian program',level:'Menengah',time:'15 menit',summary:'Memahami target, realisasi, bukti, dan proses validasi indikator.',goals:['Membedakan target dengan realisasi.','Menghubungkan kegiatan dengan indikator yang tepat.','Menandai data yang perlu diverifikasi.'],content:['Baca definisi indikator dan satuannya sebelum menghitung capaian. Jangan menyamakan jumlah kegiatan, peserta, dan kemitraan.','Simpan bukti sesuai ketentuan program, lalu kirim untuk diperiksa oleh CO atau penanggung jawab.','Target indikator yang tampil di aplikasi merupakan struktur awal dan harus divalidasi sebelum menjadi laporan resmi.'],practice:'Pilih satu kegiatan edukasi dan jelaskan indikator apa yang mungkin relevan serta bukti apa yang dibutuhkan.'},
{id:'kemitraan',letter:'K',category:'Koordinasi & kemitraan',title:'Koordinasi dengan wilayah dan mitra',level:'Menengah',time:'10 menit',summary:'Menjalin kerja sama dengan kelurahan, kecamatan, Puskesmas, sekolah, dan komunitas.',goals:['Menyiapkan tujuan koordinasi yang jelas.','Mencatat PIC dan tindak lanjut.','Menggunakan jalur komunikasi resmi.'],content:['Sebelum menghubungi mitra, siapkan tujuan, konteks, kebutuhan keputusan, dan usulan waktu.','Catat hasil koordinasi, penanggung jawab, hambatan, serta tanggal tindak lanjut tanpa memasukkan informasi sensitif warga.','Gunakan persetujuan pengelola untuk surat, logo, pernyataan publik, dan materi resmi.'],practice:'Buat catatan koordinasi singkat berisi keputusan, PIC, tenggat, dan tindak lanjut.'},
{id:'evaluasi',letter:'L',category:'Pengembangan kader',title:'Evaluasi diri dan pembelajaran berkelanjutan',level:'Lanjutan',time:'10 menit',summary:'Menentukan kemampuan yang sudah dikuasai dan kebutuhan pendampingan berikutnya.',goals:['Mengevaluasi kemampuan diri secara jujur.','Meminta umpan balik.','Membuat rencana belajar berikutnya.'],content:['Tandai modul yang telah dipelajari, tetapi bedakan antara membaca materi dan mampu mempraktikkannya.','Mintalah umpan balik dari kader senior, CO, atau pembina sesuai mekanisme setempat.','Catatan progres di versi awal disimpan pada browser ini dan bukan sertifikasi kompetensi resmi.'],practice:'Pilih dua kemampuan yang ingin dilatih pada kegiatan berikutnya dan tentukan siapa yang dapat memberi umpan balik.'}
];

const events = [
  {title:'Edukasi HIV dan pengurangan stigma',type:'Edukasi warga',date:'Agenda akan diumumkan',place:'Kecamatan Bandung Kulon',note:'Pantau pengumuman resmi WPA untuk jadwal dan lokasi yang sudah dikonfirmasi.'},
  {title:'Koordinasi dan penguatan kader WPA',type:'Kegiatan WPA',date:'Agenda akan diumumkan',place:'Bandung Kulon',note:'Informasi kegiatan ditampilkan setelah jadwal dikonfirmasi oleh pengelola.'},
  {title:'Kampanye Hari AIDS Sedunia',type:'Kampanye',date:'1 Desember',place:'Bandung Kulon',note:'Rangkaian kegiatan dan informasi partisipasi akan diumumkan melalui kanal resmi.'}
];
// Old Code for "Direktori Layanan"
// const services = [
//   ...['Puskesmas Caringin','Puskesmas Cibiru','Puskesmas Cipamokolan','Puskesmas Garuda','Puskesmas Kopo','Puskesmas Ibrahim Adjie','Puskesmas Padasuka','Puskesmas Pasundan','Puskesmas Salam','Puskesmas Talaga Bodas','Puskesmas Puter','Puskesmas Cibuntu'].map(name=>({name,area:'Kota Bandung',detail:'Tercantum dalam daftar fasilitas pengobatan untuk ODHIV pada leaflet KPA Kota Bandung TA 2026 (per Maret 2026). Konfirmasi layanan, jadwal, dan mekanisme rujukan sebelum berkunjung.'})),
//   ...['Klinik Utama Cibadak','Klinik Mawar PKBI','RS Advent','RS Al Islam','RSU Bungsu','RS Immanuel','RS Kebon Jati','RS Muhammadiyah','RS Paru Rotinsulu','RS Bhayangkara Sartika Asih','RS Santosa Bandung Central','RS Pindad','RS Santo Borromeus','RS Santo Yusuf','RSAU dr. Salamun','RSUP dr. Hasan Sadikin','RSUD Kota Bandung','RSUD Bandung Kiwari','RSU Hermina Pasteur'].map(name=>({name,area:'Kota Bandung',detail:'Tercantum dalam daftar fasilitas pengobatan untuk ODHIV pada leaflet KPA Kota Bandung TA 2026 (per Maret 2026). Konfirmasi layanan, jadwal, dan mekanisme rujukan sebelum berkunjung.'}))
// ];
// New Code for "Direktori Layanan"
const services = [
  ...[
    {name:'Puskesmas Caringin',
     address:'Jl. Caringin No. 103, Babakan Ciparay, Kec. Babakan Ciparay, Kota Bandung 40223',
     area:'https://maps.app.goo.gl/YqfKL2NMc8tQg1b5A',
     detail:'Berada di kawasan Babakan Ciparay dan menjadi salah satu fasilitas pelayanan kesehatan primer bagi masyarakat di wilayah tersebut. Menyediakan pelayanan kesehatan dasar, termasuk pemeriksaan umum, kesehatan gigi, serta layanan kesehatan ibu dan anak.'
    },
    {name:'Puskesmas Cibiru',
     address:'Jl. Manisi No. 87, Cipadung, Kec. Cibiru, Kota Bandung 40615',
     area:'https://maps.app.goo.gl/hfW7j5rppKxhrVHHA',
     detail:'Dikenal sebagai salah satu Puskesmas yang pernah dikukuhkan sebagai Puskesmas Santun Lansia Kota Bandung. Memiliki perhatian terhadap pelayanan kesehatan yang ramah bagi kelompok lanjut usia.'
    },
    {name:'Puskesmas Cipamokolan',
     address:'Jl. Cipamokolan No. 123, Rancasari, Kec. Rancasari, Kota Bandung 40223',
     area:'https://maps.app.goo.gl/pgoP13xBvRW6gbiZA',
     detail:'Melayani masyarakat Kecamatan Rancasari dengan perhatian pada pelayanan kesehatan keluarga, termasuk kesehatan ibu dan anak serta pelayanan persalinan.'
    },
    {name:'Puskesmas Garuda',
     address:'Jl. Garuda No. 123, Rancasari, Kec. Rancasari, Kota Bandung 40223',
     area:'https://maps.app.goo.gl/cffFaBVgWsYoTSXB8',
     detail:'Memiliki karakteristik pelayanan persalinan melalui fasilitas PONED (Pelayanan Obstetri Neonatal Emergensi Dasar), yang mendukung penanganan awal kegawatdaruratan ibu dan bayi.'
    },
    {name:'Puskesmas Kopo',
     address:'Jl. Raya Kopo No. 123, Kec. Kopo, Kota Bandung 40223',
     area:'https://maps.app.goo.gl/fw3USQ9UuNCkVP5y5',
     detail:'Berada di koridor Jalan Raya Kopo dan memiliki cakupan pelayanan kesehatan masyarakat yang beragam. Puskesmas ini juga pernah memperoleh pengakuan atas kinerja pelayanan tingkat Provinsi Jawa Barat pada 2011.'
    },
    {name:'Puskesmas Ibrahim Adjie',
     address:'Jl. Ibrahim Adjie No. 123, Kec. Batununggal, Kota Bandung 40223',
     area:'https://maps.app.goo.gl/VW2gS31nPmjZVFQQ6',
     detail:'Berada di kawasan Batununggal dan dikenal memiliki pendekatan pelayanan berbasis masyarakat. Salah satu kegiatan yang ditampilkan adalah pelayanan kesehatan keliling atau Puskesmas Keliling.'
    },
    {name:'Puskesmas Padasuka',
     address:'Jl. Padasuka No. 123, Kec. Padasuka, Kota Bandung 40223',
     area:'https://maps.app.goo.gl/TWs8EkjdHi9ozUMu9',
     detail:'Menjadi fasilitas kesehatan primer bagi masyarakat kawasan Padasuka dan sekitarnya, dengan peran dalam pelayanan kesehatan dasar serta berbagai program kesehatan berbasis masyarakat.'
    },
    {name:'Puskesmas Pasundan',
     address:'Jl. Pasundan No. 123, Kec. Regol, Kota Bandung 40223',
     area:'https://maps.app.goo.gl/p2t7SKW8Jq2yvo6m8',
     detail:'	Berada di kawasan Regol, tepatnya Jalan Pasundan. Menjadi salah satu akses pelayanan kesehatan masyarakat di kawasan perkotaan Bandung bagian selatan.'
    },
    {name:'Puskesmas Salam',
     address:'Jl. Salam No. 123, Kec. Bandung Wetan, Kota Bandung 40223',
     area:'https://maps.app.goo.gl/E7gBvKnRpBna9p7d9',
     detail:'Berada di kawasan Bandung Wetan dan menjadi fasilitas pelayanan kesehatan primer bagi masyarakat di sekitarnya, dengan pelayanan kesehatan dasar dan program kesehatan masyarakat.'
    },
    {name:'Puskesmas Talaga Bodas',
     address:'Jl. Talaga Bodas No. 123, Kec. Lengkong, Kota Bandung 40223',
     area:'https://maps.app.goo.gl/6QSN49ae7xNHrxcg7',
     detail:'Berlokasi di kawasan Lengkong, Jalan Talaga Bodas. Menjadi salah satu titik akses pelayanan kesehatan dasar bagi masyarakat di kawasan Bandung bagian selatan.'
    },
    {name:'Puskesmas Puter',
     address:'Jl. Puter No. 123, Kec. Cidadap, Kota Bandung 40223',
     area:'https://maps.app.goo.gl/4Co6SG7rWf4nhKYu6',
     detail:'Berada di kawasan Coblong dan menjadi salah satu fasilitas pelayanan kesehatan primer bagi masyarakat Bandung bagian utara, termasuk pelayanan kesehatan individu dan masyarakat.'
    },
    {name:'Puskesmas Cibuntu',
     address:'Jl. Cibuntu No. 123, Kec. Cibiru, Kota Bandung 40615',
     area:'https://maps.app.goo.gl/41JNhdQQcqFTeUWr5',
     detail:'	Berdiri sejak 1978 dan menjadi salah satu fasilitas kesehatan yang memiliki perjalanan panjang dalam melayani masyarakat Bandung Kulon. Pernah membawahi wilayah kerja Cibuntu, Cijerah, dan Cigondewah sebelum dilakukan pemekaran wilayah kerja pada 2018. Saat ini menerapkan pendekatan Integrasi Layanan Primer (ILP) berbasis siklus hidup.'
    }
  ].map((service) => ({
    name: service.name,
    area: <a href={service.area} target="_blank" rel="noopener noreferrer">{service.address || "Lihat Lokasi"}</a>,
    detail: service.detail
  })),
  ...[
    {
      name: "Klinik Utama Cibadak",
      address: "Jl. Cibadak No. 214, Kota Bandung",
      area:'https://maps.app.goo.gl/JvBG5J224WghGKbU8',
      detail:'	Klinik utama di Jalan Cibadak yang terdaftar sebagai fasilitas pelayanan kesehatan tingkat utama dengan layanan rawat inap. Memiliki cakupan pelayanan seperti konsultasi medis, skrining, pemeriksaan laboratorium, radiologi, dan pelayanan spesialistik.'
    },
    {
      name: "Klinik Mawar PKBI",
      address: "Jl. Pasir Kaliki No. 26, Andir, Kota Bandung",
      area:'https://maps.app.goo.gl/GPGQVpVJRoQ5EW3S6',
      detail:'Klinik yang berada di bawah naungan Perkumpulan Keluarga Berencana Indonesia (PKBI). Memiliki perhatian khusus terhadap kesehatan reproduksi dan penanggulangan IMS/HIV/AIDS, termasuk konseling HIV, pemeriksaan IMS, dukungan sosial, serta pendampingan dengan memperhatikan kerahasiaan klien.'
    },
    {
      name: "RS Advent",
      address: "Jl. Cihampelas No. 161, Kota Bandung",
      area:'https://maps.app.goo.gl/AotKXWpSX23n8b64A',
      detail:'Memiliki sejarah sejak 1950 dan didirikan oleh dokter Donald N. Holm. Rumah sakit ini awalnya beroperasi dengan kapasitas 24 tempat tidur sebelum berkembang menjadi salah satu rumah sakit umum di Kota Bandung.'
    },
    {
      name: "RS Al Islam",
      address: "Jl. Soekarno-Hatta No. 644, Kota Bandung",
      area:'https://maps.app.goo.gl/JZrac21WpCVYZztq8',
      detail:'Berawal dari pelayanan rumah sakit yang dibuka pada 1 Agustus 1990. Memiliki sejumlah layanan unggulan, di antaranya kateterisasi jantung, penanganan stroke, hemodialisis, dan kemoterapi.'
    },
    {
      name: "RSU Bungsu",
      address: "Jl. Veteran No. 6, Sumur Bandung, Kota Bandung",
      area:'https://maps.app.goo.gl/QdVFqQZgL6kPuSV86',
      detail:'Rumah sakit umum yang menjadi salah satu fasilitas pelayanan kesehatan di Kota Bandung, menyediakan akses pemeriksaan, perawatan, dan penanganan medis bagi masyarakat.'
    },
    {
      name: "RS Immanuel",
      address: "Jl. Kopo No. 161, Kota Bandung",
      area:'https://maps.app.goo.gl/JL7vyhTRFWykf3VM6',
      detail:'Memiliki sejarah panjang sejak 1910 dan berakar dari pelayanan kesehatan yang berkembang bersama pendidikan keperawatan. Kini menjadi rumah sakit umum dengan berbagai layanan spesialis dan fasilitas penunjang medis.'
    },
    {
      name: "RS Kebon Jati",
      address: "Jl. Kebon Jati No. 152, Andir, Kota Bandung",
      area:'https://maps.app.goo.gl/xJ1mCKwpYewiuChw8',
      detail:'Berawal sekitar 1943 dengan nama Chung Hua Ie Yuen, didirikan oleh perkumpulan masyarakat Tionghoa. Memiliki sejarah panjang dalam pelayanan kesehatan di Bandung dan terus berkembang dengan berbagai layanan medis.'
    },
    {
      name: "RS Muhammadiyah",
      address: "Jl. KH Ahmad Dahlan No. 53, Kota Bandung",
      area:'https://maps.app.goo.gl/DQk5tVJnFHLPa9mF8',
      detail:'Rumah sakit yang mengusung nilai pelayanan Islami dan berada dalam lingkungan pelayanan kesehatan Muhammadiyah. Menyediakan berbagai pelayanan medis, poliklinik spesialis, serta layanan kegawatdaruratan.'
    },
    {
      name: "RS Paru Rotinsulu",
      address: "Jl. Bukit Jarian No. 40, Cidadap, Kota Bandung",
      area:'https://maps.app.goo.gl/qRWZo7fUs1gGsDg2A',
      detail:'Memiliki sejarah sejak 1935 sebagai Sanatorium Solsana. Saat ini dikenal sebagai rumah sakit rujukan dengan fokus khusus pada kesehatan paru, termasuk penanganan tuberkulosis, asma, PPOK, dan penyakit paru lainnya.'
    },
    {
      name: "RS Bhayangkara Sartika Asih",
      address: "Jl. Moh. Toha No. 369, Kota Bandung",
      area:'https://maps.app.goo.gl/tkyrJh9zL8w9nhHy7',
      detail:'Rumah sakit di bawah institusi Kepolisian Republik Indonesia yang memberikan pelayanan kesehatan bagi anggota Polri, keluarga, dan masyarakat umum. Memiliki karakteristik pelayanan yang berkaitan dengan kesehatan kepolisian dan kedokteran forensik.'
    },
    {
      name: "RS Santosa Bandung Central",
      address: "Jl. Kebon Jati No. 38, Kota Bandung",
      area:'https://maps.app.goo.gl/kzePrgCNUYAwKZvr7',
      detail:'Rumah sakit umum kelas A yang menyediakan berbagai layanan medis dan spesialisasi. Memiliki cakupan pelayanan yang luas, mulai dari kesehatan dasar hingga penanganan medis lanjutan.'
    },
    {
      name: "RS Pindad",
      address: "Jl. Gatot Subroto No. 517, Kiaracondong, Kota Bandung",
      area:'https://maps.app.goo.gl/KWLxLhRYosEzS988A',
      detail:'Berawal dari fasilitas pelayanan kesehatan yang berkaitan dengan lingkungan PT Pindad, kemudian berkembang menjadi rumah sakit umum yang melayani masyarakat luas dengan berbagai layanan medis.'
    },
    {
      name: "RS Santo Borromeus",
      address: "Jl. Ir. H. Juanda No. 100, Coblong, Kota Bandung",
      area:'https://maps.app.goo.gl/XBpbgTvWPfPp8y4M9',
      detail:'Berdiri pada 18 September 1921 dan didirikan oleh enam biarawati dari Kongregasi Suster Cinta Kasih Santo Carolus Borromeus. Memiliki sejarah panjang dalam pelayanan kesehatan dan pernah meraih penghargaan Green Hospital tingkat nasional.'
    },
    {
      name: "RS Santo Yusuf",
      address: "Jl. Cikutra No. 7, Cibeunying Kidul, Kota Bandung",
      area:'https://maps.app.goo.gl/EJpwMuRBh43NYCUQ8',
      detail:'Berawal dari sebuah klinik sederhana pada 1932 yang didirikan untuk memberikan pelayanan kesehatan kepada masyarakat yang membutuhkan. Kemudian berkembang menjadi rumah sakit yang diresmikan pada 1937.'
    },
    {
      name: "RSAU dr. Salamun",
      address: "Jl. Ciumbuleuit No. 203, Kota Bandung",
      area:'https://maps.app.goo.gl/ZbLKCDqnpJjdcXsY6',
      detail:'Rumah sakit yang berada di bawah lingkungan TNI Angkatan Udara. Selain melayani personel TNI AU dan keluarganya, fasilitas ini juga memberikan pelayanan kesehatan kepada masyarakat umum.'
    },
    {
      name: "RSUP dr. Hasan Sadikin",
      address: "Jl. Pasteur No. 38, Sukajadi, Kota Bandung",
      area:'https://maps.app.goo.gl/rb9FnG7Kpfukvtj56',
      detail:'Merupakan rumah sakit milik Kementerian Kesehatan yang telah berdiri sejak 1923. Dikenal sebagai rumah sakit rujukan nasional di Jawa Barat sekaligus rumah sakit pendidikan utama Fakultas Kedokteran Universitas Padjadjaran.'
    },
    {
      name: "RSUD Kota Bandung",
      address: "Jl. Rumah Sakit No. 22, Cinambo, Kota Bandung",
      area:'https://maps.app.goo.gl/XHT1YVhSXaqYVnz86',
      detail:'Rumah sakit milik Pemerintah Kota Bandung yang memberikan pelayanan kesehatan bagi masyarakat. Memiliki berbagai layanan spesialis, fasilitas rawat inap, serta layanan penunjang diagnostik.'
    },
    {
      name: "RSUD Bandung Kiwari",
      address: "Jl. K.H. Wahid Hasyim No. 311, Bojongloa Kidul, Kota Bandung",
      area:'https://maps.app.goo.gl/d4vEBZAJGqKt1GjV8',
      detail:'Rumah sakit milik Pemerintah Kota Bandung yang menjadi bagian dari fasilitas pelayanan kesehatan publik. Menyediakan berbagai pelayanan medis untuk mendukung kebutuhan kesehatan masyarakat Kota Bandung.'
    },
    {
      name: "RSU Hermina Pasteur",
      address: "Jl. Dr. Djunjunan No. 107, Sukajadi, Kota Bandung",
      area:'https://maps.app.goo.gl/Xcb91mzFJ3tpLM3E6',
      detail:'Bagian dari jaringan Rumah Sakit Hermina yang menyediakan pelayanan kesehatan umum dan berbagai layanan spesialis. Memiliki salah satu layanan yang menarik, yaitu Sport & Body Performance Clinic untuk mendukung pemeriksaan dan pemulihan kondisi fisik.'
    }
  ].map((service) => ({
    name: service.name,
    area: <a href={service.area} target="_blank" rel="noopener noreferrer">{service.address || "Lihat Lokasi"}</a>,
    // area: (
    //   <a
    //     href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(service.address)}`}
    //     target="_blank"
    //     rel="noopener noreferrer"
    //   >
    //     Lihat Lokasi
    //   </a>
    // ),
    detail: service.detail ||
      "Tercantum dalam daftar fasilitas pengobatan untuk ODHIV pada leaflet KPA Kota Bandung TA 2026 (per Maret 2026). Konfirmasi layanan, jadwal, dan mekanisme rujukan sebelum berkunjung."
  })),
];

const navPublic = [{id:'home',label:'Beranda',icon:Globe},{id:'education',label:'Edukasi HIV',icon:BookOpen},{id:'kader',label:'Kader WPA',icon:GraduationCap},{id:'services',label:'Direktori layanan',icon:Stethoscope},{id:'events',label:'Agenda & kampanye',icon:CalendarDays},{id:'help',label:'Butuh bantuan?',icon:HeartHandshake}];
const navInternal = [{id:'workspace',label:'Ringkasan',icon:LayoutDashboard},{id:'reports',label:'Laporan kegiatan',icon:ClipboardList},{id:'indicators',label:'Indikator program',icon:Activity}];
function App(){
  const [page,setPage] = useState('home');
  const [internal,setInternal] = useState(false);
  const [role,setRole] = useState('CO');
  const [mobile,setMobile] = useState(false);
  const [search,setSearch] = useState('');
  const [selectedEdu,setSelectedEdu] = useState(null);
  const [toast,setToast] = useState('');
  const [report,setReport] = useState({title:'',area:areas[0],date:new Date().toISOString().slice(0,10),participants:'',type:'Edukasi P2HIV'});
  const [reports,setReports] = useState(()=>{try{return JSON.parse(localStorage.getItem('wpa-connect-demo-reports'))||[]}catch{return []}});
  const [showReportForm,setShowReportForm] = useState(false);
  const [quiz,setQuiz] = useState('');
  const [quizChecked,setQuizChecked] = useState(false);
  const [selectedModule,setSelectedModule] = useState(null);
  const [moduleSearch,setModuleSearch] = useState('');
  const [moduleCategory,setModuleCategory] = useState('Semua');
  const [moduleQuiz,setModuleQuiz] = useState('');
  const [moduleQuizChecked,setModuleQuizChecked] = useState(false);
  const [completedModules,setCompletedModules] = useState(()=>{try{return JSON.parse(localStorage.getItem('wpa-kader-learning-progress'))||[]}catch{return []}});
  const categories = ['Semua',...new Set(kaderModules.map(m=>m.category))];
  const visibleModules = kaderModules.filter(m=>(moduleCategory==='Semua'||m.category===moduleCategory)&&(m.title+' '+m.summary+' '+m.category+' '+m.letter).toLowerCase().includes(moduleSearch.toLowerCase()));
  const markModuleComplete = (id)=>{const updated=completedModules.includes(id)?completedModules.filter(x=>x!==id):[...completedModules,id];setCompletedModules(updated);localStorage.setItem('wpa-kader-learning-progress',JSON.stringify(updated));setToast(updated.includes(id)?'Modul ditandai selesai di browser ini.':'Status modul diperbarui.');setTimeout(()=>setToast(''),3000)};
  const activeNav = (internal?navInternal:navPublic).find(n=>n.id===page);
  const filteredEducation = useMemo(()=>education.filter(x=>(x.title+' '+x.summary+' '+x.category).toLowerCase().includes(search.toLowerCase())),[search]);
  const filteredServices = useMemo(()=>services.filter(x=>(x.name+' '+x.area).toLowerCase().includes(search.toLowerCase())),[search]);
  const goPublic = (id)=>{setInternal(false);setPage(id);setMobile(false);setSelectedEdu(null);setSelectedModule(null);setSearch('');window.scrollTo({top:0,behavior:'smooth'})};
  const goInternal = (id)=>{setInternal(true);setPage(id);setMobile(false);window.scrollTo({top:0,behavior:'smooth'})};
  const saveReport=(e)=>{e.preventDefault();if(!report.title.trim())return;const updated=[{...report,id:'DEMO-'+Date.now(),participants:Number(report.participants)||0,status:'Draft'} ,...reports];setReports(updated);localStorage.setItem('wpa-connect-demo-reports',JSON.stringify(updated));setReport({title:'',area:areas[0],date:new Date().toISOString().slice(0,10),participants:'',type:'Edukasi P2HIV'});setShowReportForm(false);setToast('Laporan contoh tersimpan di browser ini.');setTimeout(()=>setToast(''),3500)};
  return <div className="app-shell">
    <header className="topbar"><button className="mobile-toggle icon-btn" onClick={()=>setMobile(!mobile)} aria-label="Buka menu">{mobile?<X/>:<Menu/>}</button><button className="brand" onClick={()=>goPublic('home')}><span className="brand-mark"><img src="/logo-wpa.png" alt="Logo WPA Connect" />{/*<HeartHandshake size={25}/>*/}</span><span className="brand-copy"><b>WPA CONNECT</b><small>BANDUNG KULON</small></span></button><nav className="desktop-nav">{navPublic.slice(0,4).map(n=><button key={n.id} className={page===n.id&&!internal?'nav-active':''} onClick={()=>goPublic(n.id)}>{n.label}</button>)}</nav><button className="login-btn" onClick={()=>{setInternal(true);setPage('login');setMobile(false)}}><LockKeyhole size={16}/> Portal internal <ArrowRight size={15}/></button></header>
    {mobile&&<div className="mobile-nav">{navPublic.map(n=><button key={n.id} onClick={()=>goPublic(n.id)}><n.icon size={18}/>{n.label}<ChevronRight size={16}/></button>)}<button onClick={()=>{setInternal(true);setPage('login');setMobile(false)}}><LockKeyhole size={18}/> Portal internal <ChevronRight size={16}/></button></div>}
    {!internal&&<main>
      {page==='home'&&<>
        <section className="hero-home"><div className="hero-content"><span className="eyebrow"><span className="eyebrow-dot"/> WARGA PEDULI AIDS · KECAMATAN BANDUNG KULON</span><h1>Bersama, peduli dan bergerak menuju <em>Bandung Kulon</em> yang sehat.</h1><p>Ruang informasi warga untuk mengenal HIV, mengurangi stigma, menemukan informasi layanan, dan mengikuti kegiatan Warga Peduli AIDS Bandung Kulon.</p><div className="hero-actions"><button className="btn-primary" onClick={()=>goPublic('education')}>Jelajahi edukasi <ArrowRight size={17}/></button><button className="btn-secondary" onClick={()=>goPublic('services')}>Lihat direktori layanan <MapPin size={17}/></button></div><div className="hero-note"><ShieldCheck size={17}/><span>Informasi yang menghormati privasi dan mendorong akses layanan tanpa stigma.</span></div></div><div className="hero-art"><div className="art-circle"><HeartHandshake size={82} strokeWidth={1.2}/><span className="art-red-line"/><b>WPA</b><small>BANDUNG KULON</small></div><div className="art-chip chip-one"><BookOpen size={17}/><span><b>Belajar</b><small>Edukasi HIV</small></span></div><div className="art-chip chip-two"><Users size={17}/><span><b>Bergerak</b><small>Warga peduli</small></span></div><div className="art-bottom">PENGETAHUAN · KEPEDULIAN · AKSI</div></div></section>
        <section className="principles"><div><span className="principle-icon"><BookOpen/></span><h3>Informasi tepercaya</h3><p>Materi edukasi disusun untuk membantu warga memahami HIV dengan benar.</p></div><div><span className="principle-icon"><HeartHandshake/></span><h3>Tanpa stigma</h3><p>Menjunjung martabat, kerahasiaan, dan kepedulian kepada setiap orang.</p></div><div><span className="principle-icon"><MapPin/></span><h3>Akses layanan</h3><p>Temukan panduan awal dan konfirmasi layanan melalui fasilitas resmi.</p></div></section>
        <section className="kader-home-cta"><div className="kader-home-icon"><GraduationCap size={27}/></div><div><span className="section-kicker">UNTUK KADER WPA</span><h2>Perkuat pengetahuan sebelum bergerak di lapangan.</h2><p>Pelajari tugas kader, komunikasi edukasi, privasi, rujukan, dan pelaporan melalui modul praktis.</p></div><button className="btn-primary" onClick={()=>goPublic('kader')}>Buka pusat pembelajaran <ArrowRight size={16}/></button></section>
        <section className="section-block"><div className="section-heading"><div><span className="section-kicker">MULAI DARI SINI</span><h2>Informasi yang kamu butuhkan</h2><p>Jelajahi informasi publik WPA Bandung Kulon.</p></div><button className="text-link" onClick={()=>goPublic('education')}>Semua edukasi <ArrowRight size={16}/></button></div><div className="feature-grid">{education.slice(0,3).map((item,i)=><button className="feature-card" key={item.title} onClick={()=>{setSelectedEdu(item);setPage('education')}}><span className={'feature-icon fi-'+i}>{i===0?<BookOpen/>:i===1?<ShieldCheck/>:<HeartHandshake/>}</span><small>{item.category}</small><h3>{item.title}</h3><p>{item.summary}</p><span className="card-link">Baca informasi <ArrowUpRight size={15}/></span></button>)}</div></section>
        <section className="public-cta"><div className="cta-icon"><HeartHandshake size={30}/></div><div><span className="section-kicker">BUTUH INFORMASI LEBIH LANJUT?</span><h2>Mulai dengan bertanya secara aman.</h2><p>Untuk kebutuhan medis atau rujukan, hubungi fasilitas kesehatan atau kanal resmi yang telah terverifikasi.</p></div><button className="btn-light" onClick={()=>goPublic('help')}>Lihat panduan bantuan <ArrowRight size={16}/></button></section>
      </>}
      {page==='education'&&<section className="page-section"><PageIntro kicker="PUSAT EDUKASI" title="Pengetahuan membangun kepedulian." desc="Materi pengantar untuk warga, kader, dan mitra WPA. Untuk informasi klinis, konsultasikan dengan tenaga kesehatan."/><div className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Cari topik edukasi…"/><span>{filteredEducation.length} topik</span></div>{selectedEdu&&<article className="article-detail"><button className="back-link" onClick={()=>setSelectedEdu(null)}>← Kembali ke semua topik</button><span className="section-kicker">{selectedEdu.category}</span><h2>{selectedEdu.title}</h2><div
  dangerouslySetInnerHTML={{
    __html: selectedEdu.body.replace(/\n/g, '<br />')
  }}
/><div className="review-note"><Info size={17}/> Materi edukasi ini perlu ditinjau KPA atau petugas kesehatan sebelum dipakai sebagai materi resmi.</div></article>}<div className="education-grid">{filteredEducation.map((item,i)=><article className="education-card" key={item.title}><div className="education-card-top"><span className="feature-icon">{i%3===0?<BookOpen/>:i%3===1?<ShieldCheck/>:<HeartHandshake/>}</span><span className="tag">{item.category}</span></div><h3>{item.title}</h3><p>{item.summary}</p><button className="text-link" onClick={()=>{setSelectedEdu(item);window.scrollTo({top:0,behavior:'smooth'})}}>Baca ringkasan <ArrowRight size={15}/></button></article>)}</div><article className="quiz-card"><div><span className="section-kicker">CEK PEMAHAMAN</span><h2>Mana pernyataan yang benar?</h2><p>Gunakan kuis singkat ini untuk mengulang informasi dasar.</p></div><div className="quiz-options">{['HIV menular melalui berjabat tangan.','HIV tidak menular melalui berbagi makanan atau pelukan.','Status HIV seseorang boleh disebarkan agar warga waspada.'].map((x,i)=><label key={x} className="quiz-option"><input type="radio" name="quiz" checked={quiz===String(i)} onChange={()=>{setQuiz(String(i));setQuizChecked(false)}}/>{x}</label>)}<button className="btn-primary" disabled={!quiz} onClick={()=>setQuizChecked(true)}>Periksa jawaban</button>{quizChecked&&<p className={quiz==='1'?'quiz-good':'quiz-bad'}>{quiz==='1'?'Benar. HIV tidak menular melalui kontak sosial biasa.':'Belum tepat. Jawaban benar adalah pernyataan kedua. Jaga privasi setiap orang.'}</p>}</div></article></section>}
      {page==='kader'&&<section className="page-section kader-page"><PageIntro kicker="PUSAT PEMBELAJARAN KADER WPA" title="Bekal belajar dan panduan kerja kader." desc="Materi praktis untuk membantu kader memahami peran, menyampaikan edukasi, menjaga privasi, menghubungkan warga ke layanan, serta mencatat kegiatan secara bertanggung jawab."/>
        <div className="kader-hero"><div className="kader-hero-icon"><GraduationCap size={34}/></div><div className="kader-hero-copy"><span className="section-kicker">AKADEMI KADER · VERSI AWAL</span><h2>Belajar dari dasar, bertindak dengan aman.</h2><p>Pelajari materi sesuai kebutuhan. Tandai modul setelah dipelajari dan gunakan latihan untuk menyiapkan praktik bersama pembina.</p></div><div className="kader-progress"><b>{completedModules.length}/{kaderModules.length}</b><span>modul selesai</span><div className="progress-track"><span style={{width:`${completedModules.length/kaderModules.length*100}%`}}/></div></div></div>
        <div className="kader-notice"><ShieldCheck size={19}/><div><b>Catatan penting</b><p>Ini bahan pembelajaran awal, bukan sertifikasi. Materi medis dan SOP perlu ditinjau KPA/Puskesmas. Jangan memasukkan data identitas atau status HIV warga ke fitur ini.</p></div></div>
        {selectedModule ? <article className="kader-module-detail"><button className="back-link" onClick={()=>{setSelectedModule(null);setModuleQuiz('');setModuleQuizChecked(false)}}>← Kembali ke daftar modul</button><div className="module-detail-heading"><span className="module-letter">{selectedModule.letter}</span><div><span className="tag">{selectedModule.category}</span><h2>{selectedModule.title}</h2><p>{selectedModule.level} · {selectedModule.time}</p></div></div><h3>Tujuan belajar</h3><ul className="module-goals">{selectedModule.goals.map(g=><li key={g}>{g}</li>)}</ul><h3>Materi inti</h3><div className="module-content">{selectedModule.content.map((c,i)=><p key={i}>{c}</p>)}</div><div className="practice-panel"><span className="section-kicker">LATIHAN PRAKTIK</span><p>{selectedModule.practice}</p></div>{selectedModule.id==='hiv-dasar'&&<div className="module-quiz"><h3>Cek pemahaman</h3><p>Manakah pernyataan yang tepat?</p>{[{v:'a',t:'HIV menular melalui berbagi makanan.'},{v:'b',t:'Kader dapat mendiagnosis HIV berdasarkan gejala.'},{v:'c',t:'Kader memberi informasi yang tepat dan mengarahkan pertanyaan klinis ke tenaga kesehatan.'}].map(q=><label className="quiz-option" key={q.v}><input type="radio" name="module-quiz" checked={moduleQuiz===q.v} onChange={()=>{setModuleQuiz(q.v);setModuleQuizChecked(false)}}/>{q.t}</label>)}<button className="btn-secondary" disabled={!moduleQuiz} onClick={()=>setModuleQuizChecked(true)}>Periksa jawaban</button>{moduleQuizChecked&&<p className={moduleQuiz==='c'?'quiz-good':'quiz-bad'}>{moduleQuiz==='c'?'Benar. Kader memberikan edukasi dan membantu akses layanan, bukan mendiagnosis.':'Belum tepat. Pilihan yang tepat adalah pernyataan ketiga.'}</p>}</div>}<button className={completedModules.includes(selectedModule.id)?'btn-secondary':'btn-primary'} onClick={()=>markModuleComplete(selectedModule.id)}>{completedModules.includes(selectedModule.id)?<CheckCircle2 size={17}/>:<CheckSquare size={17}/>} {completedModules.includes(selectedModule.id)?'Tandai belum selesai':'Tandai modul selesai'}</button><div className="review-note"><Info size={17}/> Progres tersimpan di browser/perangkat ini saja, belum terhubung ke akun atau database bersama.</div></article>
        : <><div className="kader-stats"><div><BookOpen/><b>{kaderModules.length}</b><span>modul awal</span></div><div><Target/><b>6</b><span>area kompetensi utama</span></div><div><CheckCircle2/><b>{Math.round(completedModules.length/kaderModules.length*100)}%</b><span>progres lokal</span></div></div><div className="kader-tools"><div className="search-box"><Search size={18}/><input value={moduleSearch} onChange={e=>setModuleSearch(e.target.value)} placeholder="Cari modul atau kemampuan…"/><span>{visibleModules.length} modul</span></div><label className="kader-filter"><span>Kelompok materi</span><select value={moduleCategory} onChange={e=>setModuleCategory(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></label></div><div className="kader-module-grid">{visibleModules.map(m=><article className="kader-module-card" key={m.id}><div className="module-card-top"><span className="module-letter">{m.letter}</span><span className={m.level==='Wajib'?'tag tag-warning':'tag'}>{m.level}</span></div><small className="module-category">{m.category}</small><h3>{m.title}</h3><p>{m.summary}</p><div className="module-card-footer"><span><BookMarked size={14}/>{m.time}</span>{completedModules.includes(m.id)&&<span className="completed-label"><CheckCircle2 size={14}/> Selesai</span>}</div><button className="text-link" onClick={()=>{setSelectedModule(m);window.scrollTo({top:0,behavior:'smooth'})}}>Pelajari modul <ArrowRight size={15}/></button></article>)}</div><div className="soft-panel kader-next"><h3>Checklist sebelum turun ke lapangan</h3><ul><li>Tujuan dan sasaran kegiatan sudah jelas.</li><li>Materi sudah ditinjau dan sesuai audiens.</li><li>Koordinasi, penanggung jawab, serta jalur rujukan telah dikonfirmasi.</li><li>Dokumentasi menjaga privasi dan menggunakan persetujuan yang sesuai.</li><li>Format laporan dan bukti kegiatan sudah dipahami.</li></ul></div></>}
      </section>}
      {page==='services'&&<section className="page-section">
      {/* Section Page Intro diubah deskripsinya */}
        {/* <PageIntro kicker="DIREKTORI LAYANAN" title="Temukan titik awal untuk mencari bantuan." desc="Informasi fasilitas di bawah ini adalah daftar awal. Alamat, jam layanan, kontak, dan layanan spesifik harus dikonfirmasi melalui kanal resmi sebelum dipublikasikan."/> */}
        <PageIntro kicker="DIREKTORI LAYANAN" title="Temukan titik awal untuk mencari bantuan." desc="Informasi fasilitas di bawah ini adalah daftar awal. Alamat, jam layanan, kontak, dan layanan spesifik."/>
      {/* Section Review Note dinonaktifkan */}
      {/* <div className="review-note">
        <ShieldCheck size={18}/> Direktori belum terverifikasi lengkap. Jangan mengandalkan halaman ini untuk keadaan medis darurat.
      </div> */}
      <div className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Cari nama fasilitas atau wilayah…"/><span>{filteredServices.length} fasilitas</span></div><div className="service-grid">{filteredServices.map(s=><article className="service-card" key={s.name}><span className="service-icon"><Stethoscope size={23}/></span><span className="tag tag-warning">Perlu verifikasi</span><h3>{s.name}</h3><p className="service-area"><MapPin size={15}/>{s.area}</p><p>{s.detail}</p><div className="service-footer"><span><Info size={14}/> Kontak belum dicantumkan</span><ExternalLink size={16}/></div></article>)}</div><div className="soft-panel"><h3>Bagaimana memastikan informasi layanan?</h3><p>Gunakan situs atau nomor resmi fasilitas kesehatan, atau minta konfirmasi dari KPA/Puskesmas. Tambahkan kontak dan jadwal hanya setelah ada verifikasi.</p></div></section>}
      {page==='events'&&<section className="page-section"><PageIntro kicker="AGENDA & KAMPANYE" title="Ikuti gerakan warga yang peduli." desc="Informasi kegiatan WPA Bandung Kulon akan ditampilkan di sini setelah jadwal dan detailnya dikonfirmasi oleh pengelola."/><div className="review-note"><CalendarDays size={18}/> Jadwal pada contoh di bawah belum merupakan pengumuman resmi.</div><div className="event-list">{events.map((ev,i)=><article className="event-card" key={ev.title}><div className="event-date"><CalendarDays size={23}/><span>{i===2?'01 DES':'AGENDA'}</span></div><div className="event-info"><span className="tag">{ev.type}</span><h3>{ev.title}</h3><p>{ev.note}</p><div className="event-meta"><span><CalendarDays size={14}/>{ev.date}</span><span><MapPin size={14}/>{ev.place}</span></div></div><span className="event-state">Informasi awal</span></article>)}</div><div className="soft-panel"><h3>Ingin mengusulkan kegiatan?</h3><p>Koordinasikan usulan melalui pengelola WPA atau CO. Formulir publik untuk pengumpulan data pribadi belum disediakan.</p></div></section>}
      {page==='help'&&<section className="page-section"><PageIntro kicker="PUSAT BANTUAN" title="Mulai dari kebutuhan, utamakan keselamatan." desc="Panduan awal untuk mencari informasi, dukungan, dan layanan yang sesuai."/><div className="urgent-note"><span className="urgent-icon"><ShieldCheck size={22}/></span><div><b>Keadaan medis darurat atau bahaya langsung?</b><p>Jangan menunggu respons dari website ini. Hubungi layanan darurat setempat atau fasilitas kesehatan secara langsung.</p></div></div><div className="help-grid">{[{icon:Stethoscope,title:'Kebutuhan medis',body:'Hubungi fasilitas kesehatan atau tenaga kesehatan untuk saran klinis, tes, pengobatan, dan rujukan.'},{icon:HandHeart,title:'Dukungan sosial',body:'Koordinasikan kebutuhan melalui petugas atau mitra resmi yang sudah disepakati dan terverifikasi.'},{icon:ShieldCheck,title:'Privasi dan kerahasiaan',body:'Jangan kirim status HIV, dokumen medis, atau identitas pribadi melalui formulir publik atau perangkat bersama.'},{icon:Users,title:'Dukungan kader WPA',body:'Kader dapat membantu menghubungkan warga dengan informasi dan layanan sesuai prosedur yang disepakati.'}].map(x=><article className="help-card" key={x.title}><span className="feature-icon"><x.icon/></span><h3>{x.title}</h3><p>{x.body}</p></article>)}</div><div className="soft-panel"><h3>Kontak informasi KPA Kota Bandung</h3><p>Leaflet KPA Kota Bandung TA 2026 mencantumkan hotline WhatsApp <strong>0819-3121-9797</strong>.</p><p>Instagram: <strong>@kpakotabandung</strong> · TikTok: <strong>@kpakotabandung</strong>.</p><p>Pastikan nomor dan akun masih aktif sebelum mengirim pesan. Jangan mengirimkan status HIV, hasil tes, atau dokumen medis melalui kanal publik.</p></div><div className="soft-panel"><h3>Sebelum kanal bantuan resmi diaktifkan</h3><ul><li>Tetapkan penanggung jawab dan jam layanan.</li><li>Verifikasi kontak rujukan secara berkala.</li><li>Sepakati SOP persetujuan, pencatatan minimal, eskalasi, dan penghapusan data.</li><li>Jangan kumpulkan informasi HIV melalui halaman publik tanpa tata kelola memadai.</li></ul></div></section>}
    </main>}
    {internal&&<main className="internal-main">{page==='login'?<section className="login-wrap"><div className="login-card"><span className="login-symbol"><LockKeyhole size={28}/></span><span className="section-kicker">RUANG KERJA TERBATAS</span><h1>Portal internal WPA</h1><p>Untuk pengelolaan laporan dan pemantauan program oleh pengguna yang berwenang.</p><div className="demo-warning"><Info size={17}/><span><b>Mode pratinjau lokal</b><br/>Login sungguhan belum terpasang. Tombol di bawah hanya membuka demo, bukan mengamankan data.</span></div><label className="form-label">Pilih tampilan peran demo<select value={role} onChange={e=>setRole(e.target.value)}><option>CO</option><option>Kader WPA</option><option>Pimpinan wilayah</option></select></label><button className="btn-primary btn-wide" onClick={()=>goInternal(role==='Kader WPA'?'reports':'workspace')}>Lanjutkan ke demo <ArrowRight size={17}/></button><button className="back-link back-center" onClick={()=>goPublic('home')}>← Kembali ke halaman publik</button><p className="login-foot"><ShieldCheck size={15}/> Jangan masukkan data pribadi ODHIV ke demo ini.</p></div></section>:<><div className="internal-heading"><div><span className="section-kicker">PORTAL INTERNAL · DEMO</span><h1>{page==='workspace'?'Ringkasan program':page==='reports'?'Laporan kegiatan':'Indikator program'}</h1><p>Pratinjau alur kerja untuk peran <b>{role}</b>. Data belum tersinkronisasi antarperangkat.</p></div><button className="btn-secondary" onClick={()=>{setInternal(true);setPage('login')}}><LogOut size={16}/> Keluar demo</button></div><div className="demo-warning wide-warning"><Info size={18}/><span>Ini masih demonstrasi berbasis browser. Belum ada akun, database bersama, atau kontrol akses sungguhan. Jangan gunakan untuk data sensitif.</span></div><div className="internal-tabs">{navInternal.map(n=><button key={n.id} className={page===n.id?'tab-active':''} onClick={()=>goInternal(n.id)}><n.icon size={17}/>{n.label}</button>)}</div>
      {page==='workspace'&&<><div className="welcome-panel"><div><span className="section-kicker">SELAMAT DATANG</span><h2>Ruang kerja WPA Bandung Kulon</h2><p>Gunakan pratinjau ini untuk memahami alur sebelum sistem database dan autentikasi dibuat.</p></div><span className="welcome-icon"><ClipboardCheck size={34}/></span></div><div className="metric-grid"><Metric icon={ClipboardList} label="Laporan contoh" value={reports.length} note="Tersimpan di browser ini"/><Metric icon={MapPin} label="Wilayah kerja" value="8" note="Kelurahan Bandung Kulon"/><Metric icon={Activity} label="Indikator program" value="18" note="Target perlu validasi"/></div><div className="soft-panel"><h3>Langkah kerja yang disarankan</h3><ul><li>Kader menyiapkan laporan kegiatan dengan data agregat.</li><li>CO memeriksa kelengkapan laporan dan bukti kegiatan.</li><li>Pimpinan melihat rekap yang telah diverifikasi.</li></ul></div><button className="btn-primary" onClick={()=>goInternal('reports')}>Buka laporan kegiatan <ArrowRight size={16}/></button></>}
      {page==='reports'&&<><div className="section-heading"><div><h2>Catatan laporan kegiatan</h2><p>Contoh input sederhana. Simpanan hanya tersedia di browser ini.</p></div>{role!=='Pimpinan wilayah'&&<button className="btn-primary" onClick={()=>setShowReportForm(!showReportForm)}>{showReportForm?<X size={16}/>:<ClipboardList size={16}/>} {showReportForm?'Tutup formulir':'Tambah laporan'}</button>}</div>{showReportForm&&<form className="report-form" onSubmit={saveReport}><label className="form-label full">Nama kegiatan *<input required value={report.title} onChange={e=>setReport({...report,title:e.target.value})} placeholder="Contoh: Edukasi HIV di lingkungan warga"/></label><label className="form-label">Jenis kegiatan<select value={report.type} onChange={e=>setReport({...report,type:e.target.value})}><option>Edukasi P2HIV</option><option>Advokasi & koordinasi</option><option>Pelatihan kader</option><option>Koordinasi layanan</option><option>Lainnya</option></select></label><label className="form-label">Tanggal<input type="date" required value={report.date} onChange={e=>setReport({...report,date:e.target.value})}/></label><label className="form-label">Kelurahan<select value={report.area} onChange={e=>setReport({...report,area:e.target.value})}>{areas.map(a=><option key={a}>{a}</option>)}</select></label><label className="form-label">Jumlah peserta<input type="number" min="0" value={report.participants} onChange={e=>setReport({...report,participants:e.target.value})}/></label><div className="form-note"><Info size={15}/> Hanya data kegiatan agregat. Jangan mencantumkan nama peserta, status HIV, atau informasi medis pribadi.</div><button className="btn-primary" type="submit">Simpan laporan demo <CheckCircle2 size={16}/></button></form>}<div className="report-list">{reports.length===0?<div className="empty-state"><FileText size={28}/><b>Belum ada laporan demo</b><p>Tambahkan satu laporan untuk mencoba alur kerja.</p></div>:reports.map(r=><article className="report-row" key={r.id}><span className="report-icon"><FileText/></span><div className="report-row-main"><b>{r.title}</b><small>{r.date} · {r.area} · {r.type}</small></div><span className="tag">{r.status}</span><span className="participant-count">{r.participants} peserta</span></article>)}</div></>}
      {page==='indicators'&&<><div className="review-note"><Info size={18}/> Ringkasan indikator di bawah merupakan struktur awal untuk perencanaan. Target dan definisi resmi harus divalidasi sebelum dipakai dalam pelaporan.</div><div className="indicator-list">{[['Advokasi dan koordinasi CO','120 kegiatan/tahun'],['Kelurahan mengakses menu TB-HIV/WPA di E-Musrenbang','8 kelurahan'],['P2HIV tingkat kecamatan','2 kegiatan/tahun'],['Kader WPA kecamatan aktif','Minimal 2 aktif/bulan'],['P2HIV bersama KUA/calon pengantin','2 kegiatan/tahun'],['Kelurahan melaksanakan P2HIV','16 kegiatan/tahun'],['Kader WPA kelurahan aktif','Definisi perlu dikonfirmasi'],['Organisasi masyarakat terlibat P2HIV','10 organisasi'],['Posyandu Remaja melaksanakan P2HIV','8 kegiatan/tahun'],['Puskesmas aktif ACF/Mobile VCT','3 Puskesmas'],['Kemitraan klinik swasta/PMB','1 kemitraan baru'],['LSM dengan PKS/MoU P2HIV','12 kemitraan'],['Tempat kerja/pasar/ruang publik melaksanakan P2HIV','Minimal 1 lokasi'],['SD melaksanakan P2HIV','Target 30% — denominator perlu verifikasi'],['SMP melaksanakan P2HIV','Target 30% — denominator perlu verifikasi'],['SMA/SMK melaksanakan P2HIV','Target 30% — denominator perlu verifikasi'],['Perguruan tinggi melaksanakan P2HIV','Target 30% — denominator perlu verifikasi'],['Dukungan kesehatan/sosial/ekonomi bagi ODHIV','Pelaporan privat dan agregat']].map(([name,target],i)=><article className="indicator-row" key={name}><span className="indicator-num">{String(i+1).padStart(2,'0')}</span><div><b>{name}</b><small>{target}</small></div><span className="tag">Rencana</span></article>)}</div></>}
      </>}</main>}
    <footer className="footer"><div className="footer-brand"><span className="brand-mark small-mark"><HeartHandshake size={19}/></span><span><b>WPA Connect</b><small>Bandung Kulon</small></span></div><p>Informasi publik · Edukasi · Kepedulian tanpa stigma</p><button onClick={()=>{setInternal(true);setPage('login')}}><LockKeyhole size={14}/> Portal internal</button><small className="copyright">© 2026 WPA Connect Bandung Kulon · Prototipe pengembangan</small></footer>
    {toast&&<div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
  </div>
}
function PageIntro({kicker,title,desc}){return <div className="page-intro"><span className="section-kicker">{kicker}</span><h1>{title}</h1><p>{desc}</p></div>}
function Metric({icon:Icon,label,value,note}){return <article className="metric-card"><span className="metric-icon"><Icon size={20}/></span><span className="metric-label">{label}</span><b className="metric-value">{value}</b><small>{note}</small></article>}
export default App;
