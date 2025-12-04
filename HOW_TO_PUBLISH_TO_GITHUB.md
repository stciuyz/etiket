# Projeyi GitHub'a Gönderme Kılavuzu

Bu kılavuz, geliştirdiğimiz bu uygulamayı kendi GitHub hesabınıza nasıl göndereceğinizi adım adım anlatır. Bu işlemleri, projenin bulunduğu klasörde kendi bilgisayarınızın terminalini (komut istemcisini) kullanarak yapmanız gerekmektedir.

---

### Adım 1: GitHub'da Yeni ve Boş Bir Depo (Repository) Oluşturun

1.  **[GitHub.com](https://github.com)** adresine gidin ve hesabınıza giriş yapın.
2.  Sağ üst köşedeki **`+`** ikonuna tıklayın ve **"New repository"** seçeneğini seçin.
3.  Deponuza bir isim verin (örneğin, `envanter-uygulamasi`).
4.  Deponun "Public" (herkese açık) veya "Private" (özel) olmasını seçin.
5.  **ÖNEMLİ:** Depoyu oluştururken "Initialize this repository with a README", "Add .gitignore" veya "Choose a license" gibi seçeneklerin **hiçbirini işaretlemeyin**. Depo tamamen boş olmalıdır.
6.  **"Create repository"** butonuna tıklayın.

Bu adımdan sonra GitHub size, `https://github.com/kullanici-adiniz/depo-adiniz.git` gibi bir URL adresi verecektir. Bu adresi bir sonraki adımda kullanacağız.

---

### Adım 2: Proje Kodunu Terminal Üzerinden GitHub'a Gönderin

Projenizin bilgisayarınızda bulunduğu ana klasörü açın ve bu klasörde bir terminal (veya komut istemi / PowerShell) penceresi açın. Ardından aşağıdaki komutları sırasıyla çalıştırın.

1.  **Git'i Başlat:**
    *(Bu komut, klasörde gizli bir `.git` klasörü oluşturarak projeyi bir Git deposu haline getirir.)*
    ```bash
    git init -b main
    ```

2.  **Tüm Dosyaları Hazırla:**
    *(Bu komut, projedeki tüm dosyaları kaydedilmek üzere hazırlar.)*
    ```bash
    git add .
    ```

3.  **Dosyaları Kaydet (Commit):**
    *(Bu komut, hazırlanan dosyaları bilgisayarınıza bir "versiyon" olarak kaydeder.)*
    ```bash
    git commit -m "Projenin ilk versiyonu"
    ```

4.  **GitHub Deponuza Bağlanın:**
    *(Bu komut, yerel projenize kodları nereye göndereceğini belirtir. `[DEPO_URL'Sİ]` yazan yeri, 1. Adım'da GitHub'ın size verdiği URL ile değiştirin.)*
    ```bash
    git remote add origin [DEPO_URL'Sİ]
    ```
    *Örnek:*
    `git remote add origin https://github.com/kullanici-adiniz/envanter-uygulamasi.git`

5.  **Kodu GitHub'a Gönder (Push):**
    *(Bu son komut, bilgisayarınızda kaydettiğiniz kodları GitHub'daki deponuza yükler.)*
    ```bash
    git push -u origin main
    ```

---

Bu komutları tamamladıktan sonra GitHub'daki depo sayfanızı yenilediğinizde, tüm proje dosyalarınızın oraya yüklendiğini göreceksiniz. Eğer bu adımlardan herhangi birinde bir hata alırsanız, hata mesajını bana iletirseniz size yardımcı olmaya çalışırım.