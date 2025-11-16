    const lampuMerah = document.getElementById("lampu-merah");
    const lampuKuning = document.getElementById("lampu-kuning");
    const lampuHijau = document.getElementById("lampu-hijau");
    const tombolMulai = document.getElementById("mulai");
    const tombolBerhenti= document.getElementById("berhenti");
    const btnMerah = document.getElementById("btn-merah");
    const btnKuning = document.getElementById("btn-kuning");
    const btnHijau = document.getElementById("btn-hijau");
    const textStatus = document.getElementById("status");

    let intervalOtomatis;
    let indexLampu = 0;
    const urutan = ["merah", "kuning", "hijau"];

    //fungsi matikan semua lampu
    function matikanSemua() {
        lampuMerah.classList.remove("nyala")
        lampuKuning.classList.remove("nyala")
        lampuHijau.classList.remove("nyala")
    }

    //funsi nyalakan lampu sesuai warna
    function nyalakanLampu (warna) {
        matikanSemua();
        //switch/pilih ketika warna
        switch (warna){
                //jika warna adalah merah
            case "merah":
            // maka.. lakukan hal berikut ini
            lampuMerah.classList.add("nyala");
            textStatus.textContent = "Status: Merah - BERHENTI";
            // selesai
            break;
            case "kuning":
            lampuKuning.classList.add("nyala")
            textStatus.textContent = "Status: Kuning - HATI-HATI";
            break;

            case "hijau":
            lampuHijau.classList.add("nyala")
            textStatus.textContent = "Status: Hijau - JALAN";
            break;
            }
    }

    // event tombol berhenti
    tombolBerhenti.addEventListener("click",function(){
        matikanSemua();
        textStatus.textContent = "Status: Mati";
    })

    // Event tombol manual 
    btnMerah.addEventListener("click", function(){
        nyalakanLampu("merah");
    })
    btnKuning.addEventListener("click",function(){
        nyalakanLampu("kuning");
    })
    btnHijau.addEventListener("click",function(){
        nyalakanLampu("hijau");
    })

    // function jalan otomatis
    function jalanOtomatis(){
        const warna = urutan[indexLampu]
        console.log(warna);
        nyalakanLampu(warna);
        indexLampu++;
        if (indexLampu >= urutan.length) {
            indexLampu = 0
        }
    }

    // event tombol mulai
    tombolMulai.addEventListener("click",function () {
        clearInterval(intervalOtomatis); // Bersihkan interval sebelumya
        indexLampu = 0;
        // jalan otomatis
        jalanOtomatis();
        // jalankan fungsi jalanOtomatis(), setiap 2 detik
        intervalOtomatis = setInterval(jalanOtomatis, 1000); //ganti setiap 2 detik
    });

    // event tombol berhenti
    tombolBerhenti.addEventListener("click",function(){
        clearInterval(intervalOtomatis);
        matikanSemua();
        textStatus.textContent = "Status: Mati";
    });

    // event tombol merah 
    btnMerah.addEventListener("click", function(){
        nyalakanLampu("merah");
    }); 

    