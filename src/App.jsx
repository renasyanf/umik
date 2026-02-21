import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
    const audioRef = useRef(null)
    const [isPlaying, setIsPlaying] = useState(false)
    const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false)
    const [isOpening, setIsOpening] = useState(false)
  
    // =========================
    // AUTOPLAY SETELAH AMPLOP DIBUKA
    // =========================
    useEffect(() => {
      const audio = audioRef.current
  
      if (audio && isEnvelopeOpen) {
        audio.volume = 0.6
  
        const playAudio = async () => {
          try {
            // mulai dari detik 50 (optional, hapus kalau tidak mau)
            if (audio.currentTime === 0) {
              audio.currentTime = 100
            }
  
            await audio.play()
            setIsPlaying(true)
          } catch (err) {
            console.log("Autoplay diblokir browser:", err)
          }
        }
  
        playAudio()
      }
    }, [isEnvelopeOpen])
  
    // =========================
    // PLAY / PAUSE MANUAL
    // =========================
    const togglePlay = async () => {
      const audio = audioRef.current
      if (!audio) return
  
      try {
        if (isPlaying) {
          audio.pause()
          setIsPlaying(false)
        } else {
          await audio.play()
          setIsPlaying(true)
        }
      } catch (err) {
        console.log("Error play:", err)
      }
    }
  
    // =========================
    // BUKA AMPLOP
    // =========================
    const handleEnvelopeClick = () => {
      setIsOpening(true)
  
      setTimeout(() => {
        setIsEnvelopeOpen(true)
      }, 600)
    }
  
    // =========================
    // HALAMAN AMPLOP
    // =========================
    if (!isEnvelopeOpen) {
      return (
        <div className="envelope-page">
          <div
            className={`envelope-wrapper ${isOpening ? 'opening' : ''}`}
            onClick={handleEnvelopeClick}
          >
            <div className="envelope">
              <div className="envelope-front">
                <div className="envelope-flap"></div>
                <div className="envelope-body"></div>
              </div>
              <div className="envelope-back"></div>
              <div className="letter">
                <div className="letter-content">
                  <p className="letter-text">Klik untuk membuka</p>
                </div>
              </div>
            </div>
            <p className="envelope-instruction">Tap untuk membuka</p>
          </div>
        </div>
      )
    }

  // Jika amplop belum dibuka, tampilkan halaman amplop
  if (!isEnvelopeOpen) {
    return (
      <div className="envelope-page">
        <div className={`envelope-wrapper ${isOpening ? 'opening' : ''}`} onClick={handleEnvelopeClick}>
          <div className="envelope">
            <div className="envelope-front">
              <div className="envelope-flap"></div>
              <div className="envelope-body"></div>
            </div>
            <div className="envelope-back"></div>
            <div className="letter">
              <div className="letter-content">
                <p className="letter-text">Klik untuk membuka</p>
              </div>
            </div>
          </div>
          <p className="envelope-instruction">Tap untuk membuka</p>
        </div>
        
        {/* Rain Effect untuk amplop */}
        <div className="rain-container">
          {[...Array(30)].map((_, i) => (
            <div key={i} className="rain-drop" style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${1 + Math.random() * 2}s`
            }}></div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      {/* Rain Effect */}
      <div className="rain-container">
        {[...Array(50)].map((_, i) => (
          <div key={i} className="rain-drop" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${1 + Math.random() * 2}s`
          }}></div>
        ))}
      </div>

      {/* Floating Particles */}
      <div className="particles-container">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${10 + Math.random() * 10}s`
          }}></div>
        ))}
      </div>

      <header>
        <h1>Untuk Titus</h1>
        <p className="artist"></p>
      </header>

      <div className="content">
        <div className="image-section">
          <div className="image-overlay"></div>
          <img src="/umi.jpeg" alt="" id="cover-image" />
          <div className="tears-container">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="tear" style={{
                left: `${20 + i * 30}%`,
                animationDelay: `${i * 0.5}s`
              }}></div>
            ))}
          </div>
        </div>

        <div className="text-section fade-in-text">
          <div className="message-text">
            <p className="fade-in-delay-2">
              "udah 2bulan ya ternyata.. sendiri sendiri ne.. 
              ini mau diudahin ae? aku tau kamu cape, aku juga cape, kayae ws kosong rasane disini.. 
              mungkin dlu yg dirasain cynthia jmn kmu lg repot" e tu pleng ini.. dimana sbg pcr pngen di sayang, diperhatikno, di komunikasiin.. makane dia bisa sampe cari yg lain dulu.. 
              mungkin banyak mbo diemin kaya gini yg bkin dia ngrasa sepi, kosong, mulai ilang rasa, ngrasa ga dihargai, ga diinginkan bahkan dicintai.. 
              dan jujur itu sekarang sg tak rasain, aku mulai ngrasa lost feeling pelan pelan.. karna aku ngrasa mulai ga dihargai, diinginkan dan dicintai.. karna ga ada komunikasi yg bisa mupuk rasa itu.. pdhal kunci hubungan ya cuma itu biar rasane ttp bakal ada dan bahkan lebih tumbuh.. dan sbg pcar emg komunikasi itu udah bagian dri kewajiban dan tanggung jwab.. walau komunikasi dikit cuma kasi kbar aja walaupun gaada perhatian didaleme tpi itu bentuk tanggung jwab dan menghargai psangannya.. dan ngebuat pasangane jdi ngrasa masi di inginkan dan di sayang.. 
            </p>
            <p>
              aku tau diumur kita hubungan ga bakal yg menye" banyak ketemune banyak seneng" e apalagi sm sm masi dlm proses hidup masing", tp kalo brani jalin hubungan juga harus komit sm komunikasi, aku ga minta kamu selalu ada buat aku, kita selalu ketemu, kamu selalu ngabarin tiap jam menit dan detik.. aku cuma perlu kamu ngerti dan paham kalo kamu punya aku, kamu punya komitmen sm aku, dmn haruse kamu sadar akan hal komunikasi ke aku, kalo emg aku penting buat kamu dan kmu masi sayang dan juga masi ngehargain aku..
            </p>
            <p>
              bahkan disini aja sebulan full isinya aku yg ngehubungin kamu.. bahkan gaada inisiatif sm sekali dri kmune buat ngehubungi.. gausah kmu yg duluan hubungin, bahkan bales chatku aja kamu susah.. aku tau kamu repot, tpi serepot apapun kmu nk kamu komit buat punya hubungan, haruse kmu ya lebih tanggung jwab juga sm hubunganmu, kamu minta dingertiin tp sejauh 2bulan ini kamu ada engga ngertiin aku yaan? malah makin mbo biarno aku, tanpa kmu sadari kalo kamu egois.. makin ga ngurus hubungane ini mau dibawa kemna kan? kalo mau diudahi bilang ae.. aku tau kmu sengaja biar aku duluan yg bilang kan? sejauh ini aku diem karna aku berusaha ngerti sibuk dan repot dan pusingmu soal kedai tp makin tak biarin kamu gaada inisiatif komunikasi ke aku.. brrti udah ga perlu kan? tp kmu gaada keputusan apa apa buat aku, jadi cowo yg teges.. ga nerlantarne pcare gini dgn status pcaran.. 
            </p>
            <p>
              dan kamu tau kenapa aku chat kaya gini sekarang? karna dengan bodohku aku sik mau nunggu kamu, aku sek menyangkal kalo kamu bener" ngebiarin aku, aku masi mikire kamu sek repot sm jiyo nanti nk udah pling balik lagi, sampe tak tunggu juyo buat re opening dlu.. biar aku ndak salah lagi cht long text kaya gini ke kamu.. (karna aku tau pasti di persepsimu aku untran untran aku mbudreki kamu akire kamu makin budrek mana kamu miker jiyo sm rumah juga), sampe pd akire hal yg ga normal di hubungan akhire jadi di normalisasi dan itu salah, ngebuat hubungan jadi renggang bahkan jdi hubungan yg toxic, makin tak ngertiin tk pikir" aku makin ga pake logika nk ini hubungane kita udah salah, dan kamu dgn mental yg ngrasa kalo aku bakal selalu ngerti keadaanmu.. bakal selalu nunggu kamu.. dan akire aku yg sakit sendiri.. karna disini aku ngrasa excited sendiri.. sampe aku ws gatau mau ngomong apa neh.. kek bener" cape batinku rasane hubungane kita selau kek gini.. tk tunggu" tk ngertiin kok malah makin lama.. dulu aku mbo diemin kek gini mentok gaada sebulan.. sekarang makin lama.. nanti nek baik lagi next apa bakaln jdi setengah taun aku mbo diemin tiap kmu lagi pusing dan budrek soal kerjaan/ keadaan rumahmu.. akuga bayangne nk kita sama sama terus endinge gini" terus.. cape batin aku.. 
            </p>
            <p>
              kalo kamu emg ga siap buat jalin hubungan bilang.. kamu salah kalo diem terus kaya gini tanpa penjelasan apapun.. minimal di jelasin hubungane kita mau di gimanain? makanya baru aku cht sekarang, disini aja aku masi berusaha ngerti kamu, buat minta kejelasae nungguin kamu reda sm pusing kerjaanmu dlu.. tnpa kmu sadari aku dah ngempet sakit dri desember smpe sekarang..
            </p>
          </div>
        </div>

        <div className="text-section follow-up fade-in-text">
         
          <div className="message-text">
            <p>
              haii tuss.. long text di atas itu note dari catatanku awal bulan kemarin pas emosiku lagi meledak" e.. apalagi dengan keadaane kita yang sekarang kaya gini.. maaf.. klo pda akhire kamu baca itu semua.. i want u to know what i feel pas keadaane kita jadi kaya gini dri desember sampe sekarang.. selebihe buat pembelajran jugaa.. biar kamu tahu.. kalo misal nanti kamu bakale sama cewe lain.. biar ngga keulang hal yg sama juga.. 
            </p>
            <p>
              aku tau kamu orang paling baik yg pernah singgah dan yg pernah tk temui.. aku juga tau kenapa kamu jadi kaya gini sekarang.. walaupun aku gatau how do u really feel about me now.. tp aku tau kamu orang baik.. kamu bisa treat cewemu dengan baik.. bisa menyanyangi dengan baik.. bahkan bisa membimbing partner mu jadi lebih baik for her life.. i'm glad i got to know u this far.. aku juga seneng bisa jadi part of ur life selama 4tahun ini.. kmu bisa nerima semua kurangku kemarin.. kamu bisa buat aku jadi lebih baik, lebih berkembang.. walaupun masi banyak kurangnya juga.. dan terlepas dari kurangmu juga aku tetep bersyukur kenal kamu.. 
            </p>
            <p>
              mungkin the timing wasn't right, yang ngebuat hubungane kita makin lama makin jauh.. mungkin karna kekurangan kita masing" yang selama ini berusaha kita tutupi satu sm lain, saling ngisi kekurangan dan kelebihan kita satu sm lain.. tp pda akhirnya waktu yg ngejawab.. jujur, i still really love u.. tpi aku juga tau hubungane kita makin dijalani bakal makin ga sehat, dan aku jadi takut hal itu akan ngehambat kamu, maupun aku dan juga kitaa.. 
            </p>
            <p>
              mungkin melalui pertimbangan panjang.. apa kayae kita harus slesai disini ajaa yaa.. menurutmu gimana? aku mau pendapatmu jugaa.. karna ini hubungan kita ber2 yang ngejalani.. aku harus tau juga apa yg mbo rasain di dalam hubungane kita yg skarang.. atau kamu juga berpikir hal yg sama kaya aku? kalo emg haruse ini waktune berhenti, gabisa dilanjutin lagi.. tp kamu bingung mau mulai dari mana bilange? atau karna emang kamu juga masi repot dan fokus sm kerjamu..
            </p>
          </div>
        </div>

        <div className="audio-section">
          <div className="music-icon-container" onClick={togglePlay}>
            <div className={`music-icon ${isPlaying ? 'playing' : ''}`}>
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                {isPlaying ? (
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" fill="currentColor"/>
                ) : (
                  <path d="M8 5v14l11-7z" fill="currentColor"/>
                )}
              </svg>
            </div>
            <p className="music-label">{isPlaying ? 'Pause' : 'Play'}</p>
          </div>
          <audio ref={audioRef} loop preload="auto">
          <source src="/staying.mp3.mpeg" type="audio/mpeg" />
            Browser Anda tidak mendukung pemutar audio.
          </audio>
        </div>
      </div>

      
    </div>
  )
}

export default App
