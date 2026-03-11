document.getElementById("formMatkul").addEventListener("submit", function(e){

    e.preventDefault();

    let matkul = document.getElementById("matkul").value;
    let sks = document.getElementById("sks").value;

    alert("Data berhasil disubmit!");

    document.getElementById("hasil").innerHTML =
        "Mata Kuliah : " + matkul + "<br>" +
        "Jumlah SKS : " + sks;

});