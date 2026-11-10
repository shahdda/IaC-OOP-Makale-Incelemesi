# Makale Raporu - Calisma Notlari ve Taslak

## 1. Makalenin Temel Konusu, Amaci ve Arastirma Sorulari
### 1.1 Temel Konu
Genel Amacli Programlama Dilleri (GPL) kullanan Kod Olarak Altyapi (IaC) cercevelerinde Nesneye Dayali Programlama (OOP) prensiplerinin uygulanmasinin bakim yapilabilirligi artirip artirmadigini incelemektir. Geleneksel IaC araclarinin onemli bir bolumu YAML ve JSON gibi bildirimsel dillerle calismaktadir. Ancak buyuk olcekli altyapi projelerinde bu yapilandirmalarin buyumesi kodun okunmasini ve bakimini zorlastirmaktadir.

### 1.2 Amac ve Arastirma Sorulari
- **AS1:** GPL tabanli IaC cercevelerinde SOLID ilkelerinden yararlanmak, isaretleme tabanli IaC'nin bakim kolayligi sorunlarini azaltir mi?
- **AS2:** Kapsulleme, soyutlama, kalitim ve cok bicimlilik gibi temel OOP kavramlari AWS CDK'daki Stack ve Construct yapilari uzerinden nasil gerceklestirilir?
- **AS3:** SOLID tabanli IaC kodu, esdeger CloudFormation sablonlariyla karsilastirildiginda modulerlik, okunabilirlik, esneklik ve karmasiklik acisindan nasil degerlendirilir?

## 2. Kullanilan Yontem ve Teknolojik Yaklasimlar
Yazarlar TypeScript ile AWS CDK kullanarak gercek dunyayi temsil eden, cok katmanli dagitik bir web uygulamasinin altyapisini tanimlayan bir referans proje gelistirmislerdir (Istemci tarafi, Sunucu tarafi ve Veritabani katmanlari).

### 2.1 SRP'nin Stack Duzeyinde Uygulanmasi
Uygulama Tek Sorumluluk Ilkesi (SRP) dogrultusunda dort bagimsiz Stack'e bolunmustur:
1. **Frontend Stack:** Kullanici arayuzu icerigini sunar (Route 53, CloudFront, S3).
2. **Authentication Stack:** Kimlik dogrulama ve yetkilendirme islemlerini yonetir (Amazon Cognito).
3. **Backend Stack:** Temel is mantigini ve API hizmetlerini barindirir (API Gateway, AWS Lambda).
4. **Data Stack:** Verilerin saklanmasi ve kaliciligindan sorumludur (Amazon DynamoDB).

## 3. Bulgular ve OOP / SOLID Ilkeleriyle Iliski
### 3.1 Dort Temel OOP Kavrami
- **Kapsulleme (Encapsulation):** Construct yapilari bulut kaynaklarini ve yapilandirmalarini sinif icinde gizler.
- **Soyutlama (Abstraction):** IApiAuthConfig ve IApiDnsConfig arayuzleri yapilandirma davranisini soyutlar.
- **Kalitim (Inheritance):** ApiConstruct, RestApi sinifini genisletir; Backend Lambda ise Base Lambda sinifini miras alir.
- **Cok Bicimlilik (Polymorphism):** Ayni arayuzu uygulayan farkli yapilandirma siniflari ortama gore birbirinin yerine kullanilabilir.

### 3.2 SOLID Ilkeleri Degerlendirmesi
- **SRP & ISP:** Kimlik dogrulama ve DNS icin kucuk, amaca ozel arayuzler tanimlanarak derin kalitim yerine bilesim (composition) desteklenmistir.
- **DIP:** Ust seviye bilesenler somut uygulamalara degil arayuz soyutlamalarina baglidir.
- **Riskler:** Asiri soyutlama kucuk projelerde bilissel yuku ve ogrenme egrisini artirabilir.
