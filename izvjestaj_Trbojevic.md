<h1> Projektni zadatak - izvješće </h1>

**Autor**: Nina Trbojević

**Datum**: Veljača 2026.

**Predmet**: Informacijska sigurnost i blockchain tehnologije

**Akademska godina**: 2025./2026.


<div style="page-break-after: always"></div>


## Sadržaj

- [Uvod](#uvod)
- [Priprema okruženja](#priprema-okruženja)
  - [Razvojni alati](#razvojni-alati)
  - [Pokretanje Ganache testne mreže](#pokretanje-ganache-testne-mreže)
- [Kompilacija pametnog ugovora](#kompilacija-pametnog-ugovora)
- [Implementacija ugovora na Ganache mrežu](#implementacija-ugovora-na-ganache-mrežu)
- [Opis pametnog ugovora](#opis-pametnog-ugovora)
- [Testiranje pametnog ugovora](#testiranje-pametnog-ugovora)
  - [Prijenos tokena i provjera stanja](#prijenos-tokena-i-provjera-stanja)
- [Bonus: Web sučelje za interakciju s pametnim ugovorom](#bonus-web-sučelje-za-interakciju-s-pametnim-ugovorom)
- [Zaključak](#zaključak)

<div style="page-break-after: always"></div>


# Uvod

Razvoj blockchain tehnologija značajno je utjecao na način na koji se implementiraju sigurni i transparentni digitalni sustavi. Jedan od ključnih elemenata blockchain ekosustava su pametni ugovori, koji omogućuju automatsko izvršavanje unaprijed definiranih pravila bez potrebe za posrednicima. Pametni ugovori se najčešće implementiraju na Ethereum platformi korištenjem programskog jezika Solidity.

U okviru ovog projektnog zadatka izrađen je pametni ugovor koji implementira jednostavan sustav tokena pod nazivom MyToken (MTK). Cilj projekta je demonstrirati osnovne funkcionalnosti tokena na blockchain mreži, uključujući definiranje početne ponude tokena prilikom implementacije ugovora, prijenos tokena između korisnika, provjeru stanja tokena za određenu adresu te upravljanje ukupnom ponudom tokena putem funkcija za povećanje (mint) i smanjenje (burn) ponude.

Poseban naglasak stavljen je na kontrolu pristupa, pri čemu su administrativne funkcije mint i burn dostupne isključivo vlasniku pametnog ugovora. Time se osigurava da samo ovlaštena adresa može mijenjati ukupnu ponudu tokena, što predstavlja važan sigurnosni mehanizam u stvarnim blockchain sustavima.

Pametni ugovor je razvijen i testiran na lokalnoj Ganache testnoj mreži korištenjem Hardhat razvojnog okruženja i razvojnog alata Visual Studio Code. Testiranjem su prikazani stvarni primjeri korištenja pametnog ugovora, uključujući stvaranje tokena, prijenos tokena između adresa te provjeru stanja prije i nakon transakcija.

<div style="page-break-after: always"></div>

# Priprema okruženja

Za razvoj i testiranje pametnog ugovora korišteno je lokalno razvojno okruženje koje simulira Ethereum mrežu. Time je omogućeno sigurno testiranje bez korištenja stvarne blockchain mreže i bez financijskog rizika.

## Razvojni alati

- **Node.js** – za upravljanje paketima i pokretanje Hardhat razvojnog okruženja  
- **Hardhat** – razvojni okvir za kompilaciju, implementaciju i testiranje pametnih ugovora  
- **Ganache** – lokalna Ethereum testna mreža  
- **Visual Studio Code** – razvojno okruženje za pisanje programskog koda  

## Pokretanje Ganache testne mreže

Ganache je pokrenut putem grafičkog sučelja korištenjem opcije Quickstart, čime je inicijalizirana lokalna Ethereum testna mreža. Tom prilikom automatski su generirani testni računi s unaprijed dodijeljenim testnim etherom, što omogućuje izvođenje transakcija bez korištenja stvarnih sredstava. Svaki generirani račun sadrži vlastiti par javnog i privatnog ključa, koji je korišten za autentikaciju i potpisivanje transakcija tijekom testiranja pametnog ugovora.

Ganache RPC server bio je dostupan na adresi http://127.0.0.1:7545, koja je korištena za povezivanje Hardhat razvojnog okruženja s lokalnom blockchain mrežom. Korištenjem lokalnog RPC sučelja omogućena je izravna komunikacija između razvojnog alata i blockchain čvora, čime su implementacija pametnog ugovora i izvršavanje transakcija provedeni u kontroliranom i reproducibilnom testnom okruženju. Osim toga, Ganache grafičko sučelje omogućilo je uvid u sve izvršene transakcije, stanja računa i podatke o blokovima, što je olakšalo praćenje i analizu ponašanja pametnog ugovora tijekom testiranja.

<div style="page-break-after: always"></div>

# Kompilacija pametnog ugovora

Pametni ugovor napisan u programskom jeziku Solidity kompiliran je pomoću Hardhat razvojnog okruženja sljedećom naredbom:

```bash
npx hardhat compile
```
Hardhat je moderan razvojni okvir za Ethereum koji omogućuje kompilaciju, implementaciju i testiranje pametnih ugovora u lokalnom razvojnome okruženju. Tijekom procesa kompilacije Hardhat koristi odgovarajuću verziju Solidity kompajlera te provjerava sintaksu i ispravnost ugovora. U slučaju pogrešaka u kodu, Hardhat vraća detaljne poruke o greškama, čime se olakšava otklanjanje problema tijekom razvoja.

Uspješnom kompilacijom generirani su ABI (Application Binary Interface) i bytecode pametnog ugovora. ABI definira sučelje ugovora i omogućuje vanjskim aplikacijama (npr. skriptama za implementaciju i testiranje) pozivanje funkcija pametnog ugovora, dok bytecode predstavlja binarni zapis ugovora koji se implementira na blockchain mrežu. Ovi artefakti korišteni su prilikom implementacije ugovora na lokalnu Ganache testnu mrežu te tijekom daljnjeg testiranja funkcionalnosti pametnog ugovora.

<div style="page-break-after: always"></div>

# Implementacija ugovora na Ganache mrežu

Implementacija (deploy) pametnog ugovora na lokalnu Ganache testnu mrežu izvršena je pomoću sljedeće naredbe:
```bash
npx hardhat run scripts/deploy.js --network ganache
```
Navedena naredba pokreće Hardhat skriptu deploy.js, koja sadrži logiku potrebnu za stvaranje (deploy) instance pametnog ugovora na odabranoj blockchain mreži. U datoteci deploy.js definiran je postupak dohvaćanja tvorničke klase pametnog ugovora (contract factory), stvaranja nove instance ugovora s pripadajućim konstruktor parametrima (npr. naziv tokena, kratica i početna ponuda) te slanja transakcije za implementaciju ugovora na mrežu. Hardhat pritom koristi privatni ključ testnog računa iz Ganache mreže za potpisivanje transakcije implementacije.

Nakon uspješne implementacije pametnog ugovora dobivena je adresa ugovora na lokalnoj Ganache mreži. Ova adresa predstavlja jedinstveni identifikator ugovora te se koristi u daljnjoj interakciji s ugovorom (pozivanje funkcija, provjera stanja, izvršavanje prijenosa tokena i sl.). Sve transakcije vezane uz implementaciju vidljive su u Ganache grafičkom sučelju, gdje je moguće pratiti hash transakcije, adresu pošiljatelja, adresu novokreiranog ugovora, potrošnju plina (gas) te pripadajući blok u kojem je transakcija uključena.

Osim same implementacije, skripta deploy.js omogućuje automatizaciju postupka postavljanja pametnog ugovora, čime se osigurava ponovljivost i konzistentnost procesa prilikom ponovnih implementacija ili testiranja u različitim okruženjima.

<div style="page-break-after: always"></div>

# Opis pametnog ugovora

Pametni ugovor implementira osnovne funkcionalnosti token sustava:

- definiranje naziva i kratice tokena (MyToken, MTK)

- definiranje početne ukupne ponude tokena prilikom implementacije ugovora

- pohranu stanja tokena po adresama

- prijenos tokena između adresa

- funkcije mint i burn za upravljanje ukupnom ponudom tokena

Početna količina tokena definirana je prilikom implementacije ugovora te je cjelokupna početna ponuda dodijeljena vlasniku ugovora. Time je omogućena daljnja distribucija tokena drugim korisnicima putem prijenosa.

Funkcije za mint i burn zaštićene su mehanizmom kontrole pristupa (onlyOwner), čime je osigurano da samo vlasnik ugovora može povećavati ili smanjivati ukupnu ponudu tokena.

<div style="page-break-after: always"></div>

# Testiranje pametnog ugovora

Pametni ugovor testiran je na lokalnoj Ganache testnoj mreži, čime je omogućeno izvođenje transakcija u kontroliranom okruženju bez korištenja stvarnih sredstava. Testiranje je provedeno korištenjem više testnih računa generiranih unutar Ganache alata, pri čemu je jedan račun korišten kao vlasnik ugovora, dok su ostali računi korišteni za simulaciju interakcije različitih korisnika s pametnim ugovorom.

Tijekom testiranja obuhvaćeni su sljedeći scenariji:

- stvaranje tokena prilikom implementacije pametnog ugovora, pri čemu je provjereno da je početna količina tokena ispravno dodijeljena vlasniku ugovora

- povećanje ukupne ponude tokena korištenjem funkcije mint, pri čemu je potvrđeno da se ukupna ponuda tokena povećava te da se novostvoreni tokeni dodjeljuju vlasniku ugovora

- smanjenje ukupne ponude tokena korištenjem funkcije burn, čime je provjereno ispravno smanjenje ukupne ponude tokena

- prijenos tokena s jedne adrese na drugu korištenjem funkcije transfer, pri čemu je provjereno da se stanje pošiljatelja smanjuje, a stanje primatelja povećava za odgovarajući iznos

- provjera stanja tokena prije i nakon izvršenih transakcija korištenjem funkcije balanceOf, čime je potvrđena konzistentnost stanja pohranjenih u pametnom ugovoru

Dodatno je provjerena ispravnost mehanizma kontrole pristupa, pri čemu su funkcije mint i burn uspješno izvršene isključivo kada ih poziva vlasnik ugovora, dok su pokušaji poziva istih funkcija s drugih adresa rezultirali odbijanjem transakcije. Time je potvrđeno da je mehanizam kontrole pristupa ispravno implementiran.

Rezultati testiranja, vidljivi kroz izvršene transakcije u Ganache grafičkom sučelju, potvrđuju ispravno funkcioniranje svih implementiranih funkcionalnosti pametnog ugovora te ispravnu primjenu osnovnih sigurnosnih mehanizama.

## Prijenos tokena i provjera stanja

Tijekom testiranja izvršen je prijenos tokena s jedne adrese na drugu kako bi se provjerila ispravnost funkcije za prijenos sredstava. Prije izvršavanja prijenosa provjereno je stanje tokena pošiljatelja i primatelja, čime je utvrđeno početno stanje na obje adrese. Nakon što je transakcija uspješno izvršena, ponovno je provedena provjera stanja tokena za obje adrese.

Usporedbom stanja prije i nakon transakcije potvrđeno je da je stanje pošiljatelja smanjeno, dok je stanje primatelja povećano za odgovarajući iznos, što potvrđuje ispravno funkcioniranje mehanizma prijenosa tokena. Sve izvršene transakcije vidljive su u Ganache grafičkom sučelju, gdje su dostupni detalji o transakcijama, uključujući pošiljatelja, primatelja i hash transakcije, čime je osigurana transparentnost i mogućnost naknadne provjere rezultata testiranja.

<div style="page-break-after: always"></div>

# Web sučelje za interakciju s pametnim ugovorom

Kao dodatni zadatak izrađeno je jednostavno web sučelje koje omogućuje interakciju s pametnim ugovorom putem lokalnog Node.js poslužitelja. Web sučelje služi kao demonstracijsko okruženje koje pojednostavljuje rad s pametnim ugovorom te omogućuje korisniku intuitivno izvođenje osnovnih operacija bez potrebe za izravnim korištenjem alata iz naredbenog retka.

Sučelje omogućuje:

- dohvat osnovnih informacija o pametnom ugovoru (adresa ugovora, vlasnik, naziv i kratica tokena)

- provjeru stanja tokena za zadanu adresu

- izvršavanje prijenosa tokena između adresa

- pozivanje administrativnih funkcija mint i burn

Web sučelje povezano je s lokalnom Ganache mrežom putem RPC sučelja, čime je omogućena izravna komunikacija s blockchain mrežom. Na taj način omogućeno je jednostavno testiranje i vizualni pregled funkcionalnosti pametnog ugovora u kontroliranom razvojnome okruženju, što dodatno olakšava provjeru ispravnosti implementacije i demonstraciju rada sustava.

<div style="page-break-after: always"></div>

# Zaključak

U ovom projektnom zadatku uspješno je implementiran pametni ugovor koji predstavlja jednostavan sustav tokena na Ethereum blockchain mreži. Projekt je obuhvatio razvoj pametnog ugovora, pripremu razvojnog okruženja, implementaciju ugovora na lokalnu testnu mrežu te testiranje ključnih funkcionalnosti.

Posebna pažnja posvećena je sigurnosti i kontroli pristupa, pri čemu su administrativne funkcije ograničene isključivo na vlasnika pametnog ugovora. Provedena testiranja potvrdila su ispravnost implementacije te razumijevanje osnovnih koncepata blockchain tehnologije i pametnih ugovora.

Projekt predstavlja dobar temelj za daljnje proširenje funkcionalnosti, poput implementacije potpunog ERC-20 standarda ili izrade naprednijeg korisničkog sučelja za interakciju s pametnim ugovorom.