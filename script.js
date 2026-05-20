var listaAnimes = ["https://upload.wikimedia.org/wikipedia/pt/d/d2/Naruto_vol._01.jpg", "https://img.elo7.com.br/product/original/2C165D0/big-poster-anime-death-note-lo26-tamanho-90x60-cm-quadro.jpg", "https://m.media-amazon.com/images/I/7105KMnMbhL._AC_SY606_.jpg", "https://m.media-amazon.com/images/I/51BeRXEKuWL.jpg", "https://br.web.img2.acsta.net/pictures/22/04/18/22/43/1487268.jpg", "https://kbimages1-a.akamaihd.net/372707e3-26bd-4ad0-86f5-fe4ec0dca6d8/1200/1200/False/boruto-naruto-next-generations-vol-1.jpg", "https://flxt.tmsimg.com/assets/p11944296_b_v8_ad.jpg"]

listaAnimes.push('https://m.media-amazon.com/images/I/91AEh3YDZ5L.jpg', "https://kbimages1-a.akamaihd.net/3a0653d8-ce21-47b4-8c91-c829c720cd94/1200/1200/False/attack-on-titan-10-2.jpg", "https://m.media-amazon.com/images/M/MV5BNTVkMzRlYmMtYzc1Ny00YTQ5LWI5ZTAtNTk3YmYxOWYwZGVlXkEyXkFqcGdeQXVyOTc4OTAwMjU@._V1_FMjpg_UX1000_.jpg", "https://i.ebayimg.com/images/g/sLUAAOSw4mFh9l1P/s-l500.jpg", "https://m.media-amazon.com/images/I/71xlgzy8YNL.jpg", "https://cinema10.com.br/upload/series/series_645_seya.jpg", "https://m.media-amazon.com/images/I/71I97QDSlCL._AC_SL1500_.jpg")

var listaNomes = ['Naruto', 'Death Note', 'Demon Slayer', 'Chainsaw man', 'Spy Family', 'Boruto', 'Naruto Shippuden', 'Given', 'Attack on Titan', 'Tokyo Revengers', 'Jujutso Kaisen', 'One Piece', 'Cavaleiros do Zodiaco', 'Sailor Moon']

document.write('<div class="container_todosAnimes">')
var i = 0
while(i < listaAnimes.length) {
    if((listaAnimes[i].endsWith('jpg')) || (listaAnimes[i].endsWith('jpeg'))) {
        document.write('<div class="container_animes">')
        document.write('<img src= ' + listaAnimes[i] + '>')
        document.write('<p>' + listaNomes[i] + '</p>')
        document.write('</div>') 
    } else {
        document.write('<p> A imagem ' + i + ' não foi lida pois não é um arquivo jpeg ou jpg </p>')

    }
    i++
    }
document.write('</div>')
