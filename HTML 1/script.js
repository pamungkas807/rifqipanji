let produk = JSON.parse(localStorage.getItem("produk")) || [];
let transaksi = JSON.parse(localStorage.getItem("riwayat")) || [];
let totalBayar = 0;

function tambahProduk(){
    let nama = namaProduk.value;
    let harga = hargaProduk.value;
    produk.push({nama,harga});
    localStorage.setItem("produk", JSON.stringify(produk));
    location.reload();
}

if(listProduk){
    produk.forEach(p=>{
        listProduk.innerHTML += `<li>${p.nama} - Rp ${p.harga}</li>`;
    });
}

if(pilihProduk){
    produk.forEach((p,i)=>{
        pilihProduk.innerHTML += `<option value="${i}">${p.nama}</option>`;
    });
}

function tambahKeranjang(){
    let p = produk[pilihProduk.value];
    let q = qty.value;
    totalBayar += p.harga * q;
    totalBayarSpan.innerText = totalBayar;
}

function bayar(){
    transaksi.push("Rp "+totalBayar);
    localStorage.setItem("riwayat", JSON.stringify(transaksi));
    alert("Pembayaran berhasil");
    totalBayar = 0;
}

if(riwayatList){
    transaksi.forEach(t=>{
        riwayatList.innerHTML += `<li>${t}</li>`;
    });
}

if(totalProduk){
    totalProduk.innerText = produk.length;
    totalTransaksi.innerText = transaksi.length;
    totalPendapatan.innerText = transaksi.reduce((a,b)=>a+parseInt(b.replace("Rp ","")),0);
}
