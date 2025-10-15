import React from "react";
import Header from "./components/Header"; // Header bileşenini varsayıyoruz

const Home = () => {
  const handleClick = () => {
    window.location.href = "/houses";
  };

  return (
    <>
      <Header />

      {/* Ana Kapsayıcı: Tam ekran, taşmayı gizle. Arka plana sıcak bir orman veya dağ evi fotoğrafı varsayıyoruz. */}
      <div className="relative w-full h-screen overflow-hidden bg-gray-100">
        
        {/* Arka Plan Efektleri: Görsel derinlik ve doğa atmosferi. 
            Arka plan fotoğrafı üzerine hafif karartma ve sıcak tonlarda gradyan ekliyoruz. */}
        {/* Fotoğraf/Video kaplaması (varsayılan arka plan) */}
        {/* Not: Gerçek bir tasarımda buraya dağ evi resmi/videosu eklenecektir. */}
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ 
            backgroundImage: "url('https://source.unsplash.com/1600x900/?mountain,cabin,winter')", // Örnek Dağ Evi görseli
          }}
        ></div>
        
        {/* Kaplama (Overlay): Okunurluğu artırmak için hafif karartma ve sıcak bir filtre. */}
        <div className="absolute inset-0 bg-black opacity-30 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/50 via-transparent to-stone-900/10 z-10"></div>
        

        {/* İçerik Alanı: Merkezlenmiş metin ve düğme */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 z-20">
          
          {/* Başlık: Sıcak, davetkar, rustik bir his */}
          <h1 className="text-7xl md:text-9xl font-serif font-light text-white drop-shadow-2xl tracking-wider transition-all duration-300 hover:scale-[1.01]">
            YaylaEvleri.com
          </h1>
          
          {/* Alt Başlık: Konsepti güçlendiriyor */}
          <p className="text-2xl md:text-4xl text-amber-300 mt-4 italic font-medium drop-shadow-xl">
            Şehrin gürültüsünden uzaklaş. Huzuru bul.
          </p>

          {/* Aksiyon Düğmesi: Davetkar ve organik bir görünüm */}
          <button
            onClick={handleClick}
            className="cursor-pointer mt-10 px-12 py-5 bg-amber-700 text-white font-bold text-xl uppercase tracking-wide rounded-lg shadow-xl shadow-amber-800/50
                       hover:bg-amber-800 transition-all duration-300 transform 
                       hover:scale-[1.05] active:scale-95 border-2 border-white/50"
          >
            Mola Yerlerini Keşfet
          </button>
          
          {/* Ek bilgi veya alıntı */}
          <p className="text-lg text-white/80 mt-8 font-light max-w-lg">
            "En iyi manzaralar, en yüksek tepelerde gizlidir."
          </p>
        </div>
      </div>
    </>
  );
};

export default Home;