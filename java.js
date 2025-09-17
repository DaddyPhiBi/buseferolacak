function goToSteamLogin() {
    window.location.href = "https://store.steampowered.com/login";
}

function selectSkin(skin) {
    const selectedSkinName = document.getElementById('selected-skin-name');
    
    if (skin === 'AK') {
        selectedSkinName.innerText = 'Seçilen Skin: AK-47';
    } else if (skin === 'M4') {
        selectedSkinName.innerText = 'Seçilen Skin: M4A4';
    } else {
        selectedSkinName.innerText = 'Henüz bir skin seçmediniz.';
    }
}

function goToSkinSelector() {
    window.location.href = "https://skin.oyuntech.com";
}
