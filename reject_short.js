

// DOM監視
const observer = new MutationObserver(mutations => {
    
});

setTimeout(() => {
    observer.observe(document.body, {
        subtree: true,
        childList: true,
        attributes: true,
        characterData: true
    });
}, 100);
