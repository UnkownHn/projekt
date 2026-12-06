# 🎬 Filmová databáze (Ionic / Angular)

Multiplatformní mobilní aplikace pro prohlížení, vyhledávání a správu filmů inspirovaná platformami typu ČSFD. Cílem projektu je umožnit uživatelům přehledně evidovat zhlédnuté filmy, procházet aktuální filmovou nabídku a ukládat vlastní hodnocení. Aplikace byla vypracována jako semestrální projekt pro předmět **Programování mobilních aplikací**.

## 🚀 Použité technologie a verze

- **Framework:** Ionic 9.0.7 & Angular 22.1.8
- **Programovací jazyk:** TypeScript
- **Běhové prostředí:** Node.js 26.11.1
- **Nativní nadstavba & Build:** Capacitor 8.5.3 (cílová platforma Android)
- **Verzování kódu:** GitHub
- **Doporučené vývojové nástroje:** Visual Studio Code, Android Studio (Android SDK)

## ✨ Klíčové funkce

- **Prohlížení filmů:** Přehled filmové nabídky a populárních titulů.
- **Vyhledávání:** Vyhledávání filmů v databázi.
- **Hodnocení filmů:** Možnost ukládání vlastního hodnocení.
- **Navigace:** Rozdělení aplikace do přehledných sekcí pomocí `IonTabs`.

## 🛠️ Postup instalace, sestavení a spuštění

### 1. Lokální spuštění ve vývojovém prostředí (webový prohlížeč)

1. **Klonování repozitáře a otevření v editoru:**
   ```bash
   git clone https://github.com/UnkownHn/projekt.git
   cd projekt
   code .
   ```

2. **Instalace projektových závislostí:**
   *(Je nutno doinstalovat chybějící závislosti uvedené v `.gitignore`, které nejsou v repozitáři z kapacitních důvodů).*
   ```bash
   npm install
   ```

3. **Spuštění lokálního vývojového serveru:**
   ```bash
   ionic serve
   ```
   *Aplikace bude dostupná v lokálním vývojovém serveru v prohlížeči.*

### 2. Sestavení a nasazení na platformu Android

Při spuštěném Android emulátoru nebo připojeném fyzickém zařízení spusťte v kořenovém adresáři projektu:

```bash
ionic build
npx cap run android
```

## 👥 Rozdělení práce v týmu

| Člen týmu | Oblast a náplň práce |
| :--- | :--- |
| **Adéla Nováková** | Návrh a generování ikony aplikace, automatizované testy, integrace nativní vrstvy (Capacitor / Android) a testování aplikace. |
| **Hana Vašťáková** | Architektura navigace (`IonTabs`), napojení na externí REST API, návrh uživatelského rozhraní (UI), komponenty filmového katalogu a stylování (CSS). |
