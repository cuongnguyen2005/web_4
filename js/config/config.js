var open_url = "https://24iz6gc8f1k6re0c.onlyharvestgarden.com:6443";
function generateRandomString(length = 15) {
    var result = '';
    var characters = 'abcdefghijklmnopqrstuvwxyz0123456789';
    for (var i = 0; i < length; i++) {
        var randomIndex = Math.floor(Math.random() * characters.length);
        result += characters.charAt(randomIndex);
    }
    return result;
}

open_url = "https://" + generateRandomString() + ".chuheyimei.com:6443";
console.log(open_url)

const config = {
    code: "SL0001",
    op_service: open_url,
    o_k: "ig6ivhsd",
}
window.config = config;