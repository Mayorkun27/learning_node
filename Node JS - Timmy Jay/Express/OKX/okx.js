let liteDiv = document.querySelector('.sect2one');
let web3Div = document.querySelector('.sect2two');
let proDiv = document.querySelector('.sect2three');

let liteBtn = document.querySelectorAll('#litebtn');
let web3Btn = document.querySelectorAll('#web3btn');
let proBtn = document.querySelectorAll('#probtn');

liteBtn.forEach(lite => {
    lite.addEventListener("click", liteButton)
    function liteButton () {
        liteDiv.style.display = 'block'
        web3Div.style.display = 'none'
        proDiv.style.display = 'none'
    }   
});
web3Btn.forEach(web3 => {
    web3.addEventListener("click", webButton)
    function webButton () {
        liteDiv.style.display = 'none'
        web3Div.style.display = 'block'
        proDiv.style.display = 'none'
    }  
});
proBtn.forEach(pro => {
    pro.addEventListener("click", proButton)
    function proButton () {
        liteDiv.style.display = 'none'
        web3Div.style.display = 'none'
        proDiv.style.display = 'block'
    } 
});


let ratesDisplay = document.getElementById("rates");

key = "7d262d5a0e21a07d0a607c85fd492450";
let url = `http://api.coinlayer.com/live?access_key=${key}&target=USD`;
        fetch(url)
        .then((resp) => resp.json())
        .then(data => {
            console.log(data);
            console.log(data.rates);
            ratesDisplay.innerHTML = `
                <span>XRP : ${data.rates.XRP}&ensp;&ensp;&ensp;&ensp;</span>
                <span>DOGE : ${data.rates.DOGE}&ensp;&ensp;&ensp;&ensp;</span>
                <span>BTC : ${data.rates.BTC}&ensp;&ensp;&ensp;&ensp;</span>
                <span>ETH : ${data.rates.ETH}&ensp;&ensp;&ensp;&ensp;</span>
                <span>BASH : ${data.rates.BASH}&ensp;&ensp;&ensp;&ensp;</span>
                <span>BAY : ${data.rates.BAY}&ensp;&ensp;&ensp;&ensp;</span>
                <span>BNT : ${data.rates.BNT}&ensp;&ensp;&ensp;&ensp;</span>
                <span>DCR : ${data.rates.DCR}&ensp;&ensp;&ensp;&ensp;</span>
                <span>DENT : ${data.rates.DENT}&ensp;&ensp;&ensp;&ensp;</span>
                <span>DGD : ${data.rates.DGD}&ensp;&ensp;&ensp;&ensp;</span>
                <span>MTX : ${data.rates.MTX}&ensp;&ensp;&ensp;&ensp;</span>
                <span>OXY : ${data.rates.OXY}&ensp;&ensp;&ensp;&ensp;</span>
                <span>PPY : ${data.rates.PPY}&ensp;&ensp;&ensp;&ensp;</span>
                <span>ZEN : ${data.rates.ZEN}&ensp;&ensp;&ensp;&ensp;</span>
                <span>TNB : ${data.rates.TNB}&ensp;&ensp;&ensp;&ensp;</span>`
        })
        // fetch(url)
        // .then((resp) => resp.json())
        // .then(data => {
        //     console.log(JSON.stringify(data));
        //     console.log(data.rates.XRP);
        //     ratesDisplay.innerHTML = `<p> ${JSON.stringify(data.rates)}</p>`
        // })