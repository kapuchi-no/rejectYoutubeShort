const HOME_URL = 'https://www.youtube.com/';
const SHORT_URL = 'https://www.youtube.com/shorts/';
const MOVIE_URL = 'https://www.youtube.com/watch';

// 連続アクセス対策
let is_access_protect = false;
function redirectUrl(url) {

    if(window.location.href != url && !is_access_protect){
        // リダイレクト時にページロードがはさまれるから自動的にフラグがfalseになる
        is_access_protect = true;
        console.log("Go " + url + ".");
        window.location.replace(url);
    }
}

// youtubeホームのshort動画欄を消す
function deleteShortDisplayArea() {
    
    if(window.location.href == HOME_URL){
        const short_display_area = document.getElementById("dismissible");

        if(short_display_area != null) {
            console.log("Delete short area.");
            short_display_area.remove();
        }
    }
}

// youtubeショートにアクセスした場合，ホームに強制送還
function goHome() {

    const is_short = window.location.href.match(SHORT_URL + ".*");
    if(is_short != null) {
        redirectUrl(HOME_URL);
    }
}

// 左のアイテムリストからショートへの遷移タブを削除
function deleteShortTab() {

    // undefinedで要素をとれないときがあるから力技
    const tabs = document.getElementById("items");
    if(tabs == null){
        return;
    }
    const tab = tabs.children[1];
    if(tab == null) {
        return;
    }
    const tab_title = tab.children[0].getAttribute("title");
    if(tab != null && tab_title == "ショート") {
        console.log("Delete short tab.");
        tab.remove();
    }
}

// youtubeの通常動画ページからshortのピックアップを削除
function removeShortFromMoviePage() {

    const is_movie = window.location.href.match(MOVIE_URL + ".*");
    if(is_movie != null) {
        const short_areas = document.getElementsByTagName('ytd-reel-shelf-renderer');
        if(short_areas == null) {
            return;
        }

        for(const area of short_areas) {
            area.remove();
        }

        console.log("Remove short area.")
    }
}

// DOM監視
const observer = new MutationObserver(mutations => {
    deleteShortDisplayArea();
    goHome();
    deleteShortTab();
    removeShortFromMoviePage();
});

setTimeout(() => {
    observer.observe(document.body, {
        subtree: true,
        childList: true
        // DOMの構成変更が検知できればいいからこいつらはいらんはず
        // attributes: true,
        // characterData: true
    });
}, 1000);
