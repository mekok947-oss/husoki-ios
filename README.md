# iOS layihəsi

Bu iPhone/iPad layihəsi imzalanmamış IPA-nı GitHub Actions-ın macOS runner-i ilə yarada bilər. Öz kompüterində Mac/Xcode lazım deyil, amma GitHub hesabı və layihəni GitHub repository-sinə yükləmək lazımdır.

Layihəyə Linux-da SwiftPM ilə build üçün `Package.swift` də əlavə olunub. `ipeddle` Xcode layihələrini birbaşa build etmir; bu manifest UIKit mənbələrini SwiftPM-ə təqdim edir. `ipeddle setup` iOS SDK tələb edir. SDK-nı yalnız Apple-ın lisenziya şərtlərinə uyğun mənbədən əldə edib istifadə et; burada SDK endirilməyib və Linux build təsdiqlənməyib.

## GitHub Actions ilə imzalanmamış IPA yaratmaq

1. `.github/workflows/build-ipa.yml` faylı repository-nin əsas qovluğunda olmalıdır.
2. Repository-də **Actions** bölməsini aç.
3. **Build unsigned iOS IPA** workflow-unu seç və **Run workflow** düyməsinə bas. `main` branch-ə push ediləndə də avtomatik işləyir.
4. Workflow uğurla bitdikdən sonra run səhifəsindəki **Artifacts** bölməsindən `MusiqiImtahani-unsigned-IPA` faylını endir, ZIP-i aç və içindəki `.ipa` faylını eSign ilə imzala.

GitHub repository-si yaratmaq və faylları yükləmək üçün kompüter brauzeri və ya GitHub Desktop istifadə edə bilərsən.

## Mac/Xcode ilə IPA yaratmaq

## Xcode-da IPA yaratmaq

1. `MusiqiImtahani.xcodeproj` faylını Xcode-da aç.
2. **Signing & Capabilities** bölməsində öz Apple Development/Distribution komandanı seç. Bundle ID-ni lazım olsa dəyiş.
3. iPhone-da yoxlamaq üçün cihazı qoş və **Run** düyməsini bas.
4. IPA ixrac etmək üçün **Product → Archive** seç, sonra Organizer-də **Distribute App** ilə uyğun imzalama/ixrac üsulunu seç.

Tətbiqin HTML, CSS və JavaScript faylları `MusiqiImtahani/Resources/www/` qovluğunda saxlanır; internet bağlantısı tələb olunmur.
