# iOS layihəsi

Bu iPhone/iPad layihəsi imzalanmamış IPA-nı GitHub Actions-ın macOS runner-i ilə yarada bilər. Öz kompüterində Mac/Xcode lazım deyil, amma GitHub hesabı və layihəni GitHub repository-sinə yükləmək lazımdır.

## GitHub Actions ilə imzalanmamış IPA yaratmaq

1. `ios` qovluğunun içindəkiləri GitHub repository-sinin əsas qovluğuna yüklə. `.github/workflows/build-unsigned-ipa.yml` faylının həmin repository-də bu yolda olduğuna əmin ol: `.github/workflows/build-unsigned-ipa.yml`.
2. Repository-də **Actions** bölməsini aç.
3. **Build unsigned iOS IPA** workflow-unu seç və **Run workflow** düyməsinə bas.
4. Workflow bitdikdən sonra həmin run səhifəsindəki **Artifacts** bölməsindən `MusiqiImtahani-unsigned-IPA` faylını endir, ZIP-i aç və içindəki `.ipa` faylını eSign ilə imzala.

GitHub repository-si yaratmaq və faylları yükləmək üçün kompüter brauzeri və ya GitHub Desktop istifadə edə bilərsən.

## Mac/Xcode ilə IPA yaratmaq

## Xcode-da IPA yaratmaq

1. `MusiqiImtahani.xcodeproj` faylını Xcode-da aç.
2. **Signing & Capabilities** bölməsində öz Apple Development/Distribution komandanı seç. Bundle ID-ni lazım olsa dəyiş.
3. iPhone-da yoxlamaq üçün cihazı qoş və **Run** düyməsini bas.
4. IPA ixrac etmək üçün **Product → Archive** seç, sonra Organizer-də **Distribute App** ilə uyğun imzalama/ixrac üsulunu seç.

Tətbiqin HTML, CSS və JavaScript faylları `MusiqiImtahani/Resources/www/` qovluğunda saxlanır; internet bağlantısı tələb olunmur.
