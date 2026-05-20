function cekHasil() {

    // ini bagian untuk mengambil nilai input yaaa pak/mas
    let a = parseInt(document.getElementById("angka1").value);
    let b = parseInt(document.getElementById("angka2").value);

    // ini bagian variabel hasil
    let hasil;

    // ini pengecekan
    if (a == 50 || b == 50 || a + b == 50) {

        hasil = "TRUE";

    } else {

        hasil = "FALSE";
    }

    // ini untuk menampilkan hasil
    document.getElementById("Hasil").innerHTML =
    "Hasil : " + hasil;

}

function cekKelulusan() {

    let nilai = document.getElementById("nilai").value;

    let grade = "";
    let status = "";

    // ini bagian Percabangan
    if (nilai >= 80 && nilai <= 100) {
        grade = "A";
        status = "Lulus";
    }
    else if (nilai >= 70 && nilai <= 79) {
        grade = "B";
        status = "Lulus";
    }
    else if (nilai < 70) {
        grade = "C";
        status = "Tidak Lulus";
    }
    else {
        grade = "-";
        status = "Nilai tidak valid";
    }

    // ini bagian untuk Tampilkan hasil
    document.getElementById("hasil").innerHTML =
        "Grade: " + grade + " - " + status;
}